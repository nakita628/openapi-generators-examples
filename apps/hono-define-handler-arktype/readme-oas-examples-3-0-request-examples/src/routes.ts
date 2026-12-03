import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PetSchema = type({ 'name?': 'string', 'petType?': "'Cat' | 'Dog'" })

export type Pet = typeof PetSchema.infer

export const PetsSchema = type(PetSchema).array()

export type Pets = typeof PetsSchema.infer

export const TagSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type Tag = typeof TagSchema.infer

export const TokenSchema = type({
  access_token: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  token_type: 'string',
  expires_in: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Token = typeof TokenSchema.infer

export const UserSchema = type({ 'id?': 'number', 'email?': 'string', 'name?': 'string' })

export type User = typeof UserSchema.infer

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}

export const getParameterExamplesParam1Param2Handler = defineHandler({
  param: { '~standard': type({ param1: 'string', param2: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putParameterExamplesParam1Param2Handler = defineHandler({
  param: { '~standard': type({ param1: 'string', param2: 'string' })['~standard'] },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchParameterExamplesParam1Param2Handler = defineHandler({
  param: { '~standard': type({ param1: 'string', param2: 'string' })['~standard'] },
  query: { '~standard': type({ 'param3?': 'string', 'param4?': 'string' })['~standard'] },
  header: { '~standard': type({ param5: 'string', 'param6?': 'string' })['~standard'] },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putRequestBodyHandler = defineHandler({
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postRequestBodyHandler = defineHandler({
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const patchRequestBodyHandler = defineHandler({
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putRequestBodyPrimitiveExampleHandler = defineHandler({
  json: { '~standard': PetsSchema['~standard'] },
  response: { '~standard': PetsSchema['~standard'] },
})

export const postRequestBodyPrimitiveExampleHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const patchRequestBodyPrimitiveExampleHandler = defineHandler({
  json: { '~standard': PetSchema['~standard'] },
  response: { '~standard': PetSchema['~standard'] },
})

export const postRequestBodyMultiMediaTypesHandler = defineHandler({})

export const postRequestBodyFormDataExampleHandler = defineHandler({
  form: {
    '~standard': type({
      client_id: 'string',
      client_secret: 'string',
      'scope?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})
