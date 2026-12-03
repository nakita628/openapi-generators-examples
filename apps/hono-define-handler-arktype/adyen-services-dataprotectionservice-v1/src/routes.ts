import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const SubjectErasureByPspReferenceRequestSchema = type({
  'forceErasure?': type('boolean').describe(
    'Set this to **true** if you want to delete shopper-related data, even if the shopper has an existing recurring transaction. This only deletes the shopper-related data for the specific payment, but does not cancel the existing recurring transaction.',
  ),
  'merchantAccount?': type('string').describe('Your merchant account'),
  'pspReference?': type('string').describe(
    'The PSP reference of the payment. We will delete all shopper-related data for this payment.',
  ),
  '+': 'reject',
})

export type SubjectErasureByPspReferenceRequest =
  typeof SubjectErasureByPspReferenceRequestSchema.infer

export const SubjectErasureResponseSchema = type({
  'result?': type(
    "'ACTIVE_RECURRING_TOKEN_EXISTS' | 'ALREADY_PROCESSED' | 'PAYMENT_NOT_FOUND' | 'SUCCESS'",
  ).describe('The result of this operation.'),
  '+': 'reject',
})

export type SubjectErasureResponse = typeof SubjectErasureResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postRequestSubjectErasureHandler = defineHandler({
  json: { '~standard': SubjectErasureByPspReferenceRequestSchema['~standard'] },
  response: { '~standard': SubjectErasureResponseSchema['~standard'] },
})
