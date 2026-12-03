import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

export const batchGetChannelHandler = new Hono().post(
  '/BatchGetChannel',
  describeRoute({
    operationId: 'BatchGetChannel',
    description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetChannelResponseSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      arns: z
        .array(ChannelArnSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Array of ARNs, one per channel.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
