import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorSchema = v.object({
  code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.string(),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const PetSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  tag: v.optional(v.string()),
})

export type Pet = v.InferOutput<typeof PetSchema>

export const PetsSchema = v.array(PetSchema)

export type Pets = v.InferOutput<typeof PetsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPetsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: PetsSchema,
})

export const postPetsHandler = defineHandler({})

export const getPetsPetIdHandler = defineHandler({
  param: v.object({ petId: v.string() }),
  response: PetsSchema,
})
