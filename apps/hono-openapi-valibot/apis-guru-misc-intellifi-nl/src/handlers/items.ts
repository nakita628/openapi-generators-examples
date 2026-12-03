import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  ResponseEnvelopeSchema,
                  v.partial(v.object({ results: v.array(ItemSchema) })),
                ]),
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
        after_code: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        before_code: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        from_code: v.optional(v.string()),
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
        until_code: v.optional(v.string()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        code_hex: v.optional(CodeHexSchema),
        is_present: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        label: v.optional(LabelSchema),
        location: v.optional(IdReadOnlySchema),
        metadata: v.optional(v.string()),
        move_count: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
            ),
            v.metadata({ examples: [4523], readOnly: true }),
          ),
        ),
        protocol: v.optional(ItemProtocolSchema),
        sets: v.optional(IdReadOnlySchema),
        technology: v.optional(TechnologySchema),
        text: v.optional(v.string()),
        time_last_present: v.optional(v.string()),
        time_moved: v.optional(TimeMovedSchema),
        type: v.optional(ItemTypeSchema),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
