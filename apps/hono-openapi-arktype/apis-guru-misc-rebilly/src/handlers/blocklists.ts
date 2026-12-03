import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BlocklistSchema,
  ErrorSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const blocklistsHandler = new Hono()
  .get(
    '/blocklists',
    describeRoute({
      description: 'Retrieve a list of blocklists.\n',
      operationId: 'GetBlocklistCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(BlocklistSchema).array()) } },
          description: 'A list of Blocklists was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of blocklists',
      tags: ['Blocklists'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': 'string',
        'q?': 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blocklists',
    describeRoute({
      description: 'Create a blocklist.\n',
      operationId: 'PostBlocklist',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BlocklistSchema) } },
          description: 'Blocklist was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a blocklist',
      tags: ['Blocklists'],
    }),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', BlocklistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blocklists/:id',
    describeRoute({
      description: 'Retrieve a blocklist with specified identifier string.\n',
      operationId: 'GetBlocklist',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BlocklistSchema) } },
          description: 'Blocklist was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a blocklist',
      tags: ['Blocklists'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/blocklists/:id',
    describeRoute({
      description: 'Create a blocklist with predefined identifier string.\n',
      operationId: 'PutBlocklist',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BlocklistSchema) } },
          description: 'Blocklist was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '409': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Blocklist exist and cannot be updated.',
        },
        '422': ValidationErrorResponse,
      },
      summary: 'Create a blocklist with predefined ID',
      tags: ['Blocklists'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', BlocklistSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blocklists/:id',
    describeRoute({
      description: 'Delete a blocklist with predefined identifier string.\n',
      operationId: 'DeleteBlocklist',
      responses: {
        '204': {
          description: 'Blocklist was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a blocklist',
      tags: ['Blocklists'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
