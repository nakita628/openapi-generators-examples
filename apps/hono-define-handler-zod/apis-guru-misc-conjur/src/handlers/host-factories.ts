import { Hono } from 'hono'
import { postHostFactoriesHostsHandler } from '../routes'

export const hostFactoriesHandler = new Hono().post(
  '/host_factories/hosts',
  postHostFactoriesHostsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
