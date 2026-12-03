import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorNotFoundSchema,
  ServiceInstanceSchema,
  ServiceInstancesCollectionSchema,
} from '../components'

export const serviceInstancesHandler = new Hono()
  .get(
    '/service_instances',
    describeRoute({
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listServiceInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInstancesCollectionSchema) } },
          description: 'ServiceInstances collection',
        },
      },
      summary: 'List ServiceInstances',
      tags: ['ServiceInstance'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_instances/:id',
    describeRoute({
      description: 'Returns a ServiceInstance object',
      operationId: 'showServiceInstance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInstanceSchema) } },
          description: 'ServiceInstance info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceInstance',
      tags: ['ServiceInstance'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
