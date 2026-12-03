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
  DisputeSchema,
} from '../../components/schemas'
import { DisputesModel } from './model'

export const disputes = new Elysia()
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
    Dispute: DisputeSchema,
  })
  .get('/disputes/:dispute-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DisputesModel.retrieve_a_disputeParams,
    headers: DisputesModel.retrieve_a_disputeHeaders,
    response: {
      200: DisputesModel.retrieve_a_disputeResponse200,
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
      tags: ['disputes'],
      summary: 'Retrieve A Dispute',
      description:
        "Retrieves a dispute identified by its unique id.\n\nUse this operation to check the current [`status`](/docs/api/disputes/dispute-object#status) of a dispute, the amount under dispute, and the transaction and customer it relates to. To find disputes when you don't have the dispute id, use the [List disputes](/docs/api/disputes/list-disputes) operation.\n",
      operationId: 'retrieve_a_dispute',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/disputes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DisputesModel.list_disputesQuery,
    headers: DisputesModel.list_disputesHeaders,
    response: {
      200: DisputesModel.list_disputesResponse200,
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
      tags: ['disputes'],
      summary: 'List Disputes',
      description:
        'Lists the disputes raised against the transactions on your site, with the most recently created dispute first.\n\nUse the filter parameters to narrow the list to the disputes you want to act on. For example, filter on `status` to work through the disputes that are still open, or on `customer_id` to review every dispute raised by one customer.\n\nThis operation does not support a `sort_by` parameter. The results are always ordered by `created_at` in descending order.\n',
      operationId: 'list_disputes',
      security: [{ BasicAuth: [] }],
    },
  })
