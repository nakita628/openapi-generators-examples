import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const batchHandler = new Hono().post(
  '/batch',
  describeRoute({
    operationId: 'batch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                responses: v.array(
                  v.object({
                    body: v.optional(v.record(v.string(), v.any())),
                    headers: v.optional(v.record(v.string(), v.any())),
                    path: v.string(),
                    status: v.pipe(v.number(), v.integer()),
                  }),
                ),
              }),
            ),
          },
        },
        description: 'Return a list of operation responses.',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                code: v.pipe(v.number(), v.integer()),
                details: v.optional(v.any()),
                errno: v.pipe(v.number(), v.integer()),
                error: v.string(),
                info: v.optional(v.string()),
                message: v.optional(v.string()),
              }),
            ),
          },
        },
        description: 'The request was badly formatted.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                code: v.pipe(v.number(), v.integer()),
                details: v.optional(v.any()),
                errno: v.pipe(v.number(), v.integer()),
                error: v.string(),
                info: v.optional(v.string()),
                message: v.optional(v.string()),
              }),
            ),
          },
        },
        description: 'an unknown error occurred.',
      },
    },
    security: [],
    tags: ['Batch'],
  }),
  validator(
    'json',
    v.object({
      defaults: v.optional(
        v.partial(
          v.object({
            body: v.record(v.string(), v.any()),
            headers: v.record(v.string(), v.any()),
            method: v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            path: v.pipe(v.string(), v.regex(/^\//)),
          }),
        ),
      ),
      requests: v.array(
        v.object({
          body: v.optional(v.record(v.string(), v.any())),
          headers: v.optional(v.record(v.string(), v.any())),
          method: v.optional(
            v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
          ),
          path: v.pipe(v.string(), v.regex(/^\//)),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
