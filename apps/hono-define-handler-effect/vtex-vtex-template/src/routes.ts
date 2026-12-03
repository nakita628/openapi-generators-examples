import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt32()),
  message: Schema.String,
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PetSchema = Schema.Struct({
  id: Schema.Union([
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
  name: Schema.String,
  tag: Schema.optionalKey(Schema.String),
})

export type Pet = Schema.Schema.Type<typeof PetSchema>

export const PetsSchema = Schema.Array(PetSchema)

export type Pets = Schema.Schema.Type<typeof PetsSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getPetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(PetsSchema),
})

export const postPetsHandler = defineHandler({})

export const getPetsPetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ petId: Schema.String })),
  response: Schema.toStandardSchemaV1(PetsSchema),
})
