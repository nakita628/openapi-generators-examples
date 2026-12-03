import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      email: z.email(),
      password: z.string(),
      cgu: z.stringbool(),
      firstname: z.string().exactOptional(),
      lastname: z.string().exactOptional(),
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
