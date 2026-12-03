import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BoardSchema,
  BoardCreateSchema,
  BoardPrivacyFilterSchema,
  BoardSectionSchema,
  BoardSectionCreateSchema,
  BoardSectionUpdateWithRequiredBodySchema,
  BoardWithUpdatePrivacySchema,
  BoardWithUpdatePrivacyUpdateSchema,
  CreativeTypeSchema,
  PinReadSchema,
  PinterestLibErrorSchema,
} from '../components'

export const boardsHandler = new Hono()
  .get(
    '/boards',
    describeRoute({
      operationId: 'boards/list',
      summary: 'List boards',
      description:
        'Get a list of the boards owned by the "operation user_account" + group boards where this account is a collaborator\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\nOptional: Specify a privacy type (public, protected, or secret) to indicate which boards to return.\n* If no privacy is specified, all boards that can be returned (based on the scopes of the token and ad_account role if applicable) will be returned.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'bookmark?': 'string | null', items: type(BoardSchema).array() }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read'] }, { client_credentials: ['boards:read'] }],
      tags: ['boards'],
    }),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'privacy?': BoardPrivacyFilterSchema,
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards',
    describeRoute({
      operationId: 'boards/create',
      summary: 'Create board',
      description:
        'Create a board owned by the "operation user_account".\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write'] },
        { client_credentials: ['boards:read', 'boards:write'] },
      ],
      tags: ['boards'],
    }),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    validator('json', BoardCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id',
    describeRoute({
      operationId: 'boards/get',
      summary: 'Get board',
      description:
        'Get a board owned by the operation user_account - or a group board that has been shared with this account.\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read'] }, { client_credentials: ['boards:read'] }],
      tags: ['boards'],
    }),
    validator('param', type({ board_id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id',
    describeRoute({
      operationId: 'boards/delete',
      summary: 'Delete board',
      description:
        'Delete a board owned by the "operation user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
      tags: ['boards'],
    }),
    validator('param', type({ board_id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id',
    describeRoute({
      operationId: 'boards/update',
      summary: 'Update board',
      description:
        'Update a board owned by the "operating user_account".\n* Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n* By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardWithUpdatePrivacySchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [
        { pinterest_oauth2: ['boards:read', 'boards:write'] },
        { client_credentials: ['boards:read', 'boards:write'] },
      ],
      tags: ['boards'],
    }),
    validator('param', type({ board_id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    validator('json', BoardWithUpdatePrivacyUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/pins',
    describeRoute({
      operationId: 'boards/list_pins',
      summary: 'List Pins on board',
      description:
        'Get a list of the Pins on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\n- Optional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
      tags: ['boards'],
    }),
    validator('param', type({ board_id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'creative_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CreativeTypeSchema).array(),
        ),
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'pin_metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/sections',
    describeRoute({
      operationId: 'board_sections/list',
      summary: 'List board sections',
      description:
        'Get a list of all board sections from a board owned by the "operation user_account" - or a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'bookmark?': 'string | null', items: type(BoardSectionSchema).array() }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read'] }, { client_credentials: ['boards:read'] }],
      tags: ['boards'],
    }),
    validator('param', type({ board_id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:board_id/sections',
    describeRoute({
      operationId: 'board_sections/create',
      summary: 'Create board section',
      description:
        'Create a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardSectionSchema) } },
        },
        '201': {
          description: 'Resource create operation completed successfully.',
          content: { 'application/json': { schema: resolver(BoardSectionSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
      tags: ['boards'],
    }),
    validator('param', type({ board_id: type('string').and(/^\d+$/) })),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    validator('json', BoardSectionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:board_id/sections/:section_id',
    describeRoute({
      operationId: 'board_sections/delete',
      summary: 'Delete board section',
      description:
        'Delete a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardSectionSchema) } },
        },
        '204': { description: 'Resource deleted successfully.' },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
      tags: ['boards'],
    }),
    validator(
      'param',
      type({ board_id: type('string').and(/^\d+$/), section_id: type('string').and(/^\d+$/) }),
    ),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/boards/:board_id/sections/:section_id',
    describeRoute({
      operationId: 'board_sections/update',
      summary: 'Update board section',
      description:
        'Update a board section on a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardSectionSchema) } },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [{ pinterest_oauth2: ['boards:read', 'boards:write'] }],
      tags: ['boards'],
    }),
    validator(
      'param',
      type({ board_id: type('string').and(/^\d+$/), section_id: type('string').and(/^\d+$/) }),
    ),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      }),
    ),
    validator('json', BoardSectionUpdateWithRequiredBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:board_id/sections/:section_id/pins',
    describeRoute({
      operationId: 'board_sections/list_pins',
      summary: 'List Pins on board section',
      description:
        'Get a list of the Pins on a board section of a board owned by the "operation user_account" - or on a group board that has been shared with this account.\nOptional: Business Access: Specify an ad_account_id to use the owner of that ad_account as the "operation user_account".\n- By default, the "operation user_account" is the token user_account.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'bookmark?': 'string | null', items: type(PinReadSchema).array() }),
              ),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
        default: {
          description: 'An unexpected error response.',
          content: { 'application/json': { schema: resolver(PinterestLibErrorSchema) } },
        },
      },
      security: [
        { pinterest_oauth2: ['boards:read', 'pins:read'] },
        { client_credentials: ['boards:read', 'pins:read'] },
      ],
      tags: ['boards'],
    }),
    validator(
      'param',
      type({ board_id: type('string').and(/^\d+$/), section_id: type('string').and(/^\d+$/) }),
    ),
    validator(
      'query',
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'bookmark?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
