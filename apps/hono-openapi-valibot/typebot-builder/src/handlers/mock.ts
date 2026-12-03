import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const mockHandler = new Hono()
  .post(
    '/mock/fail',
    describeRoute({
      operationId: 'httpRequestSpecMocks.fail',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.any(),
                  v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                ]),
              ),
            },
          },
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
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mock/mirror-body',
    describeRoute({
      operationId: 'httpRequestSpecMocks.mirrorBody',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.any(),
                  v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
                ]),
              ),
            },
          },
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
    }),
    (c) => { throw new Error('Not implemented') },
  )
