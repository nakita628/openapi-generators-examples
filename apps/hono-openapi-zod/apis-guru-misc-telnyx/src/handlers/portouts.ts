import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[carrier_name]': z.string().exactOptional(),
        'filter[spid]': z.string().exactOptional(),
        'filter[status]': z
          .enum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'])
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        body: z
          .string()
          .meta({ description: 'Comment to post on this portout request' })
          .exactOptional(),
      }),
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
    validator('param', z.object({ id: z.uuid(), status: z.enum(['authorized', 'rejected']) })),
    (c) => { throw new Error('Not implemented') },
  )
