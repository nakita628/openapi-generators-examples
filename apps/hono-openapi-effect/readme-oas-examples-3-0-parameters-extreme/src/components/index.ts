import { Schema, SchemaTransformation } from 'effect'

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
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Literals(['available', 'pending', 'sold']).annotate({
      description: 'An enum with available options',
    }),
  ),
}).annotate({ identifier: 'Pet' })

export type Pet = Schema.Schema.Type<typeof PetSchema>
