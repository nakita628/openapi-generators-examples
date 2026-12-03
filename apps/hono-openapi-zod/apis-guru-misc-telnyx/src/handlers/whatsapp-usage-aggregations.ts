import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { WhatsAppUsageAggregationsResponseContainerSchema } from '../components'

export const whatsappUsageAggregationsHandler = new Hono().get(
  '/whatsapp_usage_aggregations',
  describeRoute({
    description:
      'Generate and fetch WhatsApp usage aggregations synchronously. This endpoint will both generate and fetch the WhatsApp aggregations over a specified time period. ',
    operationId: 'getUsageAggregationsSync',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(WhatsAppUsageAggregationsResponseContainerSchema),
          },
        },
        description: 'Successful',
      },
    },
    security: [{ bearerAuth: [] }],
    tags: ['WhatsApp Usage Aggregations'],
  }),
  validator(
    'query',
    z.object({
      start_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
      end_date: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2020-07-01T00:00:00-06:00'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
