import { type } from 'arktype'

export const CreateStatusSchema = type({
  'id?': 'string',
  'status?': 'number.integer',
  'uri?': 'string',
})

export type CreateStatusSchema = typeof CreateStatusSchema.infer

export const DeleteStatusSchema = type({ 'status?': 'number.integer' })

export type DeleteStatusSchema = typeof DeleteStatusSchema.infer

export const ErrorSchema = type({ 'message?': 'string', 'status?': 'number.integer' })

export type ErrorSchema = typeof ErrorSchema.infer

export const UpdateStatusSchema = type({ 'data?': type({}), 'status?': 'number.integer' })

export type UpdateStatusSchema = typeof UpdateStatusSchema.infer
