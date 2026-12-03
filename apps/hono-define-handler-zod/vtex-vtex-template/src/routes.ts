import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() })

export type Error = z.infer<typeof ErrorSchema>

export const PetSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  tag: z.string().exactOptional(),
})

export type Pet = z.infer<typeof PetSchema>

export const PetsSchema = z.array(PetSchema)

export type Pets = z.infer<typeof PetsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPetsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PetsSchema,
})

export const postPetsHandler = defineHandler({})

export const getPetsPetIdHandler = defineHandler({
  param: z.object({ petId: z.string() }),
  response: PetsSchema,
})
