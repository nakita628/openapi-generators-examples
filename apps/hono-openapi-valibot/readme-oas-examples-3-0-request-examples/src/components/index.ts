import * as v from 'valibot'

export const PetSchema = v.pipe(
  v.partial(v.object({ name: v.string(), petType: v.picklist(['Cat', 'Dog']) })),
  v.metadata({ ref: 'pet' }),
)

export type Pet = v.InferOutput<typeof PetSchema>

export const PetsSchema = v.pipe(v.array(PetSchema), v.metadata({ ref: 'pets' }))

export type Pets = v.InferOutput<typeof PetsSchema>

export const TagSchema = v.pipe(
  v.partial(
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
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TokenSchema = v.pipe(
  v.object({
    access_token: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    token_type: v.string(),
    expires_in: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const UserSchema = v.pipe(
  v.partial(v.object({ id: v.number(), email: v.string(), name: v.string() })),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}
