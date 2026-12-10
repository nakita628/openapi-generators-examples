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
      tags: ['Source'],
      summary: 'List Sources',
      operationId: 'listSources',
      description: 'Returns an array of Source objects',
      responses: {
        '200': {
          description: 'Sources collection',
          content: { 'application/json': { schema: resolver(SourcesCollectionSchema) } },
        },
      },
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
      tags: ['Source'],
      summary: 'Show an existing Source',
      operationId: 'showSource',
      description: 'Returns a Source object',
      responses: {
        '200': {
          description: 'Source info',
          content: { 'application/json': { schema: resolver(SourceSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:id/refresh',
    describeRoute({
      tags: ['Source'],
      summary: ' Refresh an existing Source',
      operationId: 'refreshSource',
      description: 'Refresh a source object',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:id/incremental_refresh',
    describeRoute({
      tags: ['Source'],
      summary: 'Incremental Refresh an existing Source',
      operationId: 'incrementalRefreshSource',
      description: 'Incremental Refresh a source object',
      responses: {
        '204': { description: 'Updated, no content' },
        '400': { description: 'Bad request' },
        '404': { description: 'Not found' },
        '429': { description: 'Too many requests' },
      },
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:id/service_instances',
    describeRoute({
      tags: ['Source'],
      summary: 'List ServiceInstances for Source',
      operationId: 'listSourceServiceInstances',
      description: 'Returns an array of ServiceInstance objects',
      responses: {
        '200': {
          description: 'ServiceInstances collection',
          content: { 'application/json': { schema: resolver(ServiceInstancesCollectionSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
      tags: ['Source'],
      summary: 'List ServiceInventories for Source',
      operationId: 'listSourceServiceInventories',
      description: 'Returns an array of ServiceInventory objects',
      responses: {
        '200': {
          description: 'ServiceInventories collection',
          content: { 'application/json': { schema: resolver(ServiceInventoriesCollectionSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
      tags: ['Source'],
      summary: 'List ServiceOfferingNodes for Source',
      operationId: 'listSourceServiceOfferingNodes',
      description: 'Returns an array of ServiceOfferingNode objects',
      responses: {
        '200': {
          description: 'ServiceOfferingNodes collection',
          content: {
            'application/json': { schema: resolver(ServiceOfferingNodesCollectionSchema) },
          },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
      tags: ['Source'],
      summary: 'List ServiceOfferings for Source',
      operationId: 'listSourceServiceOfferings',
      description: 'Returns an array of ServiceOffering objects',
      responses: {
        '200': {
          description: 'ServiceOfferings collection',
          content: { 'application/json': { schema: resolver(ServiceOfferingsCollectionSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
      tags: ['Source'],
      summary: 'List ServicePlans for Source',
      operationId: 'listSourceServicePlans',
      description: 'Returns an array of ServicePlan objects',
      responses: {
        '200': {
          description: 'ServicePlans collection',
          content: { 'application/json': { schema: resolver(ServicePlansCollectionSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
      tags: ['Source'],
      summary: 'List Tasks for Source',
      operationId: 'listSourceTasks',
      description: 'Returns an array of Task objects',
      responses: {
        '200': {
          description: 'Tasks collection',
          content: { 'application/json': { schema: resolver(TasksCollectionSchema) } },
        },
        '404': {
          description: 'Not found',
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        },
      },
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
