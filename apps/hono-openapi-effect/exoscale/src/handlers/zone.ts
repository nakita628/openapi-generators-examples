import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ zones: Schema.optionalKey(Schema.Array(ZoneSchema)) }),
              ),
            ),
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
