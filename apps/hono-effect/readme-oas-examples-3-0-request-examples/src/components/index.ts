import { Schema, SchemaTransformation } from 'effect'

export const PetSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  petType: Schema.optionalKey(Schema.Literals(['Cat', 'Dog'])),
})

export type Pet = Schema.Schema.Type<typeof PetSchema>

export const PetsSchema = Schema.Array(PetSchema)

export type Pets = Schema.Schema.Type<typeof PetsSchema>

export const TagSchema = Schema.Struct({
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
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TokenSchema = Schema.Struct({
  access_token: Schema.Number.check(Schema.isInt32()),
  token_type: Schema.String,
  expires_in: Schema.Number.check(Schema.isInt32()),
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}
