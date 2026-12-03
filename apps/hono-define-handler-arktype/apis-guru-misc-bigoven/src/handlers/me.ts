import { Hono } from 'hono'
import {
  getMeHandler,
  putMeHandler,
  putMePersonalHandler,
  putMePreferencesHandler,
  getMePreferencesOptionsHandler,
  putMeProfileHandler,
  getMeSkinnyHandler,
} from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me',
    putMeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/personal',
    putMePersonalHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/preferences',
    putMePreferencesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/preferences/options',
    getMePreferencesOptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/profile',
    putMeProfileHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/skinny',
    getMeSkinnyHandler(async (c) => { throw new Error('Not implemented') }),
  )
