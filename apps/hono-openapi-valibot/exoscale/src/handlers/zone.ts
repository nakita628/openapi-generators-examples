import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ zones: v.array(ZoneSchema) }))),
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
