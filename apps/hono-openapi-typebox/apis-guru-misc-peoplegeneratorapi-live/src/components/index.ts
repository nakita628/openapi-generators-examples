import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    countryCode: Type.Optional(Type.String()),
    geonameID: Type.Optional(Type.Integer()),
    ipaddress: Type.Optional(Type.String()),
    nationality: Type.Optional(Type.String()),
    phoneNumber: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    streetAddress: Type.Optional(Type.String()),
    zipCode: Type.Optional(Type.String()),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const PersonSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    age: Type.Optional(Type.Integer()),
    bloodType: Type.Optional(Type.String()),
    creditCardNumber: Type.Optional(Type.String()),
    creditScore: Type.Optional(Type.Integer()),
    dateOfBirth: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    eyeColor: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    gpa: Type.Optional(Type.Number()),
    hasChildren: Type.Optional(Type.Boolean()),
    hasDegree: Type.Optional(Type.Boolean()),
    height: Type.Optional(Type.Number()),
    incomeInUSD: Type.Optional(Type.Integer()),
    job: Type.Optional(Type.String()),
    married: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    politicalLeaning: Type.Optional(Type.Number()),
    religion: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Number()),
  },
  { ref: 'Person' },
)

export type Person = Static<typeof PersonSchema>

export const LifestorySchema = Type.Object(
  { lifestory: Type.Optional(Type.String()), person: Type.Optional(PersonSchema) },
  { ref: 'Lifestory' },
)

export type Lifestory = Static<typeof LifestorySchema>
