import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  'sos-buckets-usage': Schema.optionalKey(Schema.Array(SosBucketUsageSchema)),
                }),
              ),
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
