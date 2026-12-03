import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NewPetSchema = z.object({ name: z.string(), tag: z.string().exactOptional() })

export type NewPet = z.infer<typeof NewPetSchema>

export const PetSchema = z.intersection(
  NewPetSchema,
  z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
)

export type Pet = z.infer<typeof PetSchema>

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() })

export type Error = z.infer<typeof ErrorSchema>

export const getPetsHandler = defineHandler({
  query: z.object({
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(PetSchema),
})

export const postPetsHandler = defineHandler({ json: NewPetSchema, response: PetSchema })

export const getPetsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: PetSchema,
})

export const deletePetsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})
