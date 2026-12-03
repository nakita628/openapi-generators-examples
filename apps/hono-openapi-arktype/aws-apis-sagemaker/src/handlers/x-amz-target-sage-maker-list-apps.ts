import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListAppsResponseSchema, ListAppsRequestSchema } from '../components'

export const xAmzTargetSageMakerListAppsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListApps',
  describeRoute({
    operationId: 'ListApps',
    description: 'Lists apps.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAppsResponseSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListApps'",
    }),
  ),
  validator('json', ListAppsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
