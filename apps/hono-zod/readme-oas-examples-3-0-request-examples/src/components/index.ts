import * as z from 'zod'

export const PetSchema = z.object({
  name: z.string().exactOptional(),
  petType: z.enum(['Cat', 'Dog']).exactOptional(),
})

export type Pet = z.infer<typeof PetSchema>

export const PetsSchema = z.array(PetSchema)

export type Pets = z.infer<typeof PetsSchema>

export const TagSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TokenSchema = z.object({
  access_token: z.int32(),
  token_type: z.string(),
  expires_in: z.int32(),
})

export type Token = z.infer<typeof TokenSchema>

export const UserSchema = z.object({
  id: z.number().exactOptional(),
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}
