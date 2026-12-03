import { Hono } from 'hono'
import {
  getTablesTableGidRecordsHandler,
  postTablesHandler,
  getTablesTableGidHandler,
  putTablesTableGidHandler,
  deleteTablesTableGidHandler,
  postTablesTableGidAddCustomFieldSettingHandler,
  postTablesTableGidRemoveCustomFieldSettingHandler,
  getTablesTableGidGetCustomFieldSettingsHandler,
  getTablesTableGidCustomFieldSettingsHandler,
} from '../routes'

export const tablesHandler = new Hono()
  .get(
    '/tables/:table_gid/records',
    getTablesTableGidRecordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tables',
    postTablesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tables/:table_gid',
    getTablesTableGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tables/:table_gid',
    putTablesTableGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tables/:table_gid',
    deleteTablesTableGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tables/:table_gid/addCustomFieldSetting',
    postTablesTableGidAddCustomFieldSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tables/:table_gid/removeCustomFieldSetting',
    postTablesTableGidRemoveCustomFieldSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tables/:table_gid/getCustomFieldSettings',
    getTablesTableGidGetCustomFieldSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tables/:table_gid/custom_field_settings',
    getTablesTableGidCustomFieldSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
