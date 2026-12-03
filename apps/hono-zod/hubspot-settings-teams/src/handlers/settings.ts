import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/teams/2026-09', sValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: [null] }) })),
    sValidator('json', TeamUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId/members',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: [null] }) })),
    sValidator('json', TeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members/batch',
    sValidator('param', z.object({ teamId: z.string().meta({ examples: [null] }) })),
    sValidator('json', BatchInputTeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId/members/:userId',
    sValidator(
      'param',
      z.object({
        teamId: z.string().meta({ examples: [null] }),
        userId: z.string().meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        type: z
          .enum(['DEFAULT', 'EXTRA'])
          .default('DEFAULT')
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
