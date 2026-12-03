import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectionTokenSchema,
  ConnectionTokenRequestSchema,
  PaginatedConnectionTokenListSchema,
  PaginatedRACDeviceListSchema,
  PatchedConnectionTokenRequestSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const racHandler = new Hono()
  .get(
    '/rac/connection_tokens/',
    describeRoute({
      operationId: 'rac_connection_tokens_list',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedConnectionTokenListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'device?': 'string.uuid',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'session__user?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_retrieve',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionTokenSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ connection_token_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_update',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionTokenSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ connection_token_uuid: 'string.uuid' })),
    validator('json', ConnectionTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_destroy',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ connection_token_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rac/connection_tokens/:connection_token_uuid/',
    describeRoute({
      operationId: 'rac_connection_tokens_partial_update',
      description: 'ConnectionToken Viewset',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectionTokenSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ connection_token_uuid: 'string.uuid' })),
    validator('json', PatchedConnectionTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/connection_tokens/:connection_token_uuid/used_by/',
    describeRoute({
      operationId: 'rac_connection_tokens_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ connection_token_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rac/devices/',
    describeRoute({
      operationId: 'rac_devices_list',
      description: 'List devices accessible through a RAC provider',
      tags: ['rac'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedRACDeviceListSchema) } },
          description: '',
        },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        provider: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
