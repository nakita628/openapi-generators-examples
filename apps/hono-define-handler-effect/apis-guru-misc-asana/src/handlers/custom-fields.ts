import { Hono } from 'hono'
import {
  postCustomFieldsHandler,
  getCustomFieldsCustomFieldGidHandler,
  putCustomFieldsCustomFieldGidHandler,
  deleteCustomFieldsCustomFieldGidHandler,
  postCustomFieldsCustomFieldGidEnumOptionsHandler,
  postCustomFieldsCustomFieldGidEnumOptionsInsertHandler,
} from '../routes'

export const customFieldsHandler = new Hono()
  .post(
    '/custom_fields',
    postCustomFieldsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom_fields/:custom_field_gid',
    getCustomFieldsCustomFieldGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/custom_fields/:custom_field_gid',
    putCustomFieldsCustomFieldGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/custom_fields/:custom_field_gid',
    deleteCustomFieldsCustomFieldGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options',
    postCustomFieldsCustomFieldGidEnumOptionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom_fields/:custom_field_gid/enum_options/insert',
    postCustomFieldsCustomFieldGidEnumOptionsInsertHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
