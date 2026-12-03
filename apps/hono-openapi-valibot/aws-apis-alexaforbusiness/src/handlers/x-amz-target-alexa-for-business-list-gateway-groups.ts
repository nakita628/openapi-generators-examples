import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('AlexaForBusiness.ListGatewayGroups'),
    }),
  ),
  validator('json', ListGatewayGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
