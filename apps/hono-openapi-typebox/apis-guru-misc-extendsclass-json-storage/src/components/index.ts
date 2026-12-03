import { Type, type Static } from 'typebox'

export const CreateStatusSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    uri: Type.Optional(Type.String()),
  },
  { ref: 'CreateStatus' },
)

export type CreateStatus = Static<typeof CreateStatusSchema>

export const DeleteStatusSchema = Type.Object(
  { status: Type.Optional(Type.Integer()) },
  { ref: 'DeleteStatus' },
)

export type DeleteStatus = Static<typeof DeleteStatusSchema>

export const ErrorSchema = Type.Object(
  { message: Type.Optional(Type.String()), status: Type.Optional(Type.Integer()) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const UpdateStatusSchema = Type.Object(
  { data: Type.Optional(Type.Object({})), status: Type.Optional(Type.Integer()) },
  { ref: 'UpdateStatus' },
)

export type UpdateStatus = Static<typeof UpdateStatusSchema>
