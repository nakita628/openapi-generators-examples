import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PositionSchema } from '../components'

export const positionsHandler = new Hono().get(
  '/positions',
  describeRoute({
    description:
      "We strongly recommend using [Traccar WebSocket API](https://www.traccar.org/traccar-api/) instead of periodically polling positions endpoint. Without any params, it returns a list of last known positions for all the user's Devices. _from_ and _to_ fields are not required with _id_.",
    responses: {
      '200': {
        content: {
          'application/gpx+xml': { schema: resolver(z.array(PositionSchema)) },
          'application/json': { schema: resolver(z.array(PositionSchema)) },
          'text/csv': { schema: resolver(z.array(PositionSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Fetches a list of Positions',
    tags: ['Positions'],
  }),
  validator(
    'query',
    z.object({
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
