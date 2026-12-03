import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Send-Message',
      tags: ['Messages'],
    }),
    validator('json', Schema.toStandardSchemaV1(SendMessageRequestBodySchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ MessageID: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(MarkMessageAsReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
