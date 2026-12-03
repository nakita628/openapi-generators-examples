import { type } from 'arktype'

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const PetSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  'tag?': 'string',
})

export type PetSchema = typeof PetSchema.infer

export const PetsSchema = type(PetSchema).array()

export type PetsSchema = typeof PetsSchema.infer
