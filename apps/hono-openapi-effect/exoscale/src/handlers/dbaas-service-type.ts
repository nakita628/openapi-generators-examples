import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DbaasServiceTypeSchema } from '../components'

export const dbaasServiceTypeHandler = new Hono()
  .get(
    '/dbaas-service-type',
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
                    'dbaas-service-types': Schema.optionalKey(Schema.Array(DbaasServiceTypeSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
      description: 'List available service types for DBaaS',
      summary: 'DBaaS Service Types',
      operationId: 'list-dbaas-service-types',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-service-type/:service-type-name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasServiceTypeSchema)),
            },
          },
        },
      },
      description: 'Get a DBaaS service type',
      summary: 'Get a DBaaS service type',
      operationId: 'get-dbaas-service-type',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-type-name': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
