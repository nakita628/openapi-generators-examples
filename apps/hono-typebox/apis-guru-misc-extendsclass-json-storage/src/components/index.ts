import { Type, type Static } from 'typebox'

export const CreateStatusSchema = Type.Object({
  id: Type.Optional(Type.String()),
  status: Type.Optional(Type.Integer()),
  uri: Type.Optional(Type.String()),
})

export type CreateStatus = Static<typeof CreateStatusSchema>

export const DeleteStatusSchema = Type.Object({ status: Type.Optional(Type.Integer()) })

export type DeleteStatus = Static<typeof DeleteStatusSchema>

export const ErrorSchema = Type.Object({
  message: Type.Optional(Type.String()),
  status: Type.Optional(Type.Integer()),
})

export type Error = Static<typeof ErrorSchema>

export const UpdateStatusSchema = Type.Object({
  data: Type.Optional(Type.Object({})),
  status: Type.Optional(Type.Integer()),
})

export type UpdateStatus = Static<typeof UpdateStatusSchema>
