import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      email: v.pipe(v.string(), v.email()),
      password: v.string(),
      cgu: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      firstname: v.optional(v.string()),
      lastname: v.optional(v.string()),
      metadata: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.any()),
            ),
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
