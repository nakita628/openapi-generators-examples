import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        idCard: TrelloIDSchema,
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'idChecklistSource?': TrelloIDSchema,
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
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'cards?': "'all' | 'closed' | 'none' | 'open' | 'visible'",
        'checkItems?': "'all' | 'none'",
        'checkItem_fields?':
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
        'fields?': 'string',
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
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'name?': 'string',
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema, field: "'name' | 'pos'" })),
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
    validator('param', type({ id: TrelloIDSchema, field: "'name' | 'pos'" })),
    validator(
      'query',
      type({
        value: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type("'top' | 'bottom'"),
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .pipe(
                    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                  ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            TrelloIDSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'fields?': "'all' | 'name'" })),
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
    validator('param', type({ id: TrelloIDSchema })),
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
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        'filter?': "'all' | 'none'",
        'fields?':
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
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
    validator('param', type({ id: TrelloIDSchema })),
    validator(
      'query',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'top' | 'bottom'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'checked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'due?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'dueReminder?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).or('null'),
        ),
        'idMember?': TrelloIDSchema,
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
    validator('param', type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    validator(
      'query',
      type({
        'fields?':
          "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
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
    validator('param', type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
