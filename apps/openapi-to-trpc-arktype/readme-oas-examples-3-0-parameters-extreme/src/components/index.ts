import { type } from 'arktype'

export const PetSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'status?': type("'available' | 'pending' | 'sold'").describe('An enum with available options'),
})

export type PetSchema = typeof PetSchema.infer
