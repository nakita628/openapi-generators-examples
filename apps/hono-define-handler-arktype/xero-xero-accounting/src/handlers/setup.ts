import { Hono } from 'hono'
import { postSetupHandler } from '../routes'

export const setupHandler = new Hono().post(
  '/Setup',
  postSetupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
