import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const registerHandler = new Hono().post(
  '/register',
  describeRoute({
    description:
      'Create a new `User` from the registration form. The user will be created without an application or access, there is nothing he can do without another step such as creating an application or inviting access',
    operationId: 'account.create',
    responses: {
      '200': { description: 'Successful Operation' },
      '422': { description: 'Unprocessable Entity' },
    },
    security: [{}],
    summary: 'Create an User',
    tags: ['hidden'],
  }),
  validator(
    'query',
    type({
      email: 'string.email',
      password: 'string',
      cgu: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'firstname?': 'string',
      'lastname?': 'string',
      'metadata?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ).or('null'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
