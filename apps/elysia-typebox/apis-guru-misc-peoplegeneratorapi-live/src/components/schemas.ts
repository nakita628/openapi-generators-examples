import { t } from 'elysia'

export const AddressSchema = t.Object({
  city: t.Optional(t.String()),
  country: t.Optional(t.String()),
  countryCode: t.Optional(t.String()),
  geonameID: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ipaddress: t.Optional(t.String()),
  nationality: t.Optional(t.String()),
  phoneNumber: t.Optional(t.String()),
  state: t.Optional(t.String()),
  streetAddress: t.Optional(t.String()),
  zipCode: t.Optional(t.String()),
})

export const PersonSchema = t.Object({
  address: t.Optional(AddressSchema),
  age: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  bloodType: t.Optional(t.String()),
  creditCardNumber: t.Optional(t.String()),
  creditScore: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  dateOfBirth: t.Optional(t.String()),
  email: t.Optional(t.String()),
  eyeColor: t.Optional(t.String()),
  gender: t.Optional(t.String()),
  gpa: t.Optional(t.Number({ format: 'double' })),
  hasChildren: t.Optional(t.Boolean()),
  hasDegree: t.Optional(t.Boolean()),
  height: t.Optional(t.Number({ format: 'double' })),
  incomeInUSD: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  job: t.Optional(t.String()),
  married: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  politicalLeaning: t.Optional(t.Number({ format: 'double' })),
  religion: t.Optional(t.String()),
  username: t.Optional(t.String()),
  weight: t.Optional(t.Number({ format: 'double' })),
})

export const LifestorySchema = t.Object({
  lifestory: t.Optional(t.String()),
  person: t.Optional(PersonSchema),
})
