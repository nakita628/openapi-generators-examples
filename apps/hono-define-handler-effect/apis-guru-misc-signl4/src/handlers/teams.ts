import { Hono } from 'hono'
import {
  getTeamsHandler,
  getTeamsTeamIdHandler,
  getTeamsTeamIdAlertReportsHandler,
  getTeamsTeamIdAlertReportsFileNameHandler,
  getTeamsTeamIdAlertSettingsHandler,
  postTeamsTeamIdAlertSettingsHandler,
  getTeamsTeamIdDutyReportsHandler,
  getTeamsTeamIdDutyReportsFileNameHandler,
  getTeamsTeamIdDutysummaryHandler,
  getTeamsTeamIdEventSourcesHandler,
  getTeamsTeamIdMembershipsHandler,
  postTeamsTeamIdMembershipsHandler,
  postTeamsTeamIdMembershipsResendInviteMailHandler,
  putTeamsTeamIdMembershipsUserIdHandler,
  deleteTeamsTeamIdMembershipsUserIdHandler,
  putTeamsTeamIdProfileHandler,
  getTeamsTeamIdSchedulesHandler,
  postTeamsTeamIdSchedulesHandler,
  postTeamsTeamIdSchedulesDeleteRangeHandler,
  postTeamsTeamIdSchedulesMultipleHandler,
  deleteTeamsTeamIdSchedulesDutyIdHandler,
  getTeamsTeamIdSchedulesScheduleIdHandler,
  getTeamsTeamIdSetupProgressHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams',
    getTeamsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId',
    getTeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/alertReports',
    getTeamsTeamIdAlertReportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/alertReports/:fileName',
    getTeamsTeamIdAlertReportsFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/alertSettings',
    getTeamsTeamIdAlertSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:teamId/alertSettings',
    postTeamsTeamIdAlertSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/dutyReports',
    getTeamsTeamIdDutyReportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/dutyReports/:fileName',
    getTeamsTeamIdDutyReportsFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/dutysummary',
    getTeamsTeamIdDutysummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/eventSources',
    getTeamsTeamIdEventSourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/memberships',
    getTeamsTeamIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:teamId/memberships',
    postTeamsTeamIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:teamId/memberships/resendInviteMail',
    postTeamsTeamIdMembershipsResendInviteMailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:teamId/memberships/:userId',
    putTeamsTeamIdMembershipsUserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:teamId/memberships/:userId',
    deleteTeamsTeamIdMembershipsUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:teamId/profile',
    putTeamsTeamIdProfileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/schedules',
    getTeamsTeamIdSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:teamId/schedules',
    postTeamsTeamIdSchedulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:teamId/schedules/deleteRange',
    postTeamsTeamIdSchedulesDeleteRangeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:teamId/schedules/multiple',
    postTeamsTeamIdSchedulesMultipleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:teamId/schedules/:dutyId',
    deleteTeamsTeamIdSchedulesDutyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/schedules/:scheduleId',
    getTeamsTeamIdSchedulesScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:teamId/setupProgress',
    getTeamsTeamIdSetupProgressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
