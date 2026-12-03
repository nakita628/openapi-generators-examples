import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const emailsHandler = new Hono()
  .post(
    '/emails/unsubscribe',
    describeRoute({
      operationId: 'emails.unsubscribe',
      summary: 'Unsubscribe email',
      tags: ['Email'],
      responses: {
        '202': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/emails/unsubscribe/resubscribe',
    describeRoute({
      operationId: 'emails.resubscribe',
      summary: 'Resubscribe email',
      tags: ['Email'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  status: z.enum([
                    'resubscribed',
                    'already-subscribed',
                    'blocked',
                    'unknown',
                    'invalid',
                  ]),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('BAD_REQUEST'),
                    status: z.literal(400),
                    message: z.string().default('Bad Request'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '401': {
          description: '401',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('UNAUTHORIZED'),
                    status: z.literal(401),
                    message: z.string().default('Unauthorized'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: '403',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('FORBIDDEN'),
                    status: z.literal(403),
                    message: z.string().default('Forbidden'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: '404',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('NOT_FOUND'),
                    status: z.literal(404),
                    message: z.string().default('Not Found'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
        '500': {
          description: '500',
          content: {
            'application/json': {
              schema: resolver(
                z.xor([
                  z.object({
                    defined: z.literal(true),
                    code: z.literal('INTERNAL_SERVER_ERROR'),
                    status: z.literal(500),
                    message: z.string().default('Internal Server Error'),
                    data: z.any().exactOptional(),
                  }),
                  z.object({
                    defined: z.literal(false),
                    code: z.string(),
                    status: z.number(),
                    message: z.string(),
                    data: z.any().exactOptional(),
                  }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ email: z.string().exactOptional(), token: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
