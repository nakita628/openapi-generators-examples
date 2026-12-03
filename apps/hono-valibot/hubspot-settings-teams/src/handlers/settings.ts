import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/teams/2026-09', sValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/teams/2026-09/:teamId',
    sValidator('param', v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator('json', TeamUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId/members',
    sValidator('param', v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members',
    sValidator('param', v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator('json', TeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members/batch',
    sValidator('param', v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator('json', BatchInputTeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId/members/:userId',
    sValidator(
      'param',
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        type: v.pipe(
          v.optional(v.picklist(['DEFAULT', 'EXTRA']), 'DEFAULT'),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
