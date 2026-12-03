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
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_inventories/:id/tag',
    describeRoute({
      description: 'Tags a ServiceInventory object',
      operationId: 'tagServiceInventory',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(z.array(TagSchema)) } },
          description: 'ServiceInventory tagged successful',
        },
        '304': { description: 'Not modified' },
      },
      summary: 'Tag a ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    validator('json', z.array(TagSchema)),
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
      description: 'Untags a ServiceInventory object',
      operationId: 'untagServiceInventory',
      responses: { '204': { description: 'ServiceInventory untagged successfully' } },
      summary: 'Untag a ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator('param', z.object({ id: z.string().regex(/^\d+$/) })),
    validator('json', z.array(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
