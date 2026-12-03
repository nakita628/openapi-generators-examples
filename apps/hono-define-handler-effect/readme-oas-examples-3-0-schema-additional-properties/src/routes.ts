import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const RefSchema = Schema.Number.check(Schema.isInt())

export type Ref = Schema.Schema.Type<typeof RefSchema>

export const RefWithRefSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  text: Schema.optionalKey(Schema.String),
  array: Schema.optionalKey(Schema.Array(RefSchema)),
})

export type RefWithRef = Schema.Schema.Type<typeof RefWithRefSchema>

export const postPostHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'object with `additionalProperties: true`': Schema.optionalKey(Schema.Unknown),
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
    }),
  ),
})
