import { Hono } from 'hono'
import {
  getSettingsHandler,
  putSettingsHandler,
  getSettingsPhoneNumberHandler,
  putSettingsPhoneNumberHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    getSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings',
    putSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/phone-number',
    getSettingsPhoneNumberHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/settings/phone-number',
    putSettingsPhoneNumberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
