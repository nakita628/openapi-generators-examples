import { Elysia } from 'elysia'
import {
  CheckoutErrorResponseEntitySchema,
  ResultSchema,
  ShopperTaxIdentificationSchema,
  TaxIdentificationTypeSchema,
  VerifiedShopperTaxIdentificationSchema,
  VerifyShopperTaxIdentificationRequestSchema,
  VerifyShopperTaxIdentificationResponseSchema,
} from '../../components/schemas'
import { VerifyshoppertaxidentificationModel } from './model'

export const verifyshoppertaxidentification = new Elysia()
  .model({
    CheckoutErrorResponseEntity: CheckoutErrorResponseEntitySchema,
    Result: ResultSchema,
    ShopperTaxIdentification: ShopperTaxIdentificationSchema,
    TaxIdentificationType: TaxIdentificationTypeSchema,
    VerifiedShopperTaxIdentification: VerifiedShopperTaxIdentificationSchema,
    VerifyShopperTaxIdentificationRequest: VerifyShopperTaxIdentificationRequestSchema,
    VerifyShopperTaxIdentificationResponse: VerifyShopperTaxIdentificationResponseSchema,
  })
  .post('/verifyShopperTaxIdentification', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifyShopperTaxIdentificationRequest',
    response: {
      200: 'VerifyShopperTaxIdentificationResponse',
      400: 'CheckoutErrorResponseEntity',
      401: 'CheckoutErrorResponseEntity',
      403: 'CheckoutErrorResponseEntity',
      422: 'CheckoutErrorResponseEntity',
      500: 'CheckoutErrorResponseEntity',
    },
    detail: {
      tags: ['Utility'],
      summary: "Verify the shopper's tax identification.",
      description:
        "In some countries, collecting and verifying tax information is required for regulatory compliance. Submit the shopper's tax identification for verification; when the verification succeeds, the response returns an opaque token that you submit in /payments.",
      operationId: 'post-verifyShopperTaxIdentification',
    },
  })
