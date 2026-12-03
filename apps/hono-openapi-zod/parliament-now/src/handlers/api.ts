import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AnnunciatorMessageTypeSchema, MessageViewModelSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Message/message/:annunciator/current',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MessageViewModelSchema) },
            'text/json': { schema: resolver(MessageViewModelSchema) },
            'text/plain': { schema: resolver(MessageViewModelSchema) },
          },
          description: 'Success',
        },
        '404': { description: 'Not Found' },
      },
      summary: 'Return the current message by annunciator type',
      tags: ['Message'],
    }),
    validator('param', z.object({ annunciator: AnnunciatorMessageTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Message/message/:annunciator/:date',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(MessageViewModelSchema) },
            'text/json': { schema: resolver(MessageViewModelSchema) },
            'text/plain': { schema: resolver(MessageViewModelSchema) },
          },
          description: 'Latest message for given annunciator was issued before specified date',
        },
        '400': { description: "Date provided wasn't in a valid format" },
        '404': { description: 'No message for given annunciator was issued before specified date' },
      },
      summary: 'Return the most recent message by annunciator after date time specified',
      tags: ['Message'],
    }),
    validator(
      'param',
      z.object({
        annunciator: AnnunciatorMessageTypeSchema,
        date: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
