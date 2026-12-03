import { Hono } from 'hono'
import {
  getGithubHandler,
  getGithubApplicationsHandler,
  getGithubCallbackHandler,
  getGithubEmailsHandler,
  getGithubKeysHandler,
  getGithubLinkHandler,
  deleteGithubLinkHandler,
  getGithubLoginHandler,
  postGithubRedeployHandler,
  getGithubSignupHandler,
  postGithubSignupHandler,
  getGithubUsernameHandler,
} from '../routes'

export const githubHandler = new Hono()
  .get(
    '/github',
    getGithubHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/applications',
    getGithubApplicationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/callback',
    getGithubCallbackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/emails',
    getGithubEmailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/keys',
    getGithubKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/link',
    getGithubLinkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/github/link',
    deleteGithubLinkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/login',
    getGithubLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/github/redeploy',
    postGithubRedeployHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/signup',
    getGithubSignupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/github/signup',
    postGithubSignupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/github/username',
    getGithubUsernameHandler(async (c) => { throw new Error('Not implemented') }),
  )
