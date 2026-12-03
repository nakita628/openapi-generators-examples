import { type } from 'arktype'

export const ErrorResponseSchema = type({
  'error?': type({
    'code?': 'string',
    'message?': 'string',
    'param?': 'string',
    'type?': 'string',
  }),
})

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer
