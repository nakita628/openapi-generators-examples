import { Schema } from 'effect'

export const AddressSchema = Schema.Struct({
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  countryCode: Schema.optionalKey(Schema.String),
  geonameID: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ipaddress: Schema.optionalKey(Schema.String),
  nationality: Schema.optionalKey(Schema.String),
  phoneNumber: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  streetAddress: Schema.optionalKey(Schema.String),
  zipCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const PersonSchema = Schema.Struct({
  address: Schema.optionalKey(AddressSchema),
  age: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  bloodType: Schema.optionalKey(Schema.String),
  creditCardNumber: Schema.optionalKey(Schema.String),
  creditScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  dateOfBirth: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  eyeColor: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  gpa: Schema.optionalKey(Schema.Number),
  hasChildren: Schema.optionalKey(Schema.Boolean),
  hasDegree: Schema.optionalKey(Schema.Boolean),
  height: Schema.optionalKey(Schema.Number),
  incomeInUSD: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  job: Schema.optionalKey(Schema.String),
  married: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  politicalLeaning: Schema.optionalKey(Schema.Number),
  religion: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'Person' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const LifestorySchema = Schema.Struct({
  lifestory: Schema.optionalKey(Schema.String),
  person: Schema.optionalKey(PersonSchema),
}).annotate({ identifier: 'Lifestory' })

export type Lifestory = Schema.Schema.Type<typeof LifestorySchema>
