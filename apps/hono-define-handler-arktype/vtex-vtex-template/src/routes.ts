import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string',
})

export type Error = typeof ErrorSchema.infer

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

export type Pet = typeof PetSchema.infer

export const PetsSchema = type(PetSchema).array()

export type Pets = typeof PetsSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPetsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PetsSchema['~standard'] },
})

export const postPetsHandler = defineHandler({})

export const getPetsPetIdHandler = defineHandler({
  param: { '~standard': type({ petId: 'string' })['~standard'] },
  response: { '~standard': PetsSchema['~standard'] },
})
