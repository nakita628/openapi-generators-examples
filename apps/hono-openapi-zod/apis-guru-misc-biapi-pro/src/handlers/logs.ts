import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConnectionLogSchema } from '../components'

export const logsHandler = new Hono().get(
  '/logs',
  describeRoute({
    description: 'Get logs about connections.<br><br>',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                connectionlogs: z.array(ConnectionLogSchema),
                total: z.number().meta({ description: 'total number of results' }).exactOptional(),
              }),
            ),
          },
        },
        description: 'connectionlogs',
      },
    },
    summary: 'Get connection logs',
    tags: ['Connections', 'Banks', 'Providers'],
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      period: z.string().exactOptional(),
      id_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_connection: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_connector: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      connector_uuid: z.string().exactOptional(),
      error: z.string().exactOptional(),
      id_source: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      expand: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
