import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { TrelloIDSchema } from '../components'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    describeRoute({
      tags: [],
      summary: 'Create a Checklist',
      description: '',
      operationId: 'post-checklists',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        idCard: TrelloIDSchema,
        name: z.string().min(1).max(16384).exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
        idChecklistSource: TrelloIDSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Checklist',
      description: '',
      operationId: 'get-checklists-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        cards: z.enum(['all', 'closed', 'none', 'open', 'visible']).default('none').exactOptional(),
        checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
        checkItem_fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
        fields: z.string().default('all').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Checklist',
      description: 'Update an existing checklist.',
      operationId: 'put-checlists-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Checklist',
      description: 'Delete a checklist',
      operationId: 'delete-checklists-id',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get field on a Checklist',
      description: '',
      operationId: 'get-checklists-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Update field on a Checklist',
      description: '',
      operationId: 'put-checklists-id-field',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) })),
    validator(
      'query',
      z.object({
        value: z.union([
          z.union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ]),
          TrelloIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board the Checklist is on',
      description: '',
      operationId: 'get-checklists-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({ fields: z.enum(['all', 'name']).default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get the Card a Checklist is on',
      description: '',
      operationId: 'get-checklists-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems',
    describeRoute({
      tags: [],
      summary: 'Get Checkitems on a Checklist',
      description: '',
      operationId: 'get-checklists-id-checkitems',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        filter: z.enum(['all', 'none']).default('all').exactOptional(),
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:id/checkItems',
    describeRoute({
      tags: [],
      summary: 'Create Checkitem on Checklist',
      description: '',
      operationId: 'post-checklists-id-checkitems',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string().min(1).max(16384),
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .default('bottom')
          .exactOptional(),
        checked: z.stringbool().default(false).exactOptional(),
        due: z.iso.date().exactOptional(),
        dueReminder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable(),
          )
          .exactOptional(),
        idMember: TrelloIDSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Get a Checkitem on a Checklist',
      description: '',
      operationId: 'get-checklists-id-checkitems-idcheckitem',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z
          .enum([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id/checkItems/:idCheckItem',
    describeRoute({
      tags: [],
      summary: 'Delete Checkitem from Checklist',
      description: 'Remove an item from a checklist',
      operationId: 'delete-checklists-id-checkitems-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
