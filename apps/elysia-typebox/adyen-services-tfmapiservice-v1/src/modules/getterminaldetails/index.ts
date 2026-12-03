import { Elysia } from 'elysia'
import {
  AddressSchema,
  GetTerminalDetailsRequestSchema,
  GetTerminalDetailsResponseSchema,
  ServiceErrorSchema,
  StoreSchema,
} from '../../components/schemas'
import { GetterminaldetailsModel } from './model'

export const getterminaldetails = new Elysia()
  .model({
    Address: AddressSchema,
    GetTerminalDetailsRequest: GetTerminalDetailsRequestSchema,
    GetTerminalDetailsResponse: GetTerminalDetailsResponseSchema,
    ServiceError: ServiceErrorSchema,
    Store: StoreSchema,
  })
  .post('/getTerminalDetails', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetTerminalDetailsRequest',
    response: {
      200: 'GetTerminalDetailsResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get the details of a terminal',
      description:
        'Returns the details of a payment terminal, including where the terminal is assigned to. The response returns the same details that are provided in the terminal list in your Customer Area and in the Terminal Fleet report.\n\n>From January 1, 2025 POS Terminal Management API is deprecated and support stops on April 1, 2025. To automate the management of your terminal fleet, use our [Management API](https://docs.adyen.com/api-explorer/Management/latest/overview).',
      operationId: 'post-getTerminalDetails',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
