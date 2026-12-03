import { Elysia } from 'elysia'
import {
  AvailableFulfilmentTimes409ErrorSchema,
  Checkout404ErrorSchema,
  Checkout409ErrorSchema,
  CheckoutDefaultErrorSchema,
  CheckoutGet400ErrorSchema,
  CheckoutGetResponseSchema,
  CheckoutIssueSchema,
  CheckoutUpdate400ErrorSchema,
  CheckoutUpdateResponseSchema,
  GetAvailableFulfilmentTimesResponseSchema,
} from '../../components/schemas'
import { CheckoutModel } from './model'

export const checkout = new Elysia()
  .model({
    AvailableFulfilmentTimes409Error: AvailableFulfilmentTimes409ErrorSchema,
    Checkout404Error: Checkout404ErrorSchema,
    Checkout409Error: Checkout409ErrorSchema,
    CheckoutDefaultError: CheckoutDefaultErrorSchema,
    CheckoutGet400Error: CheckoutGet400ErrorSchema,
    CheckoutGetResponse: CheckoutGetResponseSchema,
    CheckoutIssue: CheckoutIssueSchema,
    CheckoutUpdate400Error: CheckoutUpdate400ErrorSchema,
    CheckoutUpdateResponse: CheckoutUpdateResponseSchema,
    GetAvailableFulfilmentTimesResponse: GetAvailableFulfilmentTimesResponseSchema,
  })
  .get('/checkout/:tenant/:checkoutId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CheckoutModel.getCheckoutByTenantByCheckoutIdParams,
    headers: CheckoutModel.getCheckoutByTenantByCheckoutIdHeaders,
    response: {
      200: 'CheckoutGetResponse',
      400: 'CheckoutGet400Error',
      401: 'CheckoutDefaultError',
      403: 'CheckoutDefaultError',
      404: 'Checkout404Error',
      409: 'Checkout409Error',
      429: 'CheckoutDefaultError',
      500: 'CheckoutDefaultError',
      503: 'CheckoutDefaultError',
    },
    detail: {
      tags: ['Checkout', 'publicly-accessible'],
      summary: 'Get Checkout',
      description:
        'Get the details required to fulfil an order, which includes:\n  - The restaurant selling the items to be purchased\n  - The customer making the purchase\n  - How, where and when the items will be received by the customer\n  - Instructions about the order\n',
      operationId: 'getCheckoutByTenantByCheckoutId',
      security: [{ Bearer: [] }],
    },
  })
  .patch('/checkout/:tenant/:checkoutId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CheckoutModel.patchCheckoutByTenantByCheckoutIdParams,
    headers: CheckoutModel.patchCheckoutByTenantByCheckoutIdHeaders,
    response: {
      200: 'CheckoutUpdateResponse',
      400: 'CheckoutUpdate400Error',
      401: 'CheckoutDefaultError',
      403: 'CheckoutDefaultError',
      404: 'Checkout404Error',
      409: 'Checkout409Error',
      429: 'CheckoutDefaultError',
      500: 'CheckoutDefaultError',
      503: 'CheckoutDefaultError',
    },
    detail: {
      tags: ['Checkout', 'publicly-accessible'],
      summary: 'Update Checkout',
      description:
        'Update the details required to fulfil an order, which includes:\n  - The customer making the purchase\n  - Where and when the items will be received by the customer\n  - Instructions about the order\n',
      operationId: 'patchCheckoutByTenantByCheckoutId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/checkout/:tenant/:checkoutId/fulfilment/availabletimes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CheckoutModel.getCheckoutByTenantByCheckoutIdFulfilmentAvailabletimesParams,
    headers: CheckoutModel.getCheckoutByTenantByCheckoutIdFulfilmentAvailabletimesHeaders,
    response: {
      200: 'GetAvailableFulfilmentTimesResponse',
      400: 'CheckoutGet400Error',
      404: 'Checkout404Error',
      409: 'AvailableFulfilmentTimes409Error',
      429: 'CheckoutDefaultError',
      500: 'CheckoutDefaultError',
      503: 'CheckoutDefaultError',
    },
    detail: {
      tags: ['Checkout', 'publicly-accessible'],
      summary: 'Get Available Fulfilment Times',
      description: 'Gets a collection of times for when an order can be fulfilled.',
      operationId: 'getCheckoutByTenantByCheckoutIdFulfilmentAvailabletimes',
    },
  })
