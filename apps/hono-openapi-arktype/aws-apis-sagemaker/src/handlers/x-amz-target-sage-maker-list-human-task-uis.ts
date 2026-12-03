import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'SageMaker.ListHumanTaskUis'",
    }),
  ),
  validator('json', ListHumanTaskUisRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
