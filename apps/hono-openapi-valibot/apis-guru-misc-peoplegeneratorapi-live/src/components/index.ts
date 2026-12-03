import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      city: v.string(),
      country: v.string(),
      countryCode: v.string(),
      geonameID: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ipaddress: v.string(),
      nationality: v.string(),
      phoneNumber: v.string(),
      state: v.string(),
      streetAddress: v.string(),
      zipCode: v.string(),
    }),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const PersonSchema = v.pipe(
  v.partial(
    v.object({
      address: AddressSchema,
      age: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      bloodType: v.string(),
      creditCardNumber: v.string(),
      creditScore: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      dateOfBirth: v.string(),
      email: v.string(),
      eyeColor: v.string(),
      gender: v.string(),
      gpa: v.number(),
      hasChildren: v.boolean(),
      hasDegree: v.boolean(),
      height: v.number(),
      incomeInUSD: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      job: v.string(),
      married: v.boolean(),
      name: v.string(),
      politicalLeaning: v.number(),
      religion: v.string(),
      username: v.string(),
      weight: v.number(),
    }),
  ),
  v.metadata({ ref: 'Person' }),
)

export type Person = v.InferOutput<typeof PersonSchema>

export const LifestorySchema = v.pipe(
  v.partial(v.object({ lifestory: v.string(), person: PersonSchema })),
  v.metadata({ ref: 'Lifestory' }),
)

export type Lifestory = v.InferOutput<typeof LifestorySchema>
