import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorNotFoundSchema,
  ServiceInstancesCollectionSchema,
  ServiceInventoriesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  SourceSchema,
  SourcesCollectionSchema,
  TasksCollectionSchema,
} from '../components'

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    describeRoute({
      description: 'Returns an array of Source objects',
      operationId: 'listSources',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourcesCollectionSchema) } },
          description: 'Sources collection',
        },
      },
      summary: 'List Sources',
      tags: ['Source'],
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
    '/sources/:id',
    describeRoute({
      description: 'Returns a Source object',
      operationId: 'showSource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceSchema) } },
          description: 'Source info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:id/incremental_refresh',
    describeRoute({
      description: 'Incremental Refresh a source object',
      operationId: 'incrementalRefreshSource',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
      summary: 'Incremental Refresh an existing Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:id/refresh',
    describeRoute({
      description: 'Refresh a source object',
      operationId: 'refreshSource',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
      summary: ' Refresh an existing Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:id/service_instances',
    describeRoute({
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listSourceServiceInstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInstancesCollectionSchema) } },
          description: 'ServiceInstances collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServiceInstances for Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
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
    '/sources/:id/service_inventories',
    describeRoute({
      description: 'Returns an array of ServiceInventory objects',
      operationId: 'listSourceServiceInventories',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInventoriesCollectionSchema) } },
          description: 'ServiceInventories collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServiceInventories for Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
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
    '/sources/:id/service_offering_nodes',
    describeRoute({
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listSourceServiceOfferingNodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ServiceOfferingNodesCollectionSchema) },
          },
          description: 'ServiceOfferingNodes collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServiceOfferingNodes for Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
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
    '/sources/:id/service_offerings',
    describeRoute({
      description: 'Returns an array of ServiceOffering objects',
      operationId: 'listSourceServiceOfferings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceOfferingsCollectionSchema) } },
          description: 'ServiceOfferings collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServiceOfferings for Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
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
    '/sources/:id/service_plans',
    describeRoute({
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listSourceServicePlans',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServicePlansCollectionSchema) } },
          description: 'ServicePlans collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List ServicePlans for Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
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
    '/sources/:id/tasks',
    describeRoute({
      description: 'Returns an array of Task objects',
      operationId: 'listSourceTasks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TasksCollectionSchema) } },
          description: 'Tasks collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List Tasks for Source',
      tags: ['Source'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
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
