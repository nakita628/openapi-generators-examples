import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ 'sos-buckets-usage': z.array(SosBucketUsageSchema).exactOptional() }),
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
