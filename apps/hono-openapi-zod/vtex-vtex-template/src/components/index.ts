import * as z from 'zod'

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() }).meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const PetSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    name: z.string(),
    tag: z.string().exactOptional(),
  })
  .meta({ ref: 'Pet' })

export type Pet = z.infer<typeof PetSchema>

export const PetsSchema = z.array(PetSchema).meta({ ref: 'Pets' })

export type Pets = z.infer<typeof PetsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
