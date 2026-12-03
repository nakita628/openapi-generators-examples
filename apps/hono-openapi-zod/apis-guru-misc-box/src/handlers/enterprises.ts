import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ enterprise_id: z.string() })),
  validator(
    'query',
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
