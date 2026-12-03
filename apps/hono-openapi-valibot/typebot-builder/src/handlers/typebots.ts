import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const typebotsHandler = new Hono()
  .get(
    '/typebots/:typebotId/results/:resultId/blocks/:blockId/:fileName',
    describeRoute({
      operationId: 'results.getResultBlockFile',
      responses: {
        '302': {
          description: 'OK',
          headers: { location: { schema: { type: 'string' }, required: true } },
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('BAD_REQUEST'),
                    status: v.literal(400),
                    message: v.optional(v.string(), 'Bad Request'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('UNAUTHORIZED'),
                    status: v.literal(401),
                    message: v.optional(v.string(), 'Unauthorized'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('FORBIDDEN'),
                    status: v.literal(403),
                    message: v.optional(v.string(), 'Forbidden'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('NOT_FOUND'),
                    status: v.literal(404),
                    message: v.optional(v.string(), 'Not Found'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('INTERNAL_SERVER_ERROR'),
                    status: v.literal(500),
                    message: v.optional(v.string(), 'Internal Server Error'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
      'param',
      v.object({
        typebotId: v.string(),
        resultId: v.string(),
        blockId: v.string(),
        fileName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/:mediaId',
    describeRoute({
      operationId: 'whatsApp.getWhatsAppMedia',
      responses: {
        '200': {
          description: 'OK',
          headers: {
            'content-type': { schema: { type: 'string' }, required: true },
            'cache-control': { schema: { type: 'string' }, required: true },
          },
          content: {},
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('BAD_REQUEST'),
                    status: v.literal(400),
                    message: v.optional(v.string(), 'Bad Request'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('UNAUTHORIZED'),
                    status: v.literal(401),
                    message: v.optional(v.string(), 'Unauthorized'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('FORBIDDEN'),
                    status: v.literal(403),
                    message: v.optional(v.string(), 'Forbidden'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('NOT_FOUND'),
                    status: v.literal(404),
                    message: v.optional(v.string(), 'Not Found'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('INTERNAL_SERVER_ERROR'),
                    status: v.literal(500),
                    message: v.optional(v.string(), 'Internal Server Error'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', v.object({ typebotId: v.string(), mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/typebots/:typebotId/whatsapp/media/preview/:mediaId',
    describeRoute({
      operationId: 'whatsApp.getWhatsAppMediaPreview',
      responses: {
        '200': {
          description: 'OK',
          headers: {
            'content-type': { schema: { type: 'string' }, required: true },
            'cache-control': { schema: { type: 'string' }, required: true },
          },
          content: {},
        },
        '400': {
          description: '400',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('BAD_REQUEST'),
                    status: v.literal(400),
                    message: v.optional(v.string(), 'Bad Request'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('UNAUTHORIZED'),
                    status: v.literal(401),
                    message: v.optional(v.string(), 'Unauthorized'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('FORBIDDEN'),
                    status: v.literal(403),
                    message: v.optional(v.string(), 'Forbidden'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('NOT_FOUND'),
                    status: v.literal(404),
                    message: v.optional(v.string(), 'Not Found'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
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
                v.union([
                  v.object({
                    defined: v.literal(true),
                    code: v.literal('INTERNAL_SERVER_ERROR'),
                    status: v.literal(500),
                    message: v.optional(v.string(), 'Internal Server Error'),
                    data: v.optional(v.any()),
                  }),
                  v.object({
                    defined: v.literal(false),
                    code: v.string(),
                    status: v.number(),
                    message: v.string(),
                    data: v.optional(v.any()),
                  }),
                ]),
              ),
            },
          },
        },
      },
      security: [{ Authorization: [] }],
    }),
    validator('param', v.object({ typebotId: v.string(), mediaId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
