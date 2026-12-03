import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListUserProfilesResponseSchema, ListUserProfilesRequestSchema } from '../components'

export const xAmzTargetSageMakerListUserProfilesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListUserProfiles',
  describeRoute({
    operationId: 'ListUserProfiles',
    description: 'Lists user profiles.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListUserProfilesResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListUserProfiles'",
    }),
  ),
  validator('json', ListUserProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
