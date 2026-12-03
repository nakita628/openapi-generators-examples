import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListHubsResponseSchema, ListHubsRequestSchema } from '../components'

export const xAmzTargetSageMakerListHubsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHubs',
  describeRoute({
    operationId: 'ListHubs',
    description:
      '<p>List all existing hubs.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListHubsResponseSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.ListHubs'",
    }),
  ),
  validator('json', ListHubsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
