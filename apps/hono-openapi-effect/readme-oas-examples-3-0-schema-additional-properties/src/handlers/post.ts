import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RefSchema, RefWithRefSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  'object with `additionalProperties: true`': Schema.optionalKey(Schema.Unknown),
                  'object with `additionalProperties: { type: integer }`': Schema.optionalKey(
                    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
                  ),
                  'object with `additionalProperties: { type: object, properties: ... }`':
                    Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          text: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  'object with `additionalProperties: { type: object, properties: ... }` and custom title':
                    Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          text: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  'object with `additionalProperties: { type: array, items: { type: integer } }`':
                    Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Array(Schema.Number.check(Schema.isInt())),
                      ),
                    ),
                  'object with `additionalProperties: $ref, simple`': Schema.optionalKey(
                    Schema.Record(Schema.String, RefSchema),
                  ),
                  'object with `additionalProperties: $ref, with $ref`': Schema.optionalKey(
                    Schema.Record(Schema.String, RefWithRefSchema),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'object with `additionalProperties: true`': Schema.optionalKey(Schema.Unknown),
        'object with `additionalProperties: false` and no other properties': Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({}), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        ),
        'object with `additionalProperties: { type: integer }`': Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
        ),
        'object with `additionalProperties: { type: object, properties: ... }`': Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              text: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
        'object with `additionalProperties: { type: object, properties: ... }` and custom title':
          Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                text: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        'object with `additionalProperties: { type: array, items: { type: integer } }`':
          Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.Number.check(Schema.isInt()))),
          ),
        'object with `additionalProperties: $ref, simple`': Schema.optionalKey(
          Schema.Record(Schema.String, RefSchema),
        ),
        'object with `additionalProperties: $ref, with $ref`': Schema.optionalKey(
          Schema.Record(Schema.String, RefWithRefSchema),
        ),
        'object with `additionalPropeties` within an allOf': Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({ primitiveProperty: Schema.optionalKey(Schema.String) }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['primitiveProperty'].includes(key)),
              ),
            )
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.StructWithRest(
                    Schema.Struct({ alt_primitiveProperty: Schema.optionalKey(Schema.String) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['alt_primitiveProperty'].includes(key)),
                    ),
                  ),
                )(input),
              ),
            )
            .annotate({
              description:
                "Technically this is not valid to the spec. The `additionalProperties` rejections should cancel out each others new field but we indicate we want this to work by enabling [json-schema-merge-allof](https://npm.im/json-schema-merge-allof)'s `ignoreAdditionalProperties` option",
            }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
