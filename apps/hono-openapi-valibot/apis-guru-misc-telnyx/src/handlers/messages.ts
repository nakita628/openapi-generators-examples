import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
  GenericErrorResponseResponse,
  MessageResponseResponse,
} from '../components'

export const messagesHandler = new Hono()
  .post(
    '/messages',
    describeRoute({
      description:
        'Send a message with a Phone Number, Alphanumeric Sender ID, Short Code or Number Pool.\n\nThis endpoint allows you to send a message with any messaging resource.\nCurrent messaging resources include: long-code, short-code, number-pool, and\nalphanumeric-sender-id.\n',
      operationId: 'createMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a message',
      tags: ['Messages'],
    }),
    validator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/long_code',
    describeRoute({
      operationId: 'createLongCodeMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a long code message',
      tags: ['Messages'],
    }),
    validator('json', CreateLongCodeMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/number_pool',
    describeRoute({
      operationId: 'createNumberPoolMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a message using number pool',
      tags: ['Messages'],
    }),
    validator('json', CreateNumberPoolMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/short_code',
    describeRoute({
      operationId: 'createShortCodeMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Send a short code message',
      tags: ['Messages'],
    }),
    validator('json', CreateShortCodeMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:id',
    describeRoute({
      description:
        'Note: This API endpoint can only retrieve messages that are no older than 10 days since their creation. If you require messages older than this, please generate an [MDR report.](https://developers.telnyx.com/docs/api/v1/reports/MDR-Reports)',
      operationId: 'retrieveMessage',
      responses: { '200': MessageResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a message',
      tags: ['Messages'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
