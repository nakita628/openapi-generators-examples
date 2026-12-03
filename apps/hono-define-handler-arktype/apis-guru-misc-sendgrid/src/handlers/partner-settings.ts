import { Hono } from 'hono'
import {
  getPartnerSettingsHandler,
  getPartnerSettingsNewRelicHandler,
  patchPartnerSettingsNewRelicHandler,
} from '../routes'

export const partnerSettingsHandler = new Hono()
  .get(
    '/partner_settings',
    getPartnerSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/partner_settings/new_relic',
    getPartnerSettingsNewRelicHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/partner_settings/new_relic',
    patchPartnerSettingsNewRelicHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
