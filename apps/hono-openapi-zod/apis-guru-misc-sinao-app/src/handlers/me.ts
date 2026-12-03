import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UserSchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      description: 'Get current logged user, as `User` object',
      operationId: 'account.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Success',
        },
      },
      security: [{}],
      summary: 'Get current user',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me',
    describeRoute({
      description: 'Update current user informations',
      operationId: 'account.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'Success',
        },
      },
      security: [{}, {}],
      summary: 'Update current user',
      tags: ['Account'],
    }),
    validator(
      'query',
      z.object({
        civility: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        password: z.string().exactOptional(),
        email: z.email().exactOptional(),
        image: z.file().exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
