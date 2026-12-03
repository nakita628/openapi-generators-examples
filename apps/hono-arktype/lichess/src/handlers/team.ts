import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamHandler = new Hono()
  .post(
    '/team/:teamId/join',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'form',
      type({
        'message?': type('string')
          .narrow((data, ctx) => [...data].length >= 30 || ctx.mustBe('at least 30 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('Required if team manually reviews admission requests.'),
        'password?': type('string').describe('Optional password, if the team requires one.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/team/:teamId/quit', sValidator('param', type({ teamId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/team/updates',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/pm-all',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'form',
      type({
        'message?': type('string').describe('The message to send to all your team members.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
