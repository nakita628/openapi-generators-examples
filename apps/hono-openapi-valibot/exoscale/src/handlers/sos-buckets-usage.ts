import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(
              v.partial(v.object({ 'sos-buckets-usage': v.array(SosBucketUsageSchema) })),
            ),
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
