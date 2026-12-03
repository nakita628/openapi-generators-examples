import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EndpointGetMessagesIDSchema,
  EndpointGetMessagesIDMetadataSchema,
  EndpointGetMessagesIDMetadataCollectionsSchema,
  EndpointPostMessagesIDMetadataSchema,
  EndpointPostMessagesMetadataFiltersSchema,
} from '../components'

export const messagesHandler = new Hono()
  .post(
    '/messages/metadata/filters',
    describeRoute({
      description:
        'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPostMessagesMetadataFiltersSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['messages'],
    }),
    validator(
      'form',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'metadata_0_key?': 'string',
        'metadata_0_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_1_key?': 'string',
        'metadata_1_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_2_key?': 'string',
        'metadata_2_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID',
    describeRoute({
      description:
        "Fetch an array of messages. You can only retrieve messages authored by you or by users who exist within the current access token's bubble.",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetMessagesIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      type({
        ID: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID/metadata',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointGetMessagesIDMetadataSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:ID/metadata',
    describeRoute({
      description:
        "Attach one-to-many key/value pairs of metadata to a message, so long as the user who authored the message exists within the current access token's bubble. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by you or the other user in the message's conversation, using an access token which grants you access to the user who authored the message, if it wasn't you; Bubbled metadata by you or the other user in the message's conversation, using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message, if it wasn't you; Private metadata by you, so long as you are using an access token existing within the current bubble.",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EndpointPostMessagesIDMetadataSchema) },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    validator(
      'form',
      type({
        'metadata_0_key?': 'string',
        'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_0_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_1_key?': 'string',
        'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_1_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata_2_key?': 'string',
        'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
        'metadata_2_values[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:ID/metadata/collections',
    describeRoute({
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(EndpointGetMessagesIDMetadataCollectionsSchema),
            },
          },
          description: 'Valid Response',
        },
      },
      security: [
        { explicit_flow: ['conversations_read'] },
        { implicit_flow: ['conversations_read'] },
      ],
      tags: ['messages'],
    }),
    validator(
      'param',
      type({
        ID: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
