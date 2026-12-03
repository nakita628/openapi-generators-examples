import { type } from 'arktype'

export const PetSchema = type({ 'name?': 'string', 'petType?': "'Cat' | 'Dog'" })

export type Pet = typeof PetSchema.infer

export const PetsSchema = type(PetSchema).array()

export type Pets = typeof PetsSchema.infer

export const TagSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type Tag = typeof TagSchema.infer

export const TokenSchema = type({
  access_token: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  token_type: 'string',
  expires_in: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Token = typeof TokenSchema.infer

export const UserSchema = type({ 'id?': 'number', 'email?': 'string', 'name?': 'string' })

export type User = typeof UserSchema.infer

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}
