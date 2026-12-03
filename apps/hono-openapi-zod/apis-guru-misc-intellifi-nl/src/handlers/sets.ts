import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  ItemListSchema,
  LabelSchema,
  ListOfItemIdsSchema,
  ResponseEnvelopeSchema,
  SpotListSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkDeleteListResponse,
  _200OkPutResponse,
  OkPostResponse,
  OkPostListResponse,
} from '../components'

export const setsHandler = new Hono()
  .get(
    '/sets/itemlists',
    describeRoute({
      operationId: 'getItemLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(ItemListSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of item lists',
        },
      },
      summary: 'Get all item lists',
      tags: ['sets'],
    }),
    validator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: z.string().exactOptional(),
        text: z.string().exactOptional(),
        total: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sha1: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/itemlists',
    describeRoute({
      operationId: 'addItemList',
      responses: { '201': OkPostResponse },
      summary: 'Create item list',
      tags: ['sets'],
    }),
    validator('json', ItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/itemlists/:id',
    describeRoute({
      operationId: 'getItemListById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'A JSON object containing the item list',
        },
      },
      summary: 'Get item list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sets/itemlists/:id',
    describeRoute({
      operationId: 'updateItemList',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing item list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', ItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/itemlists/:id',
    describeRoute({
      operationId: 'deleteItemSet',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete item list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/itemlists/:id/ids',
    describeRoute({
      operationId: 'getItemListIdsById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListOfItemIdsSchema) } },
          description: 'An array object containing the item ids for this list',
        },
      },
      summary: 'Get item ids for this list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/itemlists/:id/ids',
    describeRoute({
      operationId: 'addItemIdsList',
      responses: { '200': OkPostListResponse },
      summary: 'Add items to an existing list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', ListOfItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/itemlists/:id/ids/:itemId',
    describeRoute({
      operationId: 'deleteItemIdFromItemList',
      responses: { '200': _200OkDeleteListResponse },
      summary: 'Delete item from list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/spotlists',
    describeRoute({
      operationId: 'getSpotLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(SpotListSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of spot lists',
        },
      },
      summary: 'Get all spot lists',
      tags: ['sets'],
    }),
    validator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: z.string().exactOptional(),
        text: z.string().exactOptional(),
        total: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/spotlists',
    describeRoute({
      operationId: 'addSpotList',
      responses: { '201': OkPostResponse },
      summary: 'Create spot list',
      tags: ['sets'],
    }),
    validator('json', ItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/spotlists/:id',
    describeRoute({
      operationId: 'getSpotListById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpotListSchema) } },
          description: 'A JSON object containing the spot list',
        },
      },
      summary: 'Info for a specific spot list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sets/spotlists/:id',
    describeRoute({
      operationId: 'updateSpotList',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing spot list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', SpotListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/spotlists/:id',
    describeRoute({
      operationId: 'deleteSpotList',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete spot list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/spotlists/:id/ids',
    describeRoute({
      operationId: 'getSpotListIdsById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListOfItemIdsSchema) } },
          description: 'An array object containing the item ids for this list',
        },
      },
      summary: 'Get spot ids for this list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sets/spotlists/:id/ids',
    describeRoute({
      operationId: 'addItemIdsSpotList',
      responses: { '200': OkPostListResponse },
      summary: 'Add spots to an existing list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', ListOfItemIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sets/spotlists/:id/ids/:itemId',
    describeRoute({
      operationId: 'deleteItemIdFromSpotList',
      responses: { '200': _200OkDeleteListResponse },
      summary: 'Delete spot from list',
      tags: ['sets'],
    }),
    validator('param', z.object({ id: z.string(), itemId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
