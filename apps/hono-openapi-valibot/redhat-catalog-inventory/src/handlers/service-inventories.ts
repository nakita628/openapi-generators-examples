import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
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
          content: { 'application/json': { schema: resolver(v.array(TagSchema)) } },
        },
        '304': { description: 'Not modified' },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator('json', v.array(TagSchema)),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) })),
    validator('json', v.array(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
