import { Hono } from 'hono'
import { postOrgOrgReposHandler } from '../routes'

export const orgHandler = new Hono().post(
  '/org/:org/repos',
  postOrgOrgReposHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
