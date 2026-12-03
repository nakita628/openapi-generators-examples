import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamHandler = new Hono()
  .post(
    '/team/:teamId/join',
    sValidator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          message: v.pipe(
            v.pipe(v.string(), v.minCodePoints(30), v.maxCodePoints(2000)),
            v.description('Required if team manually reviews admission requests.'),
          ),
          password: v.pipe(
            v.string(),
            v.description('Optional password, if the team requires one.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/quit',
    sValidator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates/:teamId',
    sValidator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/pm-all',
    sValidator(
      'param',
      v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.description('The message to send to all your team members.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
