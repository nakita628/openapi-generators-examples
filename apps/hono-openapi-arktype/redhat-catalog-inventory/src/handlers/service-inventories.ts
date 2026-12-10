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
      tags: ['ServiceInventory'],
      summary: 'List ServiceInventories',
      operationId: 'listServiceInventories',
      description: 'Returns an array of ServiceInventory objects',
      responses: {
        '200': {
          description: 'ServiceInventories collection',
          content: { 'application/json': { schema: resolver(ServiceInventoriesCollectionSchema) } },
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
    '/service_inventories/:id',
    describeRoute({
      tags: ['ServiceInventory'],
      summary: 'Show an existing ServiceInventory',
      operationId: 'showServiceInventory',
      description: 'Returns a ServiceInventory object',
      responses: {
        '200': {
          description: 'ServiceInventory info',
          content: { 'application/json': { schema: resolver(ServiceInventorySchema) } },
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
  .post(
    '/service_inventories/:id/tag',
    describeRoute({
      tags: ['ServiceInventory'],
      summary: 'Tag a ServiceInventory',
      operationId: 'tagServiceInventory',
      description: 'Tags a ServiceInventory object',
      responses: {
        '201': {
          description: 'ServiceInventory tagged successful',
          content: { 'application/json': { schema: resolver(type(TagSchema).array()) } },
        },
        '304': { description: 'Not modified' },
      },
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator('json', type(TagSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_inventories/:id/tags',
    describeRoute({
      tags: ['ServiceInventory'],
      summary: 'List Tags for ServiceInventory',
      operationId: 'listServiceInventoryTags',
      description: 'Returns an array of Tag objects',
      responses: {
        '200': {
          description: 'Tags collection',
          content: { 'application/json': { schema: resolver(TagsCollectionSchema) } },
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
  .post(
    '/service_inventories/:id/untag',
    describeRoute({
      tags: ['ServiceInventory'],
      summary: 'Untag a ServiceInventory',
      operationId: 'untagServiceInventory',
      description: 'Untags a ServiceInventory object',
      responses: { '204': { description: 'ServiceInventory untagged successfully' } },
    }),
    validator('param', type({ id: type('string').and(/^\d+$/) })),
    validator('json', type(TagSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
