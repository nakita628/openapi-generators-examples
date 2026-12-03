import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  MessageResponseSchema,
  MessageDecodedResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const messagesHandler = new Hono()
  .get(
    '/messages/:messageId',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Message by ID',
      operationId: 'messagesGet',
      responses: {
        '200': {
          description: 'Message',
          content: { 'application/json': { schema: resolver(MessageResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:messageId/decoded',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Decoded message',
      operationId: 'messagesGetDecoded',
      responses: {
        '200': {
          description: 'Decoded message',
          content: { 'application/json': { schema: resolver(MessageDecodedResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
