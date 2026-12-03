import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorNotFoundSchema,
  ServiceOfferingNodeSchema,
  ServiceOfferingNodesCollectionSchema,
} from '../components'

export const serviceOfferingNodesHandler = new Hono()
  .get(
    '/service_offering_nodes',
    describeRoute({
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listServiceOfferingNodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceOfferingNodesCollectionSchema) },
          },
          description: 'ServiceOfferingNodes collection',
        },
      },
      summary: 'List ServiceOfferingNodes',
      tags: ['ServiceOfferingNode'],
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
    '/service_offering_nodes/:id',
    describeRoute({
      description: 'Returns a ServiceOfferingNode object',
      operationId: 'showServiceOfferingNode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceOfferingNodeSchema) } },
          description: 'ServiceOfferingNode info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceOfferingNode',
      tags: ['ServiceOfferingNode'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
