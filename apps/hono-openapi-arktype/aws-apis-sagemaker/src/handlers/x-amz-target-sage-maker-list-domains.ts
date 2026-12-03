import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListDomainsResponseSchema, ListDomainsRequestSchema } from '../components'

export const xAmzTargetSageMakerListDomainsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListDomains',
  describeRoute({
    operationId: 'ListDomains',
    description: 'Lists the domains.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDomainsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListDomains'",
    }),
  ),
  validator('json', ListDomainsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
