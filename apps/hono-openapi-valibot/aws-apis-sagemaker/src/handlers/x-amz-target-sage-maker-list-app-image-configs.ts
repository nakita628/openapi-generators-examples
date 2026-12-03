import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.ListAppImageConfigs'),
    }),
  ),
  validator('json', ListAppImageConfigsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
