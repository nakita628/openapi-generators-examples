import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListSpacesResponseSchema, ListSpacesRequestSchema } from '../components'

export const xAmzTargetSageMakerListSpacesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListSpaces',
  describeRoute({
    operationId: 'ListSpaces',
    description: 'Lists spaces.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListSpacesResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListSpaces'",
    }),
  ),
  validator('json', ListSpacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
