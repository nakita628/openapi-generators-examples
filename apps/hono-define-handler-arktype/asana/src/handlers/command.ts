import { Hono } from 'hono'
import {
  postCommandCodingAgentSessionsHandler,
  getCommandCodingAgentSessionsSessionGidHandler,
  getCommandCodingAgentsHandler,
  postCommandLabelsHandler,
  deleteCommandLabelsLabelGidHandler,
  getCommandReleasesHandler,
  postCommandReleasesHandler,
  getCommandReleasesReleaseGidHandler,
  putCommandReleasesReleaseGidHandler,
  deleteCommandReleasesReleaseGidHandler,
  getCommandReleasesReleaseGidTicketsHandler,
  postCommandReleasesReleaseGidTicketsAddHandler,
  postCommandReleasesReleaseGidTicketsRemoveHandler,
  postCommandReleasesReleaseGidTeamspacesAddHandler,
  postCommandReleasesReleaseGidTeamspacesRemoveHandler,
  getCommandTeamspacesHandler,
  postCommandTeamspacesHandler,
  getCommandTeamspacesTeamspaceGidHandler,
  putCommandTeamspacesTeamspaceGidHandler,
  deleteCommandTeamspacesTeamspaceGidHandler,
  getCommandTeamspacesTeamspaceGidTicketsHandler,
  postCommandTicketsHandler,
  getCommandTicketsTicketGidHandler,
  putCommandTicketsTicketGidHandler,
  deleteCommandTicketsTicketGidHandler,
  postCommandTicketsTicketGidLabelsAddHandler,
  postCommandTicketsTicketGidLabelsRemoveHandler,
  getCommandTodosTodoGidHandler,
  putCommandTodosTodoGidHandler,
  deleteCommandTodosTodoGidHandler,
  postCommandTicketsTicketGidTodosHandler,
} from '../routes'

export const commandHandler = new Hono()
  .post(
    '/command/coding_agent_sessions',
    postCommandCodingAgentSessionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/coding_agent_sessions/:session_gid',
    getCommandCodingAgentSessionsSessionGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/coding_agents',
    getCommandCodingAgentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/labels',
    postCommandLabelsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/command/labels/:label_gid',
    deleteCommandLabelsLabelGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/releases',
    getCommandReleasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/releases',
    postCommandReleasesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/releases/:release_gid',
    getCommandReleasesReleaseGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/command/releases/:release_gid',
    putCommandReleasesReleaseGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/command/releases/:release_gid',
    deleteCommandReleasesReleaseGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/releases/:release_gid/tickets',
    getCommandReleasesReleaseGidTicketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/releases/:release_gid/tickets/add',
    postCommandReleasesReleaseGidTicketsAddHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/releases/:release_gid/tickets/remove',
    postCommandReleasesReleaseGidTicketsRemoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/releases/:release_gid/teamspaces/add',
    postCommandReleasesReleaseGidTeamspacesAddHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/releases/:release_gid/teamspaces/remove',
    postCommandReleasesReleaseGidTeamspacesRemoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/teamspaces',
    getCommandTeamspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/teamspaces',
    postCommandTeamspacesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/teamspaces/:teamspace_gid',
    getCommandTeamspacesTeamspaceGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/command/teamspaces/:teamspace_gid',
    putCommandTeamspacesTeamspaceGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/command/teamspaces/:teamspace_gid',
    deleteCommandTeamspacesTeamspaceGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/teamspaces/:teamspace_gid/tickets',
    getCommandTeamspacesTeamspaceGidTicketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/tickets',
    postCommandTicketsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/tickets/:ticket_gid',
    getCommandTicketsTicketGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/command/tickets/:ticket_gid',
    putCommandTicketsTicketGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/command/tickets/:ticket_gid',
    deleteCommandTicketsTicketGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/tickets/:ticket_gid/labels/add',
    postCommandTicketsTicketGidLabelsAddHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/tickets/:ticket_gid/labels/remove',
    postCommandTicketsTicketGidLabelsRemoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/command/todos/:todo_gid',
    getCommandTodosTodoGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/command/todos/:todo_gid',
    putCommandTodosTodoGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/command/todos/:todo_gid',
    deleteCommandTodosTodoGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/command/tickets/:ticket_gid/todos',
    postCommandTicketsTicketGidTodosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
