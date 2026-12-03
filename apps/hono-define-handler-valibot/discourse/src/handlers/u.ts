import { Hono } from 'hono'
import {
  getUUsernameJsonHandler,
  putUUsernameJsonHandler,
  getUByExternalExternalIdJsonHandler,
  getUByExternalProviderExternalIdJsonHandler,
  putUUsernamePreferencesAvatarPickJsonHandler,
  putUUsernamePreferencesEmailJsonHandler,
  putUUsernamePreferencesUsernameJsonHandler,
  getUUsernameEmailsJsonHandler,
} from '../routes'

export const uHandler = new Hono()
  .get(
    '/u/:username.json',
    getUUsernameJsonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/u/:username.json',
    putUUsernameJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/u/by-external/:external_id.json',
    getUByExternalExternalIdJsonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/u/by-external/:provider/:external_id.json',
    getUByExternalProviderExternalIdJsonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/u/:username/preferences/avatar/pick.json',
    putUUsernamePreferencesAvatarPickJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/u/:username/preferences/email.json',
    putUUsernamePreferencesEmailJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/u/:username/preferences/username.json',
    putUUsernamePreferencesUsernameJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/u/:username/emails.json',
    getUUsernameEmailsJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
