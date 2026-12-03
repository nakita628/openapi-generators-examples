import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { SosBucketUsageSchema } from '../components'

export const sosBucketsUsageHandler = new Hono().get(
  '/sos-buckets-usage',
  describeRoute({
    tags: ['sos'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(type({ 'sos-buckets-usage?': type(SosBucketUsageSchema).array() })),
          },
        },
      },
    },
    description: '',
    summary: 'List SOS Buckets Usage',
    operationId: 'list-sos-buckets-usage',
  }),
  (c) => { throw new Error('Not implemented') },
)
