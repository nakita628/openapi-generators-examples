import { Elysia } from 'elysia'
import {
  CheckoutErrorResponseEntitySchema,
  ResultSchema,
  ShopperIdPaymentMethodSchema,
  ValidateShopperIdRequestSchema,
  ValidateShopperIdResponseSchema,
} from '../../components/schemas'
import { ValidateshopperidModel } from './model'

export const validateshopperid = new Elysia()
  .model({
    CheckoutErrorResponseEntity: CheckoutErrorResponseEntitySchema,
    Result: ResultSchema,
    ShopperIdPaymentMethod: ShopperIdPaymentMethodSchema,
    ValidateShopperIdRequest: ValidateShopperIdRequestSchema,
    ValidateShopperIdResponse: ValidateShopperIdResponseSchema,
  })
  .post('/validateShopperId', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidateShopperIdRequest',
    response: {
      200: 'ValidateShopperIdResponse',
      400: 'CheckoutErrorResponseEntity',
      401: 'CheckoutErrorResponseEntity',
      403: 'CheckoutErrorResponseEntity',
      422: 'CheckoutErrorResponseEntity',
      500: 'CheckoutErrorResponseEntity',
    },
    detail: {
      tags: ['Utility'],
      summary: 'Validates shopper Id',
      description: 'Validates the shopperId.\n',
      operationId: 'post-validateShopperId',
    },
  })
