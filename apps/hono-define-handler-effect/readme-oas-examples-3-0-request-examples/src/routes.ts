import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PetSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  petType: Schema.optionalKey(Schema.Literals(['Cat', 'Dog'])),
})

export type Pet = Schema.Schema.Type<typeof PetSchema>

export const PetsSchema = Schema.Array(PetSchema)

export type Pets = Schema.Schema.Type<typeof PetsSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TokenSchema = Schema.Struct({
  access_token: Schema.Number.check(Schema.isInt32()),
  token_type: Schema.String,
  expires_in: Schema.Number.check(Schema.isInt32()),
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}

export const getParameterExamplesParam1Param2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putParameterExamplesParam1Param2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchParameterExamplesParam1Param2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      param3: Schema.optionalKey(Schema.String),
      param4: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ param5: Schema.String, param6: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putRequestBodyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postRequestBodyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const patchRequestBodyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putRequestBodyPrimitiveExampleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PetsSchema),
  response: Schema.toStandardSchemaV1(PetsSchema),
})

export const postRequestBodyPrimitiveExampleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.String),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const patchRequestBodyPrimitiveExampleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PetSchema),
  response: Schema.toStandardSchemaV1(PetSchema),
})

export const postRequestBodyMultiMediaTypesHandler = defineHandler({})

export const postRequestBodyFormDataExampleHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String,
      client_secret: Schema.String,
      scope: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})
