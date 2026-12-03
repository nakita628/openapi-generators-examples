import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const CreateStatusSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uri: Schema.optionalKey(Schema.String),
})

export type CreateStatus = Schema.Schema.Type<typeof CreateStatusSchema>

export const DeleteStatusSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DeleteStatus = Schema.Schema.Type<typeof DeleteStatusSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const UpdateStatusSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({})),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UpdateStatus = Schema.Schema.Type<typeof UpdateStatusSchema>

export const postBinHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CreateStatusSchema),
})

export const getBinIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putBinIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateStatusSchema),
})

export const deleteBinIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeleteStatusSchema),
})

export const patchBinIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(UpdateStatusSchema),
})
