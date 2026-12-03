import { Schema, SchemaTransformation } from 'effect'

type NodeType = { children?: readonly NodeType[] }

export const NodeSchema: Schema.Codec<NodeType, unknown> = Schema.Struct({
  children: Schema.optionalKey(Schema.Array(Schema.suspend(() => NodeSchema))),
}).annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const PetSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['doggie'] }),
  name2: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name3: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name4: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name5: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name6: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name7: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name8: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name9: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name10: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name11: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name12: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name13: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name14: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name15: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name16: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name17: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name18: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  name19: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['doggie'] })),
  photoUrls: Schema.Array(Schema.String),
  status: Schema.optionalKey(
    Schema.Literals(['available', 'pending', 'sold']).annotate({
      description: 'pet status in the store',
    }),
  ),
}).annotate({ identifier: 'Pet' })

export type Pet = Schema.Schema.Type<typeof PetSchema>

export const ObjectSchema = Schema.Struct({
  primitive: Schema.optionalKey(Schema.String),
  'read-only': Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  'write-only': Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
  object: Schema.optionalKey(Schema.Struct({ primitive: Schema.optionalKey(Schema.Boolean) })),
  array: Schema.optionalKey(
    Schema.Array(Schema.Struct({ primitive: Schema.optionalKey(Schema.Boolean) })),
  ),
  pets: Schema.optionalKey(Schema.Array(PetSchema)),
}).annotate({ identifier: 'Object' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>
