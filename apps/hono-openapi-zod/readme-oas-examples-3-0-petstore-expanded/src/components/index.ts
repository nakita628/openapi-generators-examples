import * as z from 'zod'

export const NewPetSchema = z
  .object({ name: z.string(), tag: z.string().exactOptional() })
  .meta({ ref: 'NewPet' })

export type NewPet = z.infer<typeof NewPetSchema>

export const PetSchema = z
  .intersection(
    NewPetSchema,
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  )
  .meta({ ref: 'Pet' })

export type Pet = z.infer<typeof PetSchema>

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() }).meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>
