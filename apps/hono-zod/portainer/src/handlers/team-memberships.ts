import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', TeammembershipsTeamMembershipUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team_memberships/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
