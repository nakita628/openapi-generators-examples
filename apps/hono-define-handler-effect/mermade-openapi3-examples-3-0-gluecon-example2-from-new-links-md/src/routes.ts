import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getEmployeesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      managerId: Schema.optionalKey(Schema.String),
    }),
  ),
})
