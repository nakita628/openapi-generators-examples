import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListHumanTaskUisResponseSchema, ListHumanTaskUisRequestSchema } from '../components'

export const xAmzTargetSageMakerListHumanTaskUisHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListHumanTaskUis',
  describeRoute({
    operationId: 'ListHumanTaskUis',
    description: 'Returns information about the human task user interfaces in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListHumanTaskUisResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.ListHumanTaskUis'),
    }),
  ),
  validator('json', ListHumanTaskUisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
