import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListWorkforces'",
    }),
  ),
  validator('json', ListWorkforcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
