import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, HubsSchema } from '../components'

export const enterpriseHubsHandler = new Hono().get(
  '/enterprise_hubs',
  describeRoute({
    operationId: 'get_enterprise_hubs_v2025.0',
    summary: 'List all Box Hubs for requesting enterprise',
    description:
      'Retrieves all Box Hubs for a given enterprise.\n\nAdmins or Hub Co-admins of an enterprise\nwith GCM scope can make this call.',
    responses: {
      '200': {
        description: 'Returns all Box Hubs for the given user or enterprise.',
        content: { 'application/json': { schema: resolver(HubsSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Box Hubs'],
  }),
  validator(
    'query',
    type({
      'query?': 'string',
      'sort?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  ),
  validator('header', type({ 'box-version': "'2025.0'" })),
  (c) => { throw new Error('Not implemented') },
)
