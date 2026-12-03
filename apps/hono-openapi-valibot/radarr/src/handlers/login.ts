import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProblemDetailsSchema } from '../components'

export const loginHandler = new Hono()
  .get(
    '/login/sso',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    validator(
      'query',
      v.object({
        returnUrl: v.optional(v.string()),
        rememberMe: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
    validator('query', v.partial(v.object({ returnUrl: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          username: v.string(),
          password: v.string(),
          rememberMe: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
