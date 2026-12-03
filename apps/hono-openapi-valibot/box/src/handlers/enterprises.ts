import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, DevicePinnersSchema } from '../components'

export const enterprisesHandler = new Hono().get(
  '/enterprises/:enterprise_id/device_pinners',
  describeRoute({
    operationId: 'get_enterprises_id_device_pinners',
    summary: 'List enterprise device pins',
    description:
      'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
    responses: {
      '200': {
        description: 'Returns a list of device pins for a given enterprise.',
        content: { 'application/json': { schema: resolver(DevicePinnersSchema) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Device pinners'],
  }),
  validator('param', v.object({ enterprise_id: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        marker: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
        direction: v.picklist(['ASC', 'DESC']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
