import * as z from 'zod'

export const ServiceErrorSchema = z
  .strictObject({
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const SubjectErasureByPspReferenceRequestSchema = z
  .strictObject({
    forceErasure: z
      .boolean()
      .meta({
        description:
          'Set this to **true** if you want to delete shopper-related data, even if the shopper has an existing recurring transaction. This only deletes the shopper-related data for the specific payment, but does not cancel the existing recurring transaction.',
      })
      .exactOptional(),
    merchantAccount: z.string().meta({ description: 'Your merchant account' }).exactOptional(),
    pspReference: z
      .string()
      .meta({
        description:
          'The PSP reference of the payment. We will delete all shopper-related data for this payment.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubjectErasureByPspReferenceRequest' })

export type SubjectErasureByPspReferenceRequest = z.infer<
  typeof SubjectErasureByPspReferenceRequestSchema
>

export const SubjectErasureResponseSchema = z
  .strictObject({
    result: z
      .enum(['ACTIVE_RECURRING_TOKEN_EXISTS', 'ALREADY_PROCESSED', 'PAYMENT_NOT_FOUND', 'SUCCESS'])
      .meta({ description: 'The result of this operation.' })
      .exactOptional(),
  })
  .meta({ ref: 'SubjectErasureResponse' })

export type SubjectErasureResponse = z.infer<typeof SubjectErasureResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
