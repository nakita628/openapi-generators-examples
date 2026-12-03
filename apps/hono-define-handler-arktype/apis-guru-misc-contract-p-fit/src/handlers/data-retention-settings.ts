import { Hono } from 'hono'
import {
  getDataRetentionSettingsHandler,
  getDataRetentionSettingsLevelIdHandler,
  deleteDataRetentionSettingsLevelIdHandler,
  patchDataRetentionSettingsLevelIdHandler,
} from '../routes'

export const dataRetentionSettingsHandler = new Hono()
  .get(
    '/data_retention_settings',
    getDataRetentionSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/data_retention_settings/:level/:id',
    getDataRetentionSettingsLevelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/data_retention_settings/:level/:id',
    deleteDataRetentionSettingsLevelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/data_retention_settings/:level/:id',
    patchDataRetentionSettingsLevelIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
