import * as z from 'zod'

export const AddressSchema = z
  .object({
    city: z.string().exactOptional(),
    country: z.string().exactOptional(),
    countryCode: z.string().exactOptional(),
    geonameID: z.int32().exactOptional(),
    ipaddress: z.string().exactOptional(),
    nationality: z.string().exactOptional(),
    phoneNumber: z.string().exactOptional(),
    state: z.string().exactOptional(),
    streetAddress: z.string().exactOptional(),
    zipCode: z.string().exactOptional(),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const PersonSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    age: z.int32().exactOptional(),
    bloodType: z.string().exactOptional(),
    creditCardNumber: z.string().exactOptional(),
    creditScore: z.int32().exactOptional(),
    dateOfBirth: z.string().exactOptional(),
    email: z.string().exactOptional(),
    eyeColor: z.string().exactOptional(),
    gender: z.string().exactOptional(),
    gpa: z.number().exactOptional(),
    hasChildren: z.boolean().exactOptional(),
    hasDegree: z.boolean().exactOptional(),
    height: z.number().exactOptional(),
    incomeInUSD: z.int32().exactOptional(),
    job: z.string().exactOptional(),
    married: z.boolean().exactOptional(),
    name: z.string().exactOptional(),
    politicalLeaning: z.number().exactOptional(),
    religion: z.string().exactOptional(),
    username: z.string().exactOptional(),
    weight: z.number().exactOptional(),
  })
  .meta({ ref: 'Person' })

export type Person = z.infer<typeof PersonSchema>

export const LifestorySchema = z
  .object({ lifestory: z.string().exactOptional(), person: PersonSchema.exactOptional() })
  .meta({ ref: 'Lifestory' })

export type Lifestory = z.infer<typeof LifestorySchema>
