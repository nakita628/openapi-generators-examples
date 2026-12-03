import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListGatewaysResponseSchema, ListGatewaysRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessListGatewaysHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListGateways',
  describeRoute({
    operationId: 'ListGateways',
    description:
      'Retrieves a list of gateway summaries. Use GetGateway to retrieve details of a specific gateway. An optional gateway group ARN can be provided to only retrieve gateway summaries of gateways that are associated with that gateway group ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListGatewaysResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.ListGateways'",
    }),
  ),
  validator('json', ListGatewaysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
