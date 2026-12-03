import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OperationSchema, DbaasServiceCommonSchema } from '../components'

export const dbaasServiceHandler = new Hono()
  .get(
    '/dbaas-service',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'dbaas-services': Schema.optionalKey(Schema.Array(DbaasServiceCommonSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      description: 'List DBaaS services',
      summary: 'List DBaaS services',
      operationId: 'list-dbaas-services',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-service/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Delete a DBaaS service',
      summary: 'Delete a DBaaS service',
      operationId: 'delete-dbaas-service',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
