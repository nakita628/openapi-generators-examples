import { Hono } from 'hono'
import {
  getActionSetSecurityTokenServicePreferencesHandler,
  postActionSetSecurityTokenServicePreferencesHandler,
} from '../routes'

export const actionSetSecurityTokenServicePreferencesHandler = new Hono()
  .get(
    '/#Action=SetSecurityTokenServicePreferences',
    getActionSetSecurityTokenServicePreferencesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetSecurityTokenServicePreferences',
    postActionSetSecurityTokenServicePreferencesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
