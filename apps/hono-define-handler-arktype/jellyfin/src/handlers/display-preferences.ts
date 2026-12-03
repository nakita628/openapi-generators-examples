import { Hono } from 'hono'
import {
  getDisplayPreferencesDisplayPreferencesIdHandler,
  postDisplayPreferencesDisplayPreferencesIdHandler,
} from '../routes'

export const displayPreferencesHandler = new Hono()
  .get(
    '/DisplayPreferences/:displayPreferencesId',
    getDisplayPreferencesDisplayPreferencesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/DisplayPreferences/:displayPreferencesId',
    postDisplayPreferencesDisplayPreferencesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
