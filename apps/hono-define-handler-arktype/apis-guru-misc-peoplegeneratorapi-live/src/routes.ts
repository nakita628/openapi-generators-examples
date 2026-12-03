import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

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
})

export type Person = typeof PersonSchema.infer

export const LifestorySchema = type({ 'lifestory?': 'string', 'person?': PersonSchema })

export type Lifestory = typeof LifestorySchema.infer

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
  param: {
    '~standard': type({
      number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getApiPersonNumberIndexHandler = defineHandler({
  param: {
    '~standard': type({
      number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})
