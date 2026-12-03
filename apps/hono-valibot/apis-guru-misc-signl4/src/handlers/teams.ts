import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/teams/:teamId', sValidator('param', v.object({ teamId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/teams/:teamId/alertReports',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertReports/:fileName',
    sValidator('param', v.object({ teamId: v.string(), fileName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/alertSettings',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/alertSettings',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', AlertSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutyReports/:fileName',
    sValidator('param', v.object({ teamId: v.string(), fileName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/dutysummary',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          lastTwoDuties: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/eventSources',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/memberships',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', UsersInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/memberships/resendInviteMail',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', UserInvitationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/memberships/:userId',
    sValidator('param', v.object({ teamId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ requesterUserId: v.string() }))),
    sValidator('json', UserMembershipSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/memberships/:userId',
    sValidator('param', v.object({ teamId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ requesterUserId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:teamId/profile',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', TeamProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          UserId: v.string(),
          MinDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', ScheduleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/deleteRange',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator('json', DeleteRangeInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:teamId/schedules/multiple',
    sValidator('param', v.object({ teamId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          overrideExisting: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', v.array(ScheduleInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:teamId/schedules/:dutyId',
    sValidator('param', v.object({ teamId: v.string(), dutyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/schedules/:scheduleId',
    sValidator('param', v.object({ teamId: v.string(), scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:teamId/setupProgress',
    sValidator('param', v.object({ teamId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
