import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { EndpointGetIndustriesSchema } from '../components'

export const industriesHandler = new Hono().get(
  '/industries',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EndpointGetIndustriesSchema)),
          },
        },
        description: 'Valid Response',
      },
    },
    security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    tags: ['industries'],
  }),
  (c) => { throw new Error('Not implemented') },
)
