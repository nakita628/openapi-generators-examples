import { Schema } from 'effect'

export const ModelSchema = Schema.Struct({
  one: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
      description: 'type array',
    }),
  ),
  two: Schema.optionalKey(Schema.Null.annotate({ description: "type 'null'" })),
  three: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "type array including 'null'" }),
  ),
  four: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ description: 'array with no items' }),
  ),
  five: Schema.optionalKey(
    Schema.String.annotate({
      description: 'singular example',
      jsonSchemaExamples: ['exampleValue'],
    }),
  ),
  six: Schema.optionalKey(Schema.Unknown.annotate({ description: 'exclusiveMinimum true' })),
  seven: Schema.optionalKey(Schema.Unknown.annotate({ description: 'exclusiveMinimum false' })),
  eight: Schema.optionalKey(Schema.Unknown.annotate({ description: 'exclusiveMaximum true' })),
  nine: Schema.optionalKey(Schema.Unknown.annotate({ description: 'exclusiveMaximum false' })),
  ten: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'nullable string' }),
  ),
  eleven: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'x-nullable string' }),
  ),
  twelve: Schema.optionalKey(Schema.Unknown.annotate({ description: 'file/binary' })),
}).annotate({ identifier: 'model' })

export type Model = Schema.Schema.Type<typeof ModelSchema>
