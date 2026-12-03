import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get('/teams/:teamId', sValidator('param', z.object({ teamId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams/:teamId/alertReports',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertReports/:fileName',
    sValidator('param', z.object({ teamId: z.string(), fileName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertSettings',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/alertSettings',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', AlertSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports/:fileName',
    sValidator('param', z.object({ teamId: z.string(), fileName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutysummary',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('query', z.object({ lastTwoDuties: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/eventSources',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', UsersInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships/resendInviteMail',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', UserInvitationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/memberships/:userId',
    sValidator('param', z.object({ teamId: z.string(), userId: z.string() })),
    sValidator('query', z.object({ requesterUserId: z.string().exactOptional() })),
    sValidator('json', UserMembershipSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:userId',
    sValidator('param', z.object({ teamId: z.string(), userId: z.string() })),
    sValidator('query', z.object({ requesterUserId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/profile',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', TeamProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator(
      'query',
      z.object({
        UserId: z.string().exactOptional(),
        MinDate: z.iso.datetime({ offset: true }).exactOptional(),
        Limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', ScheduleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/deleteRange',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('json', DeleteRangeInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/multiple',
    sValidator('param', z.object({ teamId: z.string() })),
    sValidator('query', z.object({ overrideExisting: z.stringbool().exactOptional() })),
    sValidator('json', z.array(ScheduleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/schedules/:dutyId',
    sValidator('param', z.object({ teamId: z.string(), dutyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules/:scheduleId',
    sValidator('param', z.object({ teamId: z.string(), scheduleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/setupProgress',
    sValidator('param', z.object({ teamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
