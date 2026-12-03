import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NewPetSchema = type({ name: 'string', 'tag?': 'string' }).configure({ ref: 'NewPet' })

export type NewPet = typeof NewPetSchema.infer

export const PetSchema = type(NewPetSchema)
  .and(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .configure({ ref: 'Pet' })

export type Pet = typeof PetSchema.infer

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string',
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer
