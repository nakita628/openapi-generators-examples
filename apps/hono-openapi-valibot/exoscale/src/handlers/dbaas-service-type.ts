import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(v.object({ 'dbaas-service-types': v.array(DbaasServiceTypeSchema) })),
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
          content: { 'application/json': { schema: resolver(DbaasServiceTypeSchema) } },
        },
      },
      description: 'Get a DBaaS service type',
      summary: 'Get a DBaaS service type',
      operationId: 'get-dbaas-service-type',
    }),
    validator('param', v.object({ 'service-type-name': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
