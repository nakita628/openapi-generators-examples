import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PetSchema = type({ 'name?': 'string', 'petType?': "'Cat' | 'Dog'" }).configure({
  ref: 'pet',
})

export type Pet = typeof PetSchema.infer

export const PetsSchema = type(PetSchema).array().configure({ ref: 'pets' })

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
}).configure({ ref: 'tag' })

export type Tag = typeof TagSchema.infer

export const TokenSchema = type({
  access_token: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  token_type: 'string',
  expires_in: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const UserSchema = type({
  'id?': 'number',
  'email?': 'string',
  'name?': 'string',
}).configure({ ref: 'user' })

export type User = typeof UserSchema.infer

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}
