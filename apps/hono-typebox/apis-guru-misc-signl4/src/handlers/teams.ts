import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AlertSettingsSchema,
  DeleteRangeInfoSchema,
  ScheduleInfoSchema,
  TeamProfileSchema,
  UserInvitationInfoSchema,
  UserMembershipSchema,
  UsersInvitationSchema,
} from '../components'

export const teamsHandler = new Hono()
  .get('/teams', (c) => { throw new Error('Not implemented') })
  .get('/teams/:teamId', tbValidator('param', Type.Object({ teamId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams/:teamId/alertReports',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertReports/:fileName',
    tbValidator('param', Type.Object({ teamId: Type.String(), fileName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertSettings',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/alertSettings',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', AlertSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports/:fileName',
    tbValidator('param', Type.Object({ teamId: Type.String(), fileName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutysummary',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        lastTwoDuties: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/eventSources',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', UsersInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships/resendInviteMail',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', UserInvitationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/memberships/:userId',
    tbValidator('param', Type.Object({ teamId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ requesterUserId: Type.Optional(Type.String()) })),
    tbValidator('json', UserMembershipSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:userId',
    tbValidator('param', Type.Object({ teamId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ requesterUserId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/profile',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', TeamProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        UserId: Type.Optional(Type.String()),
        MinDate: Type.Optional(Type.String({ format: 'date-time' })),
        Limit: Type.Optional(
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
    '/teams/:teamId/schedules',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', ScheduleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/deleteRange',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator('json', DeleteRangeInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/multiple',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        overrideExisting: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', Type.Array(ScheduleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/schedules/:dutyId',
    tbValidator('param', Type.Object({ teamId: Type.String(), dutyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules/:scheduleId',
    tbValidator('param', Type.Object({ teamId: Type.String(), scheduleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/setupProgress',
    tbValidator('param', Type.Object({ teamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
