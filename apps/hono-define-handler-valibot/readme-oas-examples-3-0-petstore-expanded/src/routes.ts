import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NewPetSchema = v.object({ name: v.string(), tag: v.optional(v.string()) })

export type NewPet = v.InferOutput<typeof NewPetSchema>

export const PetSchema = v.intersect([
  NewPetSchema,
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
])

export type Pet = v.InferOutput<typeof PetSchema>

export const ErrorSchema = v.object({
  code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.string(),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const getPetsHandler = defineHandler({
  query: v.partial(
    v.object({
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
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
  response: v.array(PetSchema),
})

export const postPetsHandler = defineHandler({ json: NewPetSchema, response: PetSchema })

export const getPetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PetSchema,
})

export const deletePetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})
