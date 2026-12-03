import { Hono } from 'hono'
import {
  getAlertGroupingSettingsHandler,
  postAlertGroupingSettingsHandler,
  getAlertGroupingSettingsIdHandler,
  putAlertGroupingSettingsIdHandler,
  deleteAlertGroupingSettingsIdHandler,
} from '../routes'

export const alertGroupingSettingsHandler = new Hono()
  .get(
    '/alert_grouping_settings',
    getAlertGroupingSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alert_grouping_settings',
    postAlertGroupingSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alert_grouping_settings/:id',
    getAlertGroupingSettingsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/alert_grouping_settings/:id',
    putAlertGroupingSettingsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/alert_grouping_settings/:id',
    deleteAlertGroupingSettingsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
