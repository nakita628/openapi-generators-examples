import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const teamHandler = new Hono()
  .post(
    '/team/:teamId/join',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    sValidator(
      'form',
      z.object({
        message: z
          .string()
          .min(30)
          .max(2000)
          .meta({ description: 'Required if team manually reviews admission requests.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Optional password, if the team requires one.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/quit',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates/:teamId',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/pm-all',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: ['coders'] }) })),
    sValidator(
      'form',
      z.object({
        message: z
          .string()
          .meta({ description: 'The message to send to all your team members.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
