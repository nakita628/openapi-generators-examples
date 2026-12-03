import { Hono } from 'hono'
import { getConferencesHandler } from '../routes'

export const conferencesHandler = new Hono().get(
  '/conferences',
  getConferencesHandler(async (c) => { throw new Error('Not implemented') }),
)
