import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MessageSchema,
  BadRequestResponseResponse,
  CreateMessageResponseResponse,
  DeleteMessageResponseResponse,
  GetMessageResponseResponse,
  GetMessagesResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateMessageResponseResponse,
} from '../components'

export const smsHandler = new Hono()
  .get(
    '/sms/messages',
    describeRoute({
      description: 'List Messages',
      operationId: 'messagesAll',
      responses: {
        '200': GetMessagesResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Messages',
      tags: ['Messages'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/messages',
    describeRoute({
      description: 'Create Message',
      operationId: 'messagesAdd',
      responses: {
        '201': CreateMessageResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create Message',
      tags: ['Messages'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/messages/:id',
    describeRoute({
      description: 'Get Message',
      operationId: 'messagesOne',
      responses: {
        '200': GetMessageResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Message',
      tags: ['Messages'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/messages/:id',
    describeRoute({
      description: 'Delete Message',
      operationId: 'messagesDelete',
      responses: {
        '200': DeleteMessageResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete Message',
      tags: ['Messages'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sms/messages/:id',
    describeRoute({
      description: 'Update Message',
      operationId: 'messagesUpdate',
      responses: {
        '200': UpdateMessageResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update Message',
      tags: ['Messages'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
