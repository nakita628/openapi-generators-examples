import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MarkMessageAsReadRequestBodySchema,
  MessageResponseSchema,
  SendMessageRequestBodySchema,
} from '../components'

export const messagesHandler = new Hono()
  .post(
    '/messages',
    describeRoute({
      deprecated: false,
      operationId: 'SendMessage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessageResponseSchema) } },
          description: '',
        },
      },
      summary: 'Send-Message',
      tags: ['Messages'],
    }),
    validator('json', SendMessageRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/messages/:MessageID',
    describeRoute({
      deprecated: false,
      operationId: 'MarkMessageAsRead',
      responses: { '200': { description: '' } },
      summary: 'Mark-Message-As-Read',
      tags: ['Messages'],
    }),
    validator('param', z.object({ MessageID: z.string() })),
    validator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
