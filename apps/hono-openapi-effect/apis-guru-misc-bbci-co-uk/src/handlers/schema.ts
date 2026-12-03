import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { IblSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema/ibl.json',
  describeRoute({
    description: 'Get schema',
    operationId: 'Get_Schema_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Get schema',
    tags: ['Metadata'],
  }),
  (c) => { throw new Error('Not implemented') },
)
