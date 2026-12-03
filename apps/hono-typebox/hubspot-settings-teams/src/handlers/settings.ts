import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchInputTeamMemberAssignmentSchema,
  TeamCreateRequestSchema,
  TeamMemberAssignmentSchema,
  TeamUpdateRequestSchema,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/teams/2026-09',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/teams/2026-09', tbValidator('json', TeamCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/teams/2026-09/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/settings/teams/2026-09/:teamId',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: [null] }) })),
    tbValidator('json', TeamUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/teams/2026-09/:teamId/members',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: [null] }) })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: [null] }) })),
    tbValidator('json', TeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/teams/2026-09/:teamId/members/batch',
    tbValidator('param', Type.Object({ teamId: Type.String({ examples: [null] }) })),
    tbValidator('json', BatchInputTeamMemberAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/teams/2026-09/:teamId/members/:userId',
    tbValidator(
      'param',
      Type.Object({
        teamId: Type.String({ examples: [null] }),
        userId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('DEFAULT'), Type.Literal('EXTRA')], {
            examples: [null],
            default: 'DEFAULT',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
