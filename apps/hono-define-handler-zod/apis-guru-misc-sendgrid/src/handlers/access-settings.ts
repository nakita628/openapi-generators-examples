import { Hono } from 'hono'
import {
  getAccessSettingsActivityHandler,
  getAccessSettingsWhitelistHandler,
  postAccessSettingsWhitelistHandler,
  deleteAccessSettingsWhitelistHandler,
  getAccessSettingsWhitelistRuleIdHandler,
  deleteAccessSettingsWhitelistRuleIdHandler,
} from '../routes'

export const accessSettingsHandler = new Hono()
  .get(
    '/access_settings/activity',
    getAccessSettingsActivityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/access_settings/whitelist',
    getAccessSettingsWhitelistHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/access_settings/whitelist',
    postAccessSettingsWhitelistHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/access_settings/whitelist',
    deleteAccessSettingsWhitelistHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/access_settings/whitelist/:rule_id',
    getAccessSettingsWhitelistRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/access_settings/whitelist/:rule_id',
    deleteAccessSettingsWhitelistRuleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
