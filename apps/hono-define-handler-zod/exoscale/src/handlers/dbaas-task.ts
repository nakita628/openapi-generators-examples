import { Hono } from 'hono'
import { getDbaasTaskServiceIdHandler } from '../routes'

export const dbaasTaskHandler = new Hono().get(
  '/dbaas-task/:service/:id',
  getDbaasTaskServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
