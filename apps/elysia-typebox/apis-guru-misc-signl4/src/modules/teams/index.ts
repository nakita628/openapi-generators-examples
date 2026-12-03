import { Elysia, t } from 'elysia'
import {
  AlertAuditReportFileInfoSchema,
  AlertFilterActionsSchema,
  AlertFilterModesSchema,
  AlertResponseModesSchema,
  AlertSettingsSchema,
  ChannelTypesSchema,
  ContactAddressInfoSchema,
  DeleteRangeInfoSchema,
  DeviceSchema,
  DeviceTypeSchema,
  DutyAuditReportFileInfoSchema,
  DutySummaryInfoSchema,
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  EventSourceEndpointInfoSchema,
  EventSourceEndpointTypesSchema,
  InvitedUserInfoSchema,
  PersistentNotificationModesSchema,
  ScheduleInfoSchema,
  TeamCategoryOptOutModesSchema,
  TeamDutySummaryInfoSchema,
  TeamInfoSchema,
  TeamProfileSchema,
  TeamSetupProgressSchema,
  UserDutyInfoSchema,
  UserInfoSchema,
  UserInvitationInfoSchema,
  UserInvitationResultSchema,
  UserInviteSchema,
  UserMembershipSchema,
  UsersInvitationSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    AlertAuditReportFileInfo: AlertAuditReportFileInfoSchema,
    AlertFilterActions: AlertFilterActionsSchema,
    AlertFilterModes: AlertFilterModesSchema,
    AlertResponseModes: AlertResponseModesSchema,
    AlertSettings: AlertSettingsSchema,
    ChannelTypes: ChannelTypesSchema,
    ContactAddressInfo: ContactAddressInfoSchema,
    DeleteRangeInfo: DeleteRangeInfoSchema,
    Device: DeviceSchema,
    DeviceType: DeviceTypeSchema,
    DutyAuditReportFileInfo: DutyAuditReportFileInfoSchema,
    DutySummaryInfo: DutySummaryInfoSchema,
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    EventSourceEndpointInfo: EventSourceEndpointInfoSchema,
    EventSourceEndpointTypes: EventSourceEndpointTypesSchema,
    InvitedUserInfo: InvitedUserInfoSchema,
    PersistentNotificationModes: PersistentNotificationModesSchema,
    ScheduleInfo: ScheduleInfoSchema,
    TeamCategoryOptOutModes: TeamCategoryOptOutModesSchema,
    TeamDutySummaryInfo: TeamDutySummaryInfoSchema,
    TeamInfo: TeamInfoSchema,
    TeamProfile: TeamProfileSchema,
    TeamSetupProgress: TeamSetupProgressSchema,
    UserDutyInfo: UserDutyInfoSchema,
    UserInfo: UserInfoSchema,
    UserInvitationInfo: UserInvitationInfoSchema,
    UserInvitationResult: UserInvitationResultSchema,
    UserInvite: UserInviteSchema,
    UserMembership: UserMembershipSchema,
    UsersInvitation: UsersInvitationSchema,
  })
  .get('/teams', () => { throw new Error('Not implemented') }, {
    response: {
      200: TeamsModel.getTeamsResponse200,
      400: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: { tags: ['Teams'], summary: 'Get infos of all teams.', operationId: 'getTeams' },
  })
  .get('/teams/:teamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdParams,
    response: {
      200: 'TeamInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Gets infos of a specific team.',
      operationId: 'getTeamsByTeamId',
    },
  })
  .get('/teams/:teamId/alertReports', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdAlertReportsParams,
    response: {
      200: TeamsModel.getTeamsByTeamIdAlertReportsResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get information about downloadable alert reports',
      operationId: 'getTeamsByTeamIdAlertReports',
    },
  })
  .get('/teams/:teamId/alertReports/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdAlertReportsByFileNameParams,
    response: {
      200: TeamsModel.getTeamsByTeamIdAlertReportsByFileNameResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Returns Alert Report',
      operationId: 'getTeamsByTeamIdAlertReportsByFileName',
    },
  })
  .get('/teams/:teamId/alertSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdAlertSettingsParams,
    response: {
      200: 'AlertSettings',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Gets alert settings of a specific team.',
      operationId: 'getTeamsByTeamIdAlertSettings',
    },
  })
  .post('/teams/:teamId/alertSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.postTeamsByTeamIdAlertSettingsParams,
    body: 'AlertSettings',
    response: {
      200: 'AlertSettings',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Sets alert settings of a specific team.',
      operationId: 'postTeamsByTeamIdAlertSettings',
    },
  })
  .get('/teams/:teamId/dutyReports', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdDutyReportsParams,
    response: {
      200: TeamsModel.getTeamsByTeamIdDutyReportsResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Get Information about downloadable reports',
      operationId: 'getTeamsByTeamIdDutyReports',
    },
  })
  .get('/teams/:teamId/dutyReports/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdDutyReportsByFileNameParams,
    response: {
      200: TeamsModel.getTeamsByTeamIdDutyReportsByFileNameResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Download duty report with a specific fileName',
      operationId: 'getTeamsByTeamIdDutyReportsByFileName',
    },
  })
  .get('/teams/:teamId/dutysummary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdDutysummaryParams,
    query: TeamsModel.getTeamsByTeamIdDutysummaryQuery,
    response: {
      200: 'TeamDutySummaryInfo',
      400: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Get duty assistant info for a team',
      operationId: 'getTeamsByTeamIdDutysummary',
    },
  })
  .get('/teams/:teamId/eventSources', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdEventSourcesParams,
    response: {
      200: TeamsModel.getTeamsByTeamIdEventSourcesResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Gets event sources of a specific team.',
      operationId: 'getTeamsByTeamIdEventSources',
    },
  })
  .get('/teams/:teamId/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdMembershipsParams,
    response: {
      200: TeamsModel.getTeamsByTeamIdMembershipsResponse200,
      204: t.Void(),
      400: t.Void(),
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['TeamsMemberships'],
      summary: 'Get all invites of a team.',
      operationId: 'getTeamsByTeamIdMemberships',
    },
  })
  .post('/teams/:teamId/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.postTeamsByTeamIdMembershipsParams,
    body: 'UsersInvitation',
    response: {
      200: TeamsModel.postTeamsByTeamIdMembershipsResponse200,
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: t.Void(),
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['TeamsMemberships'],
      summary: 'Invite users to a team',
      operationId: 'postTeamsByTeamIdMemberships',
    },
  })
  .post('/teams/:teamId/memberships/resendInviteMail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.postTeamsByTeamIdMembershipsResendInviteMailParams,
    body: 'UserInvitationInfo',
    response: {
      200: TeamsModel.postTeamsByTeamIdMembershipsResendInviteMailResponse200,
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['TeamsMemberships'],
      summary: 'Sends invite email again if an invite exists',
      operationId: 'postTeamsByTeamIdMembershipsResendInviteMail',
    },
  })
  .put('/teams/:teamId/memberships/:userId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.putTeamsByTeamIdMembershipsByUserIdParams,
    query: TeamsModel.putTeamsByTeamIdMembershipsByUserIdQuery,
    body: 'UserMembership',
    response: {
      200: 'UserInfo',
      204: 'ErrorResponseContent',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['TeamsMemberships'],
      summary: "Update user's team membership.",
      description:
        "Updates the user's team membership. You can move the user to another team within the subscription\r\nand/or change the user's role.",
      operationId: 'putTeamsByTeamIdMembershipsByUserId',
    },
  })
  .delete('/teams/:teamId/memberships/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deleteTeamsByTeamIdMembershipsByUserIdParams,
    query: TeamsModel.deleteTeamsByTeamIdMembershipsByUserIdQuery,
    response: {
      200: TeamsModel.deleteTeamsByTeamIdMembershipsByUserIdResponse200,
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['TeamsMemberships'],
      summary:
        'Removes a user or invitation from a team, and may delete the user if he is not in any team.',
      operationId: 'deleteTeamsByTeamIdMembershipsByUserId',
    },
  })
  .put('/teams/:teamId/profile', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.putTeamsByTeamIdProfileParams,
    body: 'TeamProfile',
    response: {
      200: 'TeamInfo',
      400: 'ErrorResponseContent',
      401: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Updates team profile of a team',
      operationId: 'putTeamsByTeamIdProfile',
    },
  })
  .get('/teams/:teamId/schedules', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdSchedulesParams,
    query: TeamsModel.getTeamsByTeamIdSchedulesQuery,
    response: {
      200: TeamsModel.getTeamsByTeamIdSchedulesResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Returns information about all duties that belong to the team.',
      operationId: 'getTeamsByTeamIdSchedules',
    },
  })
  .post('/teams/:teamId/schedules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.postTeamsByTeamIdSchedulesParams,
    body: 'ScheduleInfo',
    response: {
      200: 'ScheduleInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      409: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Create/Update given duty schedule.',
      operationId: 'postTeamsByTeamIdSchedules',
    },
  })
  .post('/teams/:teamId/schedules/deleteRange', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.postTeamsByTeamIdSchedulesDeleteRangeParams,
    body: 'DeleteRangeInfo',
    response: {
      200: TeamsModel.postTeamsByTeamIdSchedulesDeleteRangeResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      409: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Delete duty schedules in range',
      operationId: 'postTeamsByTeamIdSchedulesDeleteRange',
    },
  })
  .post('/teams/:teamId/schedules/multiple', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.postTeamsByTeamIdSchedulesMultipleParams,
    query: TeamsModel.postTeamsByTeamIdSchedulesMultipleQuery,
    body: TeamsModel.postTeamsByTeamIdSchedulesMultipleBody,
    response: {
      200: TeamsModel.postTeamsByTeamIdSchedulesMultipleResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      409: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Save multiple schedules. It is possible to override existing schedules if you wish',
      operationId: 'postTeamsByTeamIdSchedulesMultiple',
    },
  })
  .delete('/teams/:teamId/schedules/:scheduleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.deleteTeamsByTeamIdSchedulesByScheduleIdParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Delete a specific duty.',
      operationId: 'deleteTeamsByTeamIdSchedulesByScheduleId',
    },
  })
  .get('/teams/:teamId/schedules/:scheduleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdSchedulesByScheduleIdParams,
    response: {
      200: 'ScheduleInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Duties'],
      summary: 'Returns information of the duty schedule with the specified Id.',
      operationId: 'getTeamsByTeamIdSchedulesByScheduleId',
    },
  })
  .get('/teams/:teamId/setupProgress', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.getTeamsByTeamIdSetupProgressParams,
    response: {
      200: 'TeamSetupProgress',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Gets setup progress of a specific team.',
      operationId: 'getTeamsByTeamIdSetupProgress',
    },
  })
