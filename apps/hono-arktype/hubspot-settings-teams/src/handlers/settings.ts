import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BatchInputTeamMemberAssignmentSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamUpdateRequestSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/teams/2026-09',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/teams/2026-09', sValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', type({ teamId: 'string' })),
    sValidator('json', TeamUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId/members',
    sValidator('param', type({ teamId: 'string' })),
    sValidator(
      'query',
      type({
        'after?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members',
    sValidator('param', type({ teamId: 'string' })),
    sValidator('json', TeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members/batch',
    sValidator('param', type({ teamId: 'string' })),
    sValidator('json', BatchInputTeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId/members/:userId',
    sValidator('param', type({ teamId: 'string', userId: 'string' })),
    sValidator('query', type({ 'type?': "'DEFAULT' | 'EXTRA'" })),
    (c) => { throw new Error('Not implemented') },
  )
