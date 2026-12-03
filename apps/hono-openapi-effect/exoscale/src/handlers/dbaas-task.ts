import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DbaasTaskSchema, DbaasServiceNameSchema } from '../components'

export const dbaasTaskHandler = new Hono().get(
  '/dbaas-task/:service/:id',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(DbaasTaskSchema)) },
        },
      },
    },
    description: 'Get a DBaaS task',
    summary: 'Get a DBaaS task',
    operationId: 'get-dbaas-task',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ service: DbaasServiceNameSchema, id: Schema.String.check(Schema.isUUID()) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
