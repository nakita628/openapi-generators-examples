import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const batchHandler = new Hono().post(
  '/batch',
  describeRoute({
    operationId: 'batch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                responses: z.array(
                  z.object({
                    body: z.record(z.string(), z.any()).exactOptional(),
                    headers: z.record(z.string(), z.any()).exactOptional(),
                    path: z.string(),
                    status: z.int(),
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
              z.object({
                code: z.int(),
                details: z.any().exactOptional(),
                errno: z.int(),
                error: z.string(),
                info: z.string().exactOptional(),
                message: z.string().exactOptional(),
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
              z.object({
                code: z.int(),
                details: z.any().exactOptional(),
                errno: z.int(),
                error: z.string(),
                info: z.string().exactOptional(),
                message: z.string().exactOptional(),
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
    z.object({
      defaults: z
        .object({
          body: z.record(z.string(), z.any()).exactOptional(),
          headers: z.record(z.string(), z.any()).exactOptional(),
          method: z
            .enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'])
            .exactOptional(),
          path: z.string().regex(/^\//).exactOptional(),
        })
        .exactOptional(),
      requests: z.array(
        z.object({
          body: z.record(z.string(), z.any()).exactOptional(),
          headers: z.record(z.string(), z.any()).exactOptional(),
          method: z
            .enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'])
            .exactOptional(),
          path: z.string().regex(/^\//),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
