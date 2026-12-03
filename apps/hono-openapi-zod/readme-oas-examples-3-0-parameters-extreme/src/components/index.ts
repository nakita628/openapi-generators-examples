import * as z from 'zod'

export const PetSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    status: z
      .enum(['available', 'pending', 'sold'])
      .meta({ description: 'An enum with available options' })
      .exactOptional(),
  })
  .meta({ ref: 'Pet' })

export type Pet = z.infer<typeof PetSchema>
