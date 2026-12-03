import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListFeatureGroupsResponseSchema, ListFeatureGroupsRequestSchema } from '../components'

export const xAmzTargetSageMakerListFeatureGroupsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListFeatureGroups',
  describeRoute({
    operationId: 'ListFeatureGroups',
    description: 'List <code>FeatureGroup</code>s based on given filter and order.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListFeatureGroupsResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.ListFeatureGroups'),
    }),
  ),
  validator('json', ListFeatureGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
