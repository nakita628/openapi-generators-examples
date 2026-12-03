import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientErrorSchema, DevicePinnersSchema } from '../components'

export const enterprisesHandler = new Hono().get(
  '/enterprises/:enterprise_id/device_pinners',
  describeRoute({
    description:
      'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
    operationId: 'get_enterprises_id_device_pinners',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DevicePinnersSchema) } },
        description: 'Returns a list of device pins for a given enterprise.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description: 'An unexpected client error.',
      },
    },
    summary: 'List enterprise device pins',
    tags: ['Device pinners'],
  }),
  validator('param', type({ enterprise_id: 'string' })),
  validator(
    'query',
    type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'direction?': "'ASC' | 'DESC'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
