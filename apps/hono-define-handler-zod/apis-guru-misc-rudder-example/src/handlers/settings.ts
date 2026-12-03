import { Hono } from 'hono'
import {
  getSettingsHandler,
  getSettingsAllowedNetworksNodeIdHandler,
  postSettingsAllowedNetworksNodeIdHandler,
  postSettingsAllowedNetworksNodeIdDiffHandler,
  getSettingsSettingIdHandler,
  postSettingsSettingIdHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings',
    getSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/allowed_networks/:nodeId',
    getSettingsAllowedNetworksNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/allowed_networks/:nodeId',
    postSettingsAllowedNetworksNodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/allowed_networks/:nodeId/diff',
    postSettingsAllowedNetworksNodeIdDiffHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/:settingId',
    getSettingsSettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings/:settingId',
    postSettingsSettingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
