import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProblemDetailsSchema } from '../components'

export const loginHandler = new Hono()
  .get(
    '/login/sso',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    validator(
      'query',
      type({
        'returnUrl?': 'string',
        'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('query', type({ 'returnUrl?': 'string' })),
    validator(
      'form',
      type({
        'username?': 'string',
        'password?': 'string',
        'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
