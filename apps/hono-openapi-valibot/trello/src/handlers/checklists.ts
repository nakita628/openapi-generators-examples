import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        idCard: TrelloIDSchema,
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        pos: v.optional(
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
          ]),
        ),
        idChecklistSource: v.optional(TrelloIDSchema),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        cards: v.optional(v.picklist(['all', 'closed', 'none', 'open', 'visible']), 'none'),
        checkItems: v.optional(v.picklist(['all', 'none']), 'all'),
        checkItem_fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
        fields: v.optional(v.string(), 'all'),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          pos: v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
          ]),
        }),
      ),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos']) })),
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
    validator('param', v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos']) })),
    validator(
      'query',
      v.object({
        value: v.union([
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(v.picklist(['all', 'name']), 'all') })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.picklist(['all', 'none']), 'all'),
        fields: v.optional(
          v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        ),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
        pos: v.optional(
          v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
          ]),
          'bottom',
        ),
        checked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        due: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueReminder: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
        ),
        idMember: v.optional(TrelloIDSchema),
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
    validator('param', v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.picklist([
            'all',
            'name',
            'nameData',
            'pos',
            'state',
            'type',
            'due',
            'dueReminder',
            'idMember',
          ]),
        }),
      ),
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
    validator('param', v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
