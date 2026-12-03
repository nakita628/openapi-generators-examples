import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password/request',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reset-password',
    describeRoute({ tags: ['Authentication'], responses: { '302': { description: 'Found' } } }),
    validator(
      'form',
      z.object({
        token: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        passwordConfirmation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
