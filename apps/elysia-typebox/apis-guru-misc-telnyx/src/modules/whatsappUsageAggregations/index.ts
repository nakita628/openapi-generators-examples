import { Elysia } from 'elysia'
import {
  MoneySchema,
  WhatsAppUsageAggregationSchema,
  WhatsAppUsageAggregationsResponseContainerSchema,
} from '../../components/schemas'
import { WhatsappUsageAggregationsModel } from './model'

export const whatsappUsageAggregations = new Elysia()
  .model({
    Money: MoneySchema,
    WhatsAppUsageAggregation: WhatsAppUsageAggregationSchema,
    WhatsAppUsageAggregationsResponseContainer: WhatsAppUsageAggregationsResponseContainerSchema,
  })
  .get('/whatsapp_usage_aggregations', ({ query }) => { throw new Error('Not implemented') }, {
    query: WhatsappUsageAggregationsModel.getUsageAggregationsSyncQuery,
    response: { 200: 'WhatsAppUsageAggregationsResponseContainer' },
    detail: {
      tags: ['WhatsApp Usage Aggregations'],
      description:
        'Generate and fetch WhatsApp usage aggregations synchronously. This endpoint will both generate and fetch the WhatsApp aggregations over a specified time period. ',
      operationId: 'getUsageAggregationsSync',
      security: [{ bearerAuth: [] }],
    },
  })
