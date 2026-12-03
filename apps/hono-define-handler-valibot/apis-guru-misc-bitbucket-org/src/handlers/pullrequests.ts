import { Hono } from 'hono'
import { getPullrequestsSelectedUserHandler } from '../routes'

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  getPullrequestsSelectedUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
