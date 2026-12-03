import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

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

export const wellsHandler = new Hono()
  .get(
    '/wells/',
    describeRoute({
      description: 'returns a list of wells',
      operationId: 'wells_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.String({ format: 'uri' })),
                    previous: Type.Optional(Type.String({ format: 'uri' })),
                    results: Type.Array(WellListSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/tags/',
    describeRoute({
      description: 'seach for wells by tag or owner',
      operationId: 'wells_tags_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WellTagSearchSchema))),
            },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:tag/files',
    describeRoute({
      description: 'list files found for the well identified in the uri',
      operationId: 'wells_files_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    private: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String()),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    public: Type.Optional(
                      Type.Array(
                        Type.Object({
                          name: Type.Optional(Type.String()),
                          url: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['wells'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tag: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:well_tag_number',
    describeRoute({
      description: 'Return well detail.\nThis view is open to all, and has no permissions.',
      operationId: 'wells_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WellDetailSchema)) },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          well_tag_number: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
