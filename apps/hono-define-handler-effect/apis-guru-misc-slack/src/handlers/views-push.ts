import { Hono } from 'hono'
import { getViewsPushHandler } from '../routes'

export const viewsPushHandler = new Hono().get(
  '/views.push',
  getViewsPushHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
