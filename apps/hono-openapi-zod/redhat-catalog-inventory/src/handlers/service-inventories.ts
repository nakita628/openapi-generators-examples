import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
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
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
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
          content: { 'application/json': { schema: resolver(z.array(TagSchema)) } },
        },
        '304': { description: 'Not modified' },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    validator('json', z.array(TagSchema)),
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
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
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
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    validator('json', z.array(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
