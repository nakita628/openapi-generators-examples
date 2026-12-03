import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

export const messagesHandler = new Hono().post(
  '/messages',
  describeRoute({
    summary: 'Search Messages',
    description: 'Search for multiple messages',
    tags: ['Message'],
    responses: {
      '200': {
        description: 'Messages found',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageResponseSchema))),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(MessagesSearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
