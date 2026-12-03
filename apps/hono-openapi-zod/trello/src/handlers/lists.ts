import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({ fields: z.string().default('name,closed,idBoard,pos').exactOptional() }),
    ),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        closed: z.stringbool().exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
            z.enum(['top', 'bottom']),
          ])
          .exactOptional(),
        subscribed: z.stringbool().exactOptional(),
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
      z.object({
        name: z.string(),
        idBoard: TrelloIDSchema,
        idListSource: TrelloIDSchema.exactOptional(),
        pos: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            ),
            z.enum(['top', 'bottom']),
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema.exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema })),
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
    validator(
      'param',
      z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos', 'subscribed']) }),
    ),
    validator(
      'query',
      z.object({
        value: z
          .union([
            z.string().meta({ description: 'The new name for the List' }),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ description: 'The new position for the List' }),
            z.enum(['top', 'bottom']).meta({ description: 'The new position for the List' }),
            z.stringbool(),
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ filter: z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ fields: z.string().default('all').exactOptional() })),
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
          content: { 'application/json': { schema: resolver(z.array(CardSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
