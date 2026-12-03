import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CardSchema, TrelloIDSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ fields: Type.Optional(Type.String({ default: 'name,closed,idBoard,pos' })) }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          closed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          idBoard: Type.Optional(TrelloIDSchema),
          pos: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            ]),
          ),
          subscribed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          idBoard: TrelloIDSchema,
          idListSource: Type.Optional(TrelloIDSchema),
          pos: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            ]),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ value: Type.Optional(TrelloIDSchema) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ value: TrelloIDSchema }))),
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
      toStandardSchemaV1(
        Type.Object({
          id: TrelloIDSchema,
          field: Type.Union([
            Type.Literal('name'),
            Type.Literal('pos'),
            Type.Literal('subscribed'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(
            Type.Union([
              Type.String({ description: 'The new name for the List' }),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Union([Type.Literal('top'), Type.Literal('bottom')], {
                description: 'The new position for the List',
              }),
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ]),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CardSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
