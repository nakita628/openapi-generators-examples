import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ fields: v.optional(v.string(), 'name,closed,idBoard,pos') })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          closed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          idBoard: TrelloIDSchema,
          pos: v.union([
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
            v.picklist(['top', 'bottom']),
          ]),
          subscribed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.object({
        name: v.string(),
        idBoard: TrelloIDSchema,
        idListSource: v.optional(TrelloIDSchema),
        pos: v.optional(
          v.union([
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
            v.picklist(['top', 'bottom']),
          ]),
        ),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.partial(v.object({ value: TrelloIDSchema }))),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ value: TrelloIDSchema })),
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
      v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos', 'subscribed']) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          value: v.union([
            v.pipe(v.string(), v.description('The new name for the List')),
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
              v.description('The new position for the List'),
            ),
            v.pipe(v.picklist(['top', 'bottom']), v.description('The new position for the List')),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ]),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ filter: v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ fields: v.optional(v.string(), 'all') })),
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
          content: { 'application/json': { schema: resolver(v.array(CardSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
