import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  ResponseEnvelopeSchema,
                  v.partial(v.object({ results: v.array(ItemListSchema) })),
                ]),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sha1: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string(), itemId: v.string() })),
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
                v.intersect([
                  ResponseEnvelopeSchema,
                  v.partial(v.object({ results: v.array(SpotListSchema) })),
                ]),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string(), itemId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
