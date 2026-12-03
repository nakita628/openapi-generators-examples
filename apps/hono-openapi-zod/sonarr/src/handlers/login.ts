import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProblemDetailsSchema } from '../components'

export const loginHandler = new Hono()
  .get(
    '/login/sso',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    validator(
      'query',
      z.object({
        returnUrl: z.string().exactOptional(),
        rememberMe: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/login',
    describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/login',
    describeRoute({
      tags: ['Authentication'],
      responses: {
        '302': { description: 'Found' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
        },
      },
    }),
    validator('query', z.object({ returnUrl: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        rememberMe: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
