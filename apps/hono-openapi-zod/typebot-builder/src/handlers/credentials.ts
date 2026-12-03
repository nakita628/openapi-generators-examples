import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    describeRoute({
      operationId: 'sheets.getConsentUrl',
      responses: {
        '302': {
          description: 'OK',
          headers: {
            location: { schema: { type: 'string' }, required: true },
            'set-cookie': { schema: { type: 'string' }, required: true },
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
      security: [{ Authorization: [] }],
    }),
    validator(
      'query',
      z.object({
        redirectUrl: z.string().exactOptional(),
        workspaceId: z.string(),
        typebotId: z.string().exactOptional(),
        blockId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    describeRoute({
      operationId: 'sheets.handleCallback',
      responses: {
        '302': {
          description: 'OK',
          headers: {
            location: { schema: { type: 'string' }, required: true },
            'set-cookie': { schema: { type: 'string' }, required: true },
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
      security: [{ Authorization: [] }],
    }),
    validator('query', z.object({ code: z.string(), state: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
