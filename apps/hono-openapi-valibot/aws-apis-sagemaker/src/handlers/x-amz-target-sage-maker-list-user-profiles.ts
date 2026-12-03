import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListUserProfiles'),
    }),
  ),
  validator('json', ListUserProfilesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
