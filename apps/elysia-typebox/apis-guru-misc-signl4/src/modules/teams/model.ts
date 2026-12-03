import { t, type UnwrapSchema } from 'elysia'
import {
  AlertAuditReportFileInfoSchema,
  DutyAuditReportFileInfoSchema,
  EventSourceEndpointInfoSchema,
  InvitedUserInfoSchema,
  ScheduleInfoSchema,
  TeamInfoSchema,
  UserInvitationResultSchema,
} from '../../components/schemas'

export const TeamsModel = {
  getTeamsResponse200: t.Array(TeamInfoSchema),
  getTeamsByTeamIdParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdAlertReportsParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdAlertReportsResponse200: t.Array(AlertAuditReportFileInfoSchema),
  getTeamsByTeamIdAlertReportsByFileNameParams: t.Object({
    teamId: t.String(),
    fileName: t.String(),
  }),
  getTeamsByTeamIdAlertReportsByFileNameResponse200: t.File(),
  getTeamsByTeamIdAlertSettingsParams: t.Object({ teamId: t.String() }),
  postTeamsByTeamIdAlertSettingsParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdDutyReportsParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdDutyReportsResponse200: t.Array(DutyAuditReportFileInfoSchema),
  getTeamsByTeamIdDutyReportsByFileNameParams: t.Object({
    teamId: t.String(),
    fileName: t.String(),
  }),
  getTeamsByTeamIdDutyReportsByFileNameResponse200: t.File(),
  getTeamsByTeamIdDutysummaryParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdDutysummaryQuery: t.Object({ lastTwoDuties: t.Optional(t.Boolean()) }),
  getTeamsByTeamIdEventSourcesParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdEventSourcesResponse200: t.Array(EventSourceEndpointInfoSchema),
  getTeamsByTeamIdMembershipsParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdMembershipsResponse200: t.Array(InvitedUserInfoSchema),
  postTeamsByTeamIdMembershipsParams: t.Object({ teamId: t.String() }),
  postTeamsByTeamIdMembershipsResponse200: t.Array(UserInvitationResultSchema),
  postTeamsByTeamIdMembershipsResendInviteMailParams: t.Object({ teamId: t.String() }),
  postTeamsByTeamIdMembershipsResendInviteMailResponse200: t.String(),
  putTeamsByTeamIdMembershipsByUserIdParams: t.Object({ teamId: t.String(), userId: t.String() }),
  putTeamsByTeamIdMembershipsByUserIdQuery: t.Object({ requesterUserId: t.Optional(t.String()) }),
  deleteTeamsByTeamIdMembershipsByUserIdParams: t.Object({
    teamId: t.String(),
    userId: t.String(),
  }),
  deleteTeamsByTeamIdMembershipsByUserIdQuery: t.Object({
    requesterUserId: t.Optional(t.String()),
  }),
  deleteTeamsByTeamIdMembershipsByUserIdResponse200: t.String(),
  putTeamsByTeamIdProfileParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdSchedulesParams: t.Object({ teamId: t.String() }),
  getTeamsByTeamIdSchedulesQuery: t.Object({
    UserId: t.Optional(t.String()),
    MinDate: t.Optional(t.Date()),
    Limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getTeamsByTeamIdSchedulesResponse200: t.Array(ScheduleInfoSchema),
  postTeamsByTeamIdSchedulesParams: t.Object({ teamId: t.String() }),
  postTeamsByTeamIdSchedulesDeleteRangeParams: t.Object({ teamId: t.String() }),
  postTeamsByTeamIdSchedulesDeleteRangeResponse200: t.Array(ScheduleInfoSchema),
  postTeamsByTeamIdSchedulesMultipleParams: t.Object({ teamId: t.String() }),
  postTeamsByTeamIdSchedulesMultipleQuery: t.Object({ overrideExisting: t.Optional(t.Boolean()) }),
  postTeamsByTeamIdSchedulesMultipleBody: t.Array(ScheduleInfoSchema),
  postTeamsByTeamIdSchedulesMultipleResponse200: t.Array(ScheduleInfoSchema),
  deleteTeamsByTeamIdSchedulesByScheduleIdParams: t.Object({
    teamId: t.String(),
    scheduleId: t.String(),
  }),
  getTeamsByTeamIdSchedulesByScheduleIdParams: t.Object({
    teamId: t.String(),
    scheduleId: t.String(),
  }),
  getTeamsByTeamIdSetupProgressParams: t.Object({ teamId: t.String() }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
