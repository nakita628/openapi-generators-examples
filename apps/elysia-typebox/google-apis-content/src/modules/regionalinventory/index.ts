import { Elysia } from 'elysia'
import {
  CustomAttributeSchema,
  ErrorSchema,
  ErrorsSchema,
  PriceSchema,
  RegionalInventorySchema,
  RegionalinventoryCustomBatchRequestSchema,
  RegionalinventoryCustomBatchRequestEntrySchema,
  RegionalinventoryCustomBatchResponseSchema,
  RegionalinventoryCustomBatchResponseEntrySchema,
} from '../../components/schemas'
import { RegionalinventoryModel } from './model'

export const regionalinventory = new Elysia()
  .model({
    CustomAttribute: CustomAttributeSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Price: PriceSchema,
    RegionalInventory: RegionalInventorySchema,
    RegionalinventoryCustomBatchRequest: RegionalinventoryCustomBatchRequestSchema,
    RegionalinventoryCustomBatchRequestEntry: RegionalinventoryCustomBatchRequestEntrySchema,
    RegionalinventoryCustomBatchResponse: RegionalinventoryCustomBatchResponseSchema,
    RegionalinventoryCustomBatchResponseEntry: RegionalinventoryCustomBatchResponseEntrySchema,
  })
  .post('/regionalinventory/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RegionalinventoryModel.contentRegionalinventoryCustombatchQuery,
    body: 'RegionalinventoryCustomBatchRequest',
    response: { 200: 'RegionalinventoryCustomBatchResponse' },
    detail: {
      tags: ['regionalinventory'],
      description:
        'Updates regional inventory for multiple products or regions in a single request.',
      operationId: 'content.regionalinventory.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
