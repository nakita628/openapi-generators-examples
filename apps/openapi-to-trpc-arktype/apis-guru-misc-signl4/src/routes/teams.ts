import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlertAuditReportFileInfoSchema,
  AlertFilterActionsSchema,
  AlertFilterModesSchema,
  AlertResponseModesSchema,
  AlertSettingsSchema,
  DutyAuditReportFileInfoSchema,
  EventSourceEndpointInfoSchema,
  InvitedUserInfoSchema,
  PersistentNotificationModesSchema,
  ScheduleInfoSchema,
  TeamCategoryOptOutModesSchema,
  TeamDutySummaryInfoSchema,
  TeamInfoSchema,
  TeamSetupProgressSchema,
  UserInfoSchema,
  UserInvitationResultSchema,
  UserInviteSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure.output(type(TeamInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamId: t.procedure
    .input(type({ teamId: 'string' }))
    .output(TeamInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReports: t.procedure
    .input(type({ teamId: 'string' }))
    .output(type(AlertAuditReportFileInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertReportsFileName: t.procedure
    .input(type({ teamId: 'string', fileName: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdAlertSettings: t.procedure
    .input(type({ teamId: 'string' }))
    .output(AlertSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdAlertSettings: t.procedure
    .input(
      type({
        teamId: 'string',
        'filterAction?': AlertFilterActionsSchema,
        'filterMode?': AlertFilterModesSchema,
        'optOutMode?': TeamCategoryOptOutModesSchema,
        'persistentNotificicationMode?': PersistentNotificationModesSchema,
        'responseMode?': AlertResponseModesSchema,
        'responseTime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AlertSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReports: t.procedure
    .input(type({ teamId: 'string' }))
    .output(type(DutyAuditReportFileInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutyReportsFileName: t.procedure
    .input(type({ teamId: 'string', fileName: 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdDutysummary: t.procedure
    .input(type({ teamId: 'string', 'lastTwoDuties?': 'boolean' }))
    .output(TeamDutySummaryInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdEventSources: t.procedure
    .input(type({ teamId: 'string' }))
    .output(type(EventSourceEndpointInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMemberships: t.procedure
    .input(type({ teamId: 'string' }))
    .output(type(InvitedUserInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMemberships: t.procedure
    .input(
      type({
        teamId: 'string',
        'inviterId?': 'string | null',
        'invites?': type(type(UserInviteSchema).array()).or('null'),
      }),
    )
    .output(type(UserInvitationResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdMembershipsResendInviteMail: t.procedure
    .input(type({ teamId: 'string', 'inviterId?': 'string | null', 'userMail?': 'string | null' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdMembershipsUserId: t.procedure
    .input(
      type({
        teamId: 'string',
        userId: 'string',
        'requesterUserId?': 'string',
        'isValid?': 'boolean',
        'roleId?': 'string | null',
      }),
    )
    .output(UserInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdMembershipsUserId: t.procedure
    .input(type({ teamId: 'string', userId: 'string', 'requesterUserId?': 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsTeamIdProfile: t.procedure
    .input(type({ teamId: 'string', 'name?': 'string | null' }))
    .output(TeamInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedules: t.procedure
    .input(
      type({
        teamId: 'string',
        'UserId?': 'string',
        'MinDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ScheduleInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedules: t.procedure
    .input(
      type({
        teamId: 'string',
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'id?': 'string | null',
        'options?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'userId?': 'string | null',
      }),
    )
    .output(ScheduleInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesDeleteRange: t.procedure
    .input(
      type({
        teamId: 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(ScheduleInfoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsTeamIdSchedulesMultiple: t.procedure
    .input(
      type({
        teamId: 'string',
        'overrideExisting?': 'boolean',
        body: type(ScheduleInfoSchema).array(),
      }),
    )
    .output(type(ScheduleInfoSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsTeamIdSchedulesDutyId: t.procedure
    .input(type({ teamId: 'string', dutyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSchedulesScheduleId: t.procedure
    .input(type({ teamId: 'string', scheduleId: 'string' }))
    .output(ScheduleInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdSetupProgress: t.procedure
    .input(type({ teamId: 'string' }))
    .output(TeamSetupProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
