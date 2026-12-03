import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddressSchema = type({
  'city?': 'string',
  'country?': 'string',
  'countryCode?': 'string',
  'geonameID?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ipaddress?': 'string',
  'nationality?': 'string',
  'phoneNumber?': 'string',
  'state?': 'string',
  'streetAddress?': 'string',
  'zipCode?': 'string',
}).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const PersonSchema = type({
  'address?': AddressSchema,
  'age?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bloodType?': 'string',
  'creditCardNumber?': 'string',
  'creditScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'dateOfBirth?': 'string',
  'email?': 'string',
  'eyeColor?': 'string',
  'gender?': 'string',
  'gpa?': 'number',
  'hasChildren?': 'boolean',
  'hasDegree?': 'boolean',
  'height?': 'number',
  'incomeInUSD?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'job?': 'string',
  'married?': 'boolean',
  'name?': 'string',
  'politicalLeaning?': 'number',
  'religion?': 'string',
  'username?': 'string',
  'weight?': 'number',
}).configure({ ref: 'Person' })

export type Person = typeof PersonSchema.infer

export const LifestorySchema = type({ 'lifestory?': 'string', 'person?': PersonSchema }).configure({
  ref: 'Lifestory',
})

export type Lifestory = typeof LifestorySchema.infer
