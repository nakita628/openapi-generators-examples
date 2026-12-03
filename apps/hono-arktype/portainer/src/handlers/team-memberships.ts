import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TeammembershipsTeamMembershipCreatePayloadSchema,
  TeammembershipsTeamMembershipUpdatePayloadSchema,
} from '../components'

export const teamMembershipsHandler = new Hono()
  .get('/team_memberships', (c) => { throw new Error('Not implemented') })
  .post(
    '/team_memberships',
    sValidator('json', TeammembershipsTeamMembershipCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/team_memberships/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', TeammembershipsTeamMembershipUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team_memberships/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
