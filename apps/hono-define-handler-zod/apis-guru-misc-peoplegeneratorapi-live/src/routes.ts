import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressSchema = z.object({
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

export type Address = z.infer<typeof AddressSchema>

export const PersonSchema = z.object({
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

export type Person = z.infer<typeof PersonSchema>

export const LifestorySchema = z.object({
  lifestory: z.string().exactOptional(),
  person: PersonSchema.exactOptional(),
})

export type Lifestory = z.infer<typeof LifestorySchema>

export const getApiAddressHandler = defineHandler({})

export const getApiAddressIndexHandler = defineHandler({})

export const getApiLifestoryHandler = defineHandler({})

export const getApiLifestoryIndexHandler = defineHandler({})

export const getApiPersonHandler = defineHandler({})

export const getApiPersonIndexHandler = defineHandler({})

export const getApiPersonAgeHandler = defineHandler({})

export const getApiPersonAgeIndexHandler = defineHandler({})

export const getApiPersonBloodtypeHandler = defineHandler({})

export const getApiPersonBloodtypeIndexHandler = defineHandler({})

export const getApiPersonCreditcardnumberHandler = defineHandler({})

export const getApiPersonCreditcardnumberIndexHandler = defineHandler({})

export const getApiPersonCreditscoreHandler = defineHandler({})

export const getApiPersonCreditscoreIndexHandler = defineHandler({})

export const getApiPersonEmailHandler = defineHandler({})

export const getApiPersonEmailIndexHandler = defineHandler({})

export const getApiPersonEyecolorHandler = defineHandler({})

export const getApiPersonEyecolorIndexHandler = defineHandler({})

export const getApiPersonGenderHandler = defineHandler({})

export const getApiPersonGenderIndexHandler = defineHandler({})

export const getApiPersonGpaHandler = defineHandler({})

export const getApiPersonGpaIndexHandler = defineHandler({})

export const getApiPersonHaschildrenHandler = defineHandler({})

export const getApiPersonHaschildrenIndexHandler = defineHandler({})

export const getApiPersonHasdegreeHandler = defineHandler({})

export const getApiPersonHasdegreeIndexHandler = defineHandler({})

export const getApiPersonHeightHandler = defineHandler({})

export const getApiPersonHeightIndexHandler = defineHandler({})

export const getApiPersonIncomeHandler = defineHandler({})

export const getApiPersonIncomeIndexHandler = defineHandler({})

export const getApiPersonJobHandler = defineHandler({})

export const getApiPersonJobIndexHandler = defineHandler({})

export const getApiPersonMaritalstatusHandler = defineHandler({})

export const getApiPersonMaritalstatusIndexHandler = defineHandler({})

export const getApiPersonNameHandler = defineHandler({})

export const getApiPersonNameIndexHandler = defineHandler({})

export const getApiPersonPoliticalleaningHandler = defineHandler({})

export const getApiPersonPoliticalleaningIndexHandler = defineHandler({})

export const getApiPersonReligionHandler = defineHandler({})

export const getApiPersonReligionIndexHandler = defineHandler({})

export const getApiPersonUsernameHandler = defineHandler({})

export const getApiPersonUsernameIndexHandler = defineHandler({})

export const getApiPersonWeightHandler = defineHandler({})

export const getApiPersonWeightIndexHandler = defineHandler({})

export const getApiPersonNumberHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})

export const getApiPersonNumberIndexHandler = defineHandler({
  param: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(z.string()),
})
