import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListModelCardsResponseSchema, ListModelCardsRequestSchema } from '../components'

export const xAmzTargetSageMakerListModelCardsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelCards',
  describeRoute({
    operationId: 'ListModelCards',
    description: 'List existing model cards.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListModelCardsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListModelCards'",
    }),
  ),
  validator('json', ListModelCardsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
