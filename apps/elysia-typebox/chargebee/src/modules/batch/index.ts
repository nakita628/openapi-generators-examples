import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
} from '../../components/schemas'
import { BatchModel } from './model'

export const batch = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
  })
  .post('/batch/usage_events', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BatchModel.ingest_usages_in_batchHeaders,
    body: BatchModel.ingest_usages_in_batchBody,
    response: {
      200: BatchModel.ingest_usages_in_batchResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['batch'],
      summary: 'Ingest usage events in batch',
      description:
        'This endpoint ingests a batch of usage events into Chargebee.  \n**Note**\n: - You can ingest **500** events in a batch ingestion.  \n**See also**\n\n* [Limits for Usage-based Billing in Chargebee](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages#usage-based-billing-limits)\n',
      operationId: 'ingest_usages_in_batch',
      security: [{ BasicAuth: [] }],
    },
  })
