import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RefSchema, RefWithRefSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const postHandler = new Hono().post(
  '/post',
  describeRoute({
    summary: 'Should allow additionalProperties in JSON schema',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  'object with `additionalProperties: true`': Type.Optional(Type.Any()),
                  'object with `additionalProperties: { type: integer }`': Type.Optional(
                    Type.Record(Type.String(), Type.Integer()),
                  ),
                  'object with `additionalProperties: { type: object, properties: ... }`':
                    Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Object({
                          code: Type.Optional(Type.Integer()),
                          text: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  'object with `additionalProperties: { type: object, properties: ... }` and custom title':
                    Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Object({
                          code: Type.Optional(Type.Integer()),
                          text: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  'object with `additionalProperties: { type: array, items: { type: integer } }`':
                    Type.Optional(Type.Record(Type.String(), Type.Array(Type.Integer()))),
                  'object with `additionalProperties: $ref, simple`': Type.Optional(
                    Type.Record(Type.String(), RefSchema),
                  ),
                  'object with `additionalProperties: $ref, with $ref`': Type.Optional(
                    Type.Record(Type.String(), RefWithRefSchema),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        'object with `additionalProperties: true`': Type.Optional(Type.Any()),
        'object with `additionalProperties: false` and no other properties': Type.Optional(
          Type.Object({}, { additionalProperties: false }),
        ),
        'object with `additionalProperties: { type: integer }`': Type.Optional(
          Type.Record(Type.String(), Type.Integer()),
        ),
        'object with `additionalProperties: { type: object, properties: ... }`': Type.Optional(
          Type.Record(
            Type.String(),
            Type.Object({
              code: Type.Optional(Type.Integer()),
              text: Type.Optional(Type.String()),
            }),
          ),
        ),
        'object with `additionalProperties: { type: object, properties: ... }` and custom title':
          Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                code: Type.Optional(Type.Integer()),
                text: Type.Optional(Type.String()),
              }),
            ),
          ),
        'object with `additionalProperties: { type: array, items: { type: integer } }`':
          Type.Optional(Type.Record(Type.String(), Type.Array(Type.Integer()))),
        'object with `additionalProperties: $ref, simple`': Type.Optional(
          Type.Record(Type.String(), RefSchema),
        ),
        'object with `additionalProperties: $ref, with $ref`': Type.Optional(
          Type.Record(Type.String(), RefWithRefSchema),
        ),
        'object with `additionalPropeties` within an allOf': Type.Optional(
          Type.Intersect(
            [
              Type.Object(
                { primitiveProperty: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
              Type.Object(
                { alt_primitiveProperty: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                "Technically this is not valid to the spec. The `additionalProperties` rejections should cancel out each others new field but we indicate we want this to work by enabling [json-schema-merge-allof](https://npm.im/json-schema-merge-allof)'s `ignoreAdditionalProperties` option",
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
