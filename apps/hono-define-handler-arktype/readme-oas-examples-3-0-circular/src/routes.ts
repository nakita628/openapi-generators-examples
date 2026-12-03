import { defineHandler } from 'hono/factory'
import { scope } from 'arktype'

export const ErrorMessageSchema = scope({
  ErrorMessageSchema: {
    'statusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'error?': 'string | null',
    'inner?': 'ErrorMessageSchema',
    'canBeRetried?': "'Unknown' | 'Yes' | 'No'",
    'detailedErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
}).export().ErrorMessageSchema

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const getAnythingHandler = defineHandler({})
