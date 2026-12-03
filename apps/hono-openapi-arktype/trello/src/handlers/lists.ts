import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardSchema, TrelloIDSchema } from '../components'

export const listsHandler = new Hono()
  .get(
    '/lists/:id',
    describeRoute({
      tags: [],
      summary: 'Get a List',
      description: 'Get information about a List',
      operationId: 'get-lists-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id',
    describeRoute({
      tags: [],
      summary: 'Update a List',
      description: 'Update the properties of a List',
      operationId: 'put-lists-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'name?': 'string',
        'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'idBoard?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type("'top' | 'bottom'"),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    describeRoute({
      tags: [],
      summary: 'Create a new List',
      description: 'Create a new List on a Board',
      operationId: 'post-lists',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        name: 'string',
        idBoard: TrelloIDSchema,
        'idListSource?': TrelloIDSchema,
        'pos?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            type("'top' | 'bottom'"),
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
  .post(
    '/lists/:id/archiveAllCards',
    describeRoute({
      tags: [],
      summary: 'Archive all Cards in List',
      description: 'Archive all cards in a list',
      operationId: 'post-lists-id-archiveallcards',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:id/moveAllCards',
    describeRoute({
      tags: [],
      summary: 'Move all Cards in List',
      description: 'Move all Cards in a List',
      operationId: 'post-lists-id-moveallcards',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/closed',
    describeRoute({
      tags: [],
      summary: 'Archive or unarchive a list',
      description: 'Archive or unarchive a list',
      operationId: 'put-lists-id-closed',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'value?': TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/idBoard',
    describeRoute({
      tags: [],
      summary: 'Move List to Board',
      description: 'Move a List to a different Board',
      operationId: 'put-id-idboard',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Update a field on a List',
      description: 'Rename a list',
      operationId: 'put-lists-id-field',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, field: "'name' | 'pos' | 'subscribed'" })),
    validator(
      'query',
      type({
        'value?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The new name for the List'),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
              .describe('The new position for the List'),
            type("'top' | 'bottom'").describe('The new position for the List'),
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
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
    '/lists/:id/actions',
    describeRoute({
      tags: [],
      summary: 'Get Actions for a List',
      description: 'Get the Actions on a List',
      operationId: 'get-lists-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board a List is on',
      description: 'Get the board a list is on',
      operationId: 'get-lists-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get Cards in a List',
      description: 'List the cards in a list',
      operationId: 'get-lists-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(CardSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
