import { Hono } from 'hono'
import { getGithubAuthProvidersIdHandler, getGithubAuthProvidersHandler } from '../routes'

export const githubAuthProvidersHandler = new Hono()
  .get(
    '/github_auth_providers/:id',
    getGithubAuthProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github_auth_providers',
    getGithubAuthProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
