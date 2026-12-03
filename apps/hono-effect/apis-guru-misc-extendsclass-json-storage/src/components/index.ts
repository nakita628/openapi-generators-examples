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
