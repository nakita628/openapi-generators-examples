import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  CheckoutErrorResponseEntitySchema,
  ValidateShopperIdRequestSchema,
  ValidateShopperIdResponseSchema,
} from '../components'

export const validateShopperIdHandler = new Hono().post(
  '/validateShopperId',
  describeRoute({
    tags: ['Utility'],
    summary: 'Validates shopper Id',
    description: 'Validates the shopperId.\n',
    operationId: 'post-validateShopperId',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: { 'application/json': { schema: resolver(ValidateShopperIdResponseSchema) } },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: { 'application/json': { schema: resolver(CheckoutErrorResponseEntitySchema) } },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: { 'application/json': { schema: resolver(CheckoutErrorResponseEntitySchema) } },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: { 'application/json': { schema: resolver(CheckoutErrorResponseEntitySchema) } },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: { 'application/json': { schema: resolver(CheckoutErrorResponseEntitySchema) } },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: { 'application/json': { schema: resolver(CheckoutErrorResponseEntitySchema) } },
      },
    },
  }),
  validator('json', ValidateShopperIdRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
