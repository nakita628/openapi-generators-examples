import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: z.string().meta({ description: 'Change request description' }).exactOptional(),
        name: z.string().meta({ description: 'Change request name' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changeRequests/:changeRequestId',
    sValidator(
      'param',
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    sValidator(
      'param',
      z.object({
        changeRequestId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Change request id', examples: [37] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        status: z
          .enum(['pending deployment', 'deployed'])
          .meta({ description: 'New status of the change request', examples: ['deployed'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
