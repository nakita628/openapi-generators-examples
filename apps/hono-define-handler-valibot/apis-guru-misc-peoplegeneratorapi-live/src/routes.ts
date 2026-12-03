import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressSchema = v.partial(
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
)

export type Address = v.InferOutput<typeof AddressSchema>

export const PersonSchema = v.partial(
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
)

export type Person = v.InferOutput<typeof PersonSchema>

export const LifestorySchema = v.partial(v.object({ lifestory: v.string(), person: PersonSchema }))

export type Lifestory = v.InferOutput<typeof LifestorySchema>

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
  param: v.object({
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(v.string()),
})

export const getApiPersonNumberIndexHandler = defineHandler({
  param: v.object({
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(v.string()),
})
