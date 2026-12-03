import { Elysia } from 'elysia'
import {
  CustomAttributeSchema,
  ErrorSchema,
  ErrorsSchema,
  LocalInventorySchema,
  LocalinventoryCustomBatchRequestSchema,
  LocalinventoryCustomBatchRequestEntrySchema,
  LocalinventoryCustomBatchResponseSchema,
  LocalinventoryCustomBatchResponseEntrySchema,
  PriceSchema,
} from '../../components/schemas'
import { LocalinventoryModel } from './model'

export const localinventory = new Elysia()
  .model({
    CustomAttribute: CustomAttributeSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    LocalInventory: LocalInventorySchema,
    LocalinventoryCustomBatchRequest: LocalinventoryCustomBatchRequestSchema,
    LocalinventoryCustomBatchRequestEntry: LocalinventoryCustomBatchRequestEntrySchema,
    LocalinventoryCustomBatchResponse: LocalinventoryCustomBatchResponseSchema,
    LocalinventoryCustomBatchResponseEntry: LocalinventoryCustomBatchResponseEntrySchema,
    Price: PriceSchema,
  })
  .post('/localinventory/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LocalinventoryModel.contentLocalinventoryCustombatchQuery,
    body: 'LocalinventoryCustomBatchRequest',
    response: { 200: 'LocalinventoryCustomBatchResponse' },
    detail: {
      tags: ['localinventory'],
      description: 'Updates local inventory for multiple products or stores in a single request.',
      operationId: 'content.localinventory.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
