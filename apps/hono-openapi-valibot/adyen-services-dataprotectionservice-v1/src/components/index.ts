import * as v from 'valibot'

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.strictObject({
      errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
      errorType: v.pipe(v.string(), v.description('The category of the error.')),
      message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
      pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceError' }),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const SubjectErasureByPspReferenceRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      forceErasure: v.pipe(
        v.boolean(),
        v.description(
          'Set this to **true** if you want to delete shopper-related data, even if the shopper has an existing recurring transaction. This only deletes the shopper-related data for the specific payment, but does not cancel the existing recurring transaction.',
        ),
      ),
      merchantAccount: v.pipe(v.string(), v.description('Your merchant account')),
      pspReference: v.pipe(
        v.string(),
        v.description(
          'The PSP reference of the payment. We will delete all shopper-related data for this payment.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'SubjectErasureByPspReferenceRequest' }),
)

export type SubjectErasureByPspReferenceRequest = v.InferOutput<
  typeof SubjectErasureByPspReferenceRequestSchema
>

export const SubjectErasureResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      result: v.pipe(
        v.picklist([
          'ACTIVE_RECURRING_TOKEN_EXISTS',
          'ALREADY_PROCESSED',
          'PAYMENT_NOT_FOUND',
          'SUCCESS',
        ]),
        v.description('The result of this operation.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SubjectErasureResponse' }),
)

export type SubjectErasureResponse = v.InferOutput<typeof SubjectErasureResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
