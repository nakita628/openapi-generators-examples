import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
        end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
