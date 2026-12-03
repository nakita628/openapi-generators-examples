import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListWorkforces'),
    }),
  ),
  validator('json', ListWorkforcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
