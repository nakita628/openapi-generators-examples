import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListPortoutCommentsResponse,
  ListPortoutResponseResponse,
  PortoutCommentResponseResponse,
  PortoutResponseResponse,
} from '../components'

export const portoutsHandler = new Hono()
  .get(
    '/portouts',
    describeRoute({
      description: 'Returns the portout requests according to filters',
      operationId: 'listPortoutRequest',
      responses: {
        '200': ListPortoutResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Retrieve a list of portout requests',
      tags: ['Number Portout'],
    }),
    validator(
      'query',
      type({
        'filter[carrier_name]?': 'string',
        'filter[spid]?': 'string',
        'filter[status]?':
          "'pending' | 'authorized' | 'ported' | 'rejected' | 'rejected-pending' | 'canceled'",
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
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
    '/portouts/:id',
    describeRoute({
      description: 'Returns the portout request based on the ID provided',
      operationId: 'findPortoutRequest',
      responses: {
        '200': PortoutResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Retrieve a portout request',
      tags: ['Number Portout'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portouts/:id/comments',
    describeRoute({
      description: 'Returns a list of comments for a portout request.',
      operationId: 'findPortoutComments',
      responses: {
        '200': ListPortoutCommentsResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'List all comments for a portout request',
      tags: ['Number Portout'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portouts/:id/comments',
    describeRoute({
      description: 'Creates a comment on a portout request.',
      operationId: 'postPortRequestComment',
      responses: {
        '201': PortoutCommentResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Create a comment on a portout request',
      tags: ['Number Portout'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({ 'body?': type('string').describe('Comment to post on this portout request') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/portouts/:id/:status',
    describeRoute({
      description: 'Authorize or reject portout request',
      operationId: 'updatePortoutRequest',
      responses: {
        '200': PortoutResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': {
          description: 'Unprocessable entity. Check message field in response for details.',
        },
      },
      summary: 'Update Status',
      tags: ['Number Portout'],
    }),
    validator('param', type({ id: 'string.uuid', status: "'authorized' | 'rejected'" })),
    (c) => { throw new Error('Not implemented') },
  )
