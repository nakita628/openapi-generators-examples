import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  KeySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(KeySchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of keys',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get all keys',
      tags: ['keys'],
    }),
    validator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        secret: z.string().exactOptional(),
        label: z.string().exactOptional(),
        is_read_only: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'addKey',
      responses: { '201': OkPostResponse },
      security: [{ CookieSid: [] }],
      summary: 'Create key',
      tags: ['keys'],
    }),
    validator('json', KeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeyById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeySchema) } },
          description: 'A JSON object containing the key',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get key',
      tags: ['keys'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'updateKey',
      responses: { '200': _200OkPutResponse },
      security: [{ CookieSid: [] }],
      summary: 'Update existing key',
      tags: ['keys'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', KeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'deleteKey',
      responses: { '200': _200OkDeleteResponse },
      security: [{ CookieSid: [] }],
      summary: 'Delete key',
      tags: ['keys'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
