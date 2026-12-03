import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const applicationsHandler = new Hono()
  .get(
    '/applications/:applicationId/authorizations',
    sValidator('param', z.object({ applicationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:applicationId/logo',
    sValidator('param', z.object({ applicationId: z.uuid() })),
    sValidator(
      'header',
      z.object({
        authorization: z
          .string()
          .regex(/^Bearer\s[\w-]+$/)
          .meta({ examples: ['Bearer <TOKEN>'] }),
        accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
