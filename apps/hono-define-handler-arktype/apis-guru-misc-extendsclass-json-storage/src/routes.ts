import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CreateStatusSchema = type({
  'id?': 'string',
  'status?': 'number.integer',
  'uri?': 'string',
})

export type CreateStatus = typeof CreateStatusSchema.infer

export const DeleteStatusSchema = type({ 'status?': 'number.integer' })

export type DeleteStatus = typeof DeleteStatusSchema.infer

export const ErrorSchema = type({ 'message?': 'string', 'status?': 'number.integer' })

export type Error = typeof ErrorSchema.infer

export const UpdateStatusSchema = type({ 'data?': type({}), 'status?': 'number.integer' })

export type UpdateStatus = typeof UpdateStatusSchema.infer

export const postBinHandler = defineHandler({
  response: { '~standard': CreateStatusSchema['~standard'] },
})

export const getBinIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const putBinIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': UpdateStatusSchema['~standard'] },
})

export const deleteBinIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DeleteStatusSchema['~standard'] },
})

export const patchBinIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': UpdateStatusSchema['~standard'] },
})
