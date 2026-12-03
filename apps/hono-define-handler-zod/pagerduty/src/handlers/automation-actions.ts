import { Hono } from 'hono'
import {
  getAutomationActionsActionsHandler,
  postAutomationActionsActionsHandler,
  getAutomationActionsActionsIdHandler,
  putAutomationActionsActionsIdHandler,
  deleteAutomationActionsActionsIdHandler,
  postAutomationActionsActionsIdInvocationsHandler,
  getAutomationActionsActionsIdServicesHandler,
  postAutomationActionsActionsIdServicesHandler,
  getAutomationActionsActionsIdServicesServiceIdHandler,
  deleteAutomationActionsActionsIdServicesServiceIdHandler,
  getAutomationActionsActionsIdTeamsHandler,
  postAutomationActionsActionsIdTeamsHandler,
  getAutomationActionsActionsIdTeamsTeamIdHandler,
  deleteAutomationActionsActionsIdTeamsTeamIdHandler,
  getAutomationActionsInvocationsHandler,
  getAutomationActionsInvocationsIdHandler,
  getAutomationActionsRunnersHandler,
  postAutomationActionsRunnersHandler,
  getAutomationActionsRunnersIdHandler,
  putAutomationActionsRunnersIdHandler,
  deleteAutomationActionsRunnersIdHandler,
  getAutomationActionsRunnersIdTeamsHandler,
  postAutomationActionsRunnersIdTeamsHandler,
  getAutomationActionsRunnersIdTeamsTeamIdHandler,
  deleteAutomationActionsRunnersIdTeamsTeamIdHandler,
} from '../routes'

export const automationActionsHandler = new Hono()
  .get(
    '/automation_actions/actions',
    getAutomationActionsActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation_actions/actions',
    postAutomationActionsActionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/actions/:id',
    getAutomationActionsActionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automation_actions/actions/:id',
    putAutomationActionsActionsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automation_actions/actions/:id',
    deleteAutomationActionsActionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation_actions/actions/:id/invocations',
    postAutomationActionsActionsIdInvocationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/actions/:id/services',
    getAutomationActionsActionsIdServicesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation_actions/actions/:id/services',
    postAutomationActionsActionsIdServicesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/actions/:id/services/:service_id',
    getAutomationActionsActionsIdServicesServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automation_actions/actions/:id/services/:service_id',
    deleteAutomationActionsActionsIdServicesServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/actions/:id/teams',
    getAutomationActionsActionsIdTeamsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation_actions/actions/:id/teams',
    postAutomationActionsActionsIdTeamsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/actions/:id/teams/:team_id',
    getAutomationActionsActionsIdTeamsTeamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automation_actions/actions/:id/teams/:team_id',
    deleteAutomationActionsActionsIdTeamsTeamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/invocations',
    getAutomationActionsInvocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/invocations/:id',
    getAutomationActionsInvocationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/runners',
    getAutomationActionsRunnersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation_actions/runners',
    postAutomationActionsRunnersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/runners/:id',
    getAutomationActionsRunnersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/automation_actions/runners/:id',
    putAutomationActionsRunnersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automation_actions/runners/:id',
    deleteAutomationActionsRunnersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/runners/:id/teams',
    getAutomationActionsRunnersIdTeamsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation_actions/runners/:id/teams',
    postAutomationActionsRunnersIdTeamsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation_actions/runners/:id/teams/:team_id',
    getAutomationActionsRunnersIdTeamsTeamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/automation_actions/runners/:id/teams/:team_id',
    deleteAutomationActionsRunnersIdTeamsTeamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
