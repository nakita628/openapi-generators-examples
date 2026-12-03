import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
})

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
})

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const LifestorySchema = Schema.Struct({
  lifestory: Schema.optionalKey(Schema.String),
  person: Schema.optionalKey(PersonSchema),
})

export type Lifestory = Schema.Schema.Type<typeof LifestorySchema>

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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getApiPersonNumberIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})
