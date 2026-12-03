import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { ZoneSchema } from '../components'

export const zoneHandler = new Hono().get(
  '/zone',
  describeRoute({
    tags: ['zone'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(type({ 'zones?': type(ZoneSchema).array() })) },
        },
      },
    },
    description: '',
    summary: 'List Zones',
    operationId: 'list-zones',
  }),
  (c) => { throw new Error('Not implemented') },
)
