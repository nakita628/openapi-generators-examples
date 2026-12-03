import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { ZoneSchema } from '../components'

export const zoneHandler = new Hono().get(
  '/zone',
  describeRoute({
    tags: ['zone'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(z.object({ zones: z.array(ZoneSchema).exactOptional() })),
          },
        },
      },
    },
    description: '',
    summary: 'List Zones',
    operationId: 'list-zones',
  }),
  (c) => { throw new Error('Not implemented') },
)
