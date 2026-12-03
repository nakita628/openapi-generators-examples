import { Hono } from 'hono'
import {
  getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexHandler,
  putTeamsOrganizationIdOrSlugTeamIdOrSlugIndexHandler,
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlugIndexHandler,
  postTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsIndexHandler,
  putTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexHandler,
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexHandler,
  getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexHandler,
  getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexHandler,
  postTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexHandler,
} from '../routes'

export const teamsHandler = new Hono()
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    getTeamsOrganizationIdOrSlugTeamIdOrSlugIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    putTeamsOrganizationIdOrSlugTeamIdOrSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/',
    deleteTeamsOrganizationIdOrSlugTeamIdOrSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/',
    postTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    putTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/teams/:organization_id_or_slug/:team_id_or_slug/external-teams/:external_team_id/',
    deleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/members/',
    getTeamsOrganizationIdOrSlugTeamIdOrSlugMembersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    getTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teams/:organization_id_or_slug/:team_id_or_slug/projects/',
    postTeamsOrganizationIdOrSlugTeamIdOrSlugProjectsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
