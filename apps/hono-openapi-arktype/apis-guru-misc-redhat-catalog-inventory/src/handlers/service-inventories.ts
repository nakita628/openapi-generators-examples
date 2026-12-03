import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorNotFoundSchema,
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  TagSchema,
  TagsCollectionSchema,
} from '../components'

export const serviceInventoriesHandler = new Hono()
  .get(
    '/service_inventories',
    describeRoute({
      description: 'Returns an array of ServiceInventory objects',
      operationId: 'listServiceInventories',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInventoriesCollectionSchema) } },
          description: 'ServiceInventories collection',
        },
      },
      summary: 'List ServiceInventories',
      tags: ['ServiceInventory'],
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
    '/service_inventories/:id',
    describeRoute({
      description: 'Returns a ServiceInventory object',
      operationId: 'showServiceInventory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceInventorySchema) } },
          description: 'ServiceInventory info',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_inventories/:id/tag',
    describeRoute({
      description: 'Tags a ServiceInventory object',
      operationId: 'tagServiceInventory',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type(TagSchema).array()) } },
          description: 'ServiceInventory tagged successful',
        },
        '304': { description: 'Not modified' },
      },
      summary: 'Tag a ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator('json', type(TagSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_inventories/:id/tags',
    describeRoute({
      description: 'Returns an array of Tag objects',
      operationId: 'listServiceInventoryTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagsCollectionSchema) } },
          description: 'Tags collection',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
          description: 'Not found',
        },
      },
      summary: 'List Tags for ServiceInventory',
      tags: ['ServiceInventory'],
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
  .post(
    '/service_inventories/:id/untag',
    describeRoute({
      description: 'Untags a ServiceInventory object',
      operationId: 'untagServiceInventory',
      responses: { '204': { description: 'ServiceInventory untagged successfully' } },
      summary: 'Untag a ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator('json', type(TagSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
