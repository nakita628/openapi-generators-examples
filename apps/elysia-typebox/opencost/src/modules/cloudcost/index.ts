import { Elysia, t } from 'elysia'
import {
  CloudCostItemSchema,
  CloudCostResponseSchema,
  CloudCostSetSchema,
} from '../../components/schemas'
import { CloudcostModel } from './model'

export const cloudcost = new Elysia()
  .model({
    CloudCostItem: CloudCostItemSchema,
    CloudCostResponse: CloudCostResponseSchema,
    CloudCostSet: CloudCostSetSchema,
  })
  .get('/cloudCost', ({ query }) => { throw new Error('Not implemented') }, {
    query: CloudcostModel.getCloudCostQuery,
    response: { 200: 'CloudCostResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'query for cloud provider billing data',
      description:
        'Retrieves non-K8s cloud provider costs via cloud integration. Requires `CLOUD_COST_ENABLED=true`; when disabled this route is not registered and requests return 404.',
      operationId: 'getCloudCost',
    },
  })
