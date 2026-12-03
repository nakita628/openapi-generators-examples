import { Hono } from 'hono'
import {
  postSettingsV1SettingsServiceDeleteHandler,
  postSettingsV1SettingsServiceGetHandler,
  postSettingsV1SettingsServiceSetHandler,
} from '../routes'

export const settingsV1SettingsServiceHandler = new Hono()
  .post(
    '/settings.v1.SettingsService/Delete',
    postSettingsV1SettingsServiceDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings.v1.SettingsService/Get',
    postSettingsV1SettingsServiceGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/settings.v1.SettingsService/Set',
    postSettingsV1SettingsServiceSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
