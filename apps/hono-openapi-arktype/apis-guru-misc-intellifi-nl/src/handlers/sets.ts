import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(ResponseEnvelopeSchema).and(
                  type({ 'results?': type(ItemListSchema).array() }),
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': 'string',
        'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'label?': LabelSchema,
        'metadata?': 'string',
        'text?': 'string',
        'total?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sha1?': 'string',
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string', itemId: 'string' })),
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
                type(ResponseEnvelopeSchema).and(
                  type({ 'results?': type(SpotListSchema).array() }),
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': 'string',
        'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'label?': LabelSchema,
        'metadata?': 'string',
        'text?': 'string',
        'total?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string', itemId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
