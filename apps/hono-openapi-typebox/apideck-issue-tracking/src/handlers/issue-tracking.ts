import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CollectionTicketCommentSchema,
  CollectionsSortSchema,
  CommentsSortSchema,
  IssuesFilterSchema,
  TicketSchema,
  TicketsSortSchema,
  BadRequestResponseResponse,
  CreateCommentResponseResponse,
  CreateTicketResponseResponse,
  DeleteCommentResponseResponse,
  DeleteTicketResponseResponse,
  GetCollectionResponseResponse,
  GetCollectionTagsResponseResponse,
  GetCollectionUserResponseResponse,
  GetCollectionUsersResponseResponse,
  GetCollectionsResponseResponse,
  GetCommentResponseResponse,
  GetCommentsResponseResponse,
  GetTicketResponseResponse,
  GetTicketsResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateCommentResponseResponse,
  UpdateTicketResponseResponse,
} from '../components'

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

export const issueTrackingHandler = new Hono()
  .get(
    '/issue-tracking/collections',
    describeRoute({
      description: 'List Collections',
      operationId: 'collectionsAll',
      responses: {
        '200': GetCollectionsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Collections',
      tags: ['Collections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(CollectionsSortSchema),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id',
    describeRoute({
      description: 'Get Collection',
      operationId: 'collectionsOne',
      responses: {
        '200': GetCollectionResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Collection',
      tags: ['Collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collection_id: Type.String({ examples: ['apideck-io'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tags',
    describeRoute({
      description: 'List Tags',
      operationId: 'collectionTagsAll',
      responses: {
        '200': GetCollectionTagsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Tags',
      tags: ['Tags'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collection_id: Type.String({ examples: ['apideck-io'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets',
    describeRoute({
      description: 'List Tickets',
      operationId: 'collectionTicketsAll',
      responses: {
        '200': GetTicketsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Tickets',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collection_id: Type.String({ examples: ['apideck-io'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(TicketsSortSchema),
          filter: Type.Optional(IssuesFilterSchema),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-tracking/collections/:collection_id/tickets',
    describeRoute({
      description: 'Create Ticket',
      operationId: 'collectionTicketsAdd',
      responses: {
        '201': CreateTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collection_id: Type.String({ examples: ['apideck-io'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TicketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    describeRoute({
      description: 'Get Ticket',
      operationId: 'collectionTicketsOne',
      responses: {
        '200': GetTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ticket_id: Type.String(),
          collection_id: Type.String({ examples: ['apideck-io'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    describeRoute({
      description: 'Delete Ticket',
      operationId: 'collectionTicketsDelete',
      responses: {
        '200': DeleteTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ticket_id: Type.String(),
          collection_id: Type.String({ examples: ['apideck-io'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id',
    describeRoute({
      description: 'Update Ticket',
      operationId: 'collectionTicketsUpdate',
      responses: {
        '200': UpdateTicketResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update Ticket',
      tags: ['Tickets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ticket_id: Type.String(),
          collection_id: Type.String({ examples: ['apideck-io'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TicketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments',
    describeRoute({
      description: 'List Comments',
      operationId: 'collectionTicketCommentsAll',
      responses: {
        '200': GetCommentsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Comments',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Type.String({ examples: ['apideck-io'] }),
          ticket_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(CommentsSortSchema),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments',
    describeRoute({
      description: 'Create Comment',
      operationId: 'collectionTicketCommentsAdd',
      responses: {
        '201': CreateCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Type.String({ examples: ['apideck-io'] }),
          ticket_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CollectionTicketCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    describeRoute({
      description: 'Get Comment',
      operationId: 'collectionTicketCommentsOne',
      responses: {
        '200': GetCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          collection_id: Type.String({ examples: ['apideck-io'] }),
          ticket_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    describeRoute({
      description: 'Delete Comment',
      operationId: 'collectionTicketCommentsDelete',
      responses: {
        '200': DeleteCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          collection_id: Type.String({ examples: ['apideck-io'] }),
          ticket_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/issue-tracking/collections/:collection_id/tickets/:ticket_id/comments/:id',
    describeRoute({
      description: 'Update Comment',
      operationId: 'collectionTicketCommentsUpdate',
      responses: {
        '200': UpdateCommentResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update Comment',
      tags: ['Comments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          collection_id: Type.String({ examples: ['apideck-io'] }),
          ticket_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CollectionTicketCommentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/users',
    describeRoute({
      description: 'List Users',
      operationId: 'collectionUsersAll',
      responses: {
        '200': GetCollectionUsersResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Users',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ collection_id: Type.String({ examples: ['apideck-io'] }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-tracking/collections/:collection_id/users/:id',
    describeRoute({
      description: 'Get user',
      operationId: 'collectionUsersOne',
      responses: {
        '200': GetCollectionUserResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get user',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Type.String({ examples: ['apideck-io'] }),
          id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          raw: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fields: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-apideck-consumer-id': Type.String(),
          'x-apideck-app-id': Type.String(),
          'x-apideck-service-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
