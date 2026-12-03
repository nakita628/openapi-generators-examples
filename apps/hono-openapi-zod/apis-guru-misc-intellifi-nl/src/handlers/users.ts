import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UserSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(UserSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of users',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get all users',
      tags: ['users'],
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
        email: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        is_admin: z.stringbool().exactOptional(),
        is_locked: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'addUser',
      responses: { '201': OkPostResponse },
      security: [{ CookieSid: [] }],
      summary: 'Create user',
      tags: ['users'],
    }),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getUserById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'A JSON object containing the user',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get user',
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'updateUser',
      responses: { '200': _200OkPutResponse },
      security: [{ CookieSid: [] }],
      summary: 'Update existing user',
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'deleteUser',
      responses: { '200': _200OkDeleteResponse },
      security: [{ CookieSid: [] }],
      summary: 'Delete user',
      tags: ['users'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
