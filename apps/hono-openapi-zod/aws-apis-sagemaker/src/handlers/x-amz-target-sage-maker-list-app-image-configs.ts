import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListAppImageConfigsResponseSchema, ListAppImageConfigsRequestSchema } from '../components'

export const xAmzTargetSageMakerListAppImageConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
  describeRoute({
    operationId: 'ListAppImageConfigs',
    description:
      'Lists the AppImageConfigs in your account and their properties. The list can be filtered by creation time or modified time, and whether the AppImageConfig name contains a specified string.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAppImageConfigsResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListAppImageConfigs'),
    }),
  ),
  validator('json', ListAppImageConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
