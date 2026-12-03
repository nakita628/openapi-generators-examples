import { Hono } from 'hono'
import {
  getGithubAppConnectedRepositoriesHandler,
  getGithubAppGhesConfigHandler,
  getGithubAppGhesDiscoverHandler,
  postGithubAppGhesAssignHandler,
  deleteGithubAppGhesAssignWorkspaceIdInstallationIdHandler,
} from '../routes'

export const githubAppHandler = new Hono()
  .get(
    '/github_app/connected_repositories',
    getGithubAppConnectedRepositoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github_app/ghes_config',
    getGithubAppGhesConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github_app/ghes/discover',
    getGithubAppGhesDiscoverHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/github_app/ghes/assign',
    postGithubAppGhesAssignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/github_app/ghes/assign/:workspace_id/:installation_id',
    deleteGithubAppGhesAssignWorkspaceIdInstallationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
