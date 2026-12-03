import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CreateStatusSchema = type({
  'id?': 'string',
  'status?': 'number.integer',
  'uri?': 'string',
}).configure({ ref: 'CreateStatus' })

export type CreateStatus = typeof CreateStatusSchema.infer

export const DeleteStatusSchema = type({ 'status?': 'number.integer' }).configure({
  ref: 'DeleteStatus',
})

export type DeleteStatus = typeof DeleteStatusSchema.infer

export const ErrorSchema = type({ 'message?': 'string', 'status?': 'number.integer' }).configure({
  ref: 'Error',
})

export type Error = typeof ErrorSchema.infer

export const UpdateStatusSchema = type({
  'data?': type({}),
  'status?': 'number.integer',
}).configure({ ref: 'UpdateStatus' })

export type UpdateStatus = typeof UpdateStatusSchema.infer
