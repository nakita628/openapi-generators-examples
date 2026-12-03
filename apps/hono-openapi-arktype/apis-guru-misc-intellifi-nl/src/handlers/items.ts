import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CodeHexSchema,
  IdReadOnlySchema,
  ItemSchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  ItemUpdateSchema,
  LabelSchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/items',
    describeRoute({
      operationId: 'getItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(ResponseEnvelopeSchema).and(type({ 'results?': type(ItemSchema).array() })),
              ),
            },
          },
          description: 'A JSON object containing a list of items',
        },
      },
      summary: 'Get all items',
      tags: ['items'],
    }),
    validator(
      'query',
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'after_code?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'before_code?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'from_code?': 'string',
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
        'until_code?': 'string',
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'code_hex?': CodeHexSchema,
        'is_present?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': LabelSchema,
        'location?': IdReadOnlySchema,
        'metadata?': 'string',
        'move_count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
          ),
        'protocol?': ItemProtocolSchema,
        'sets?': IdReadOnlySchema,
        'technology?': TechnologySchema,
        'text?': 'string',
        'time_last_present?': 'string',
        'time_moved?': TimeMovedSchema,
        'type?': ItemTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/items',
    describeRoute({
      operationId: 'addItem',
      responses: { '200': OkPostResponse },
      summary: 'Create item',
      tags: ['items'],
    }),
    validator('json', ItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id',
    describeRoute({
      operationId: 'getItemById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemSchema) } },
          description: 'A JSON object containing the items',
        },
      },
      summary: 'Get item',
      tags: ['items'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/items/:id',
    describeRoute({
      operationId: 'updateItem',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing item',
      tags: ['items'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', ItemUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:id',
    describeRoute({
      operationId: 'deleteItem',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete item',
      tags: ['items'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
