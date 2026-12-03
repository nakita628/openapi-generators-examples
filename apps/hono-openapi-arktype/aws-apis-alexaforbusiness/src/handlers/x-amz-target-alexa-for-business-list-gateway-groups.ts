import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListGatewayGroupsResponseSchema, ListGatewayGroupsRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessListGatewayGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ListGatewayGroups',
  describeRoute({
    operationId: 'ListGatewayGroups',
    description:
      'Retrieves a list of gateway group summaries. Use GetGatewayGroup to retrieve details of a specific gateway group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListGatewayGroupsResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.ListGatewayGroups'",
    }),
  ),
  validator('json', ListGatewayGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
