import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListWorkforcesResponseSchema, ListWorkforcesRequestSchema } from '../components'

export const xAmzTargetSageMakerListWorkforcesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListWorkforces',
  describeRoute({
    operationId: 'ListWorkforces',
    description:
      'Use this operation to list all private and vendor workforces in an Amazon Web Services Region. Note that you can only have one private workforce per Amazon Web Services Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWorkforcesResponseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.ListWorkforces'),
    }),
  ),
  validator('json', ListWorkforcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
