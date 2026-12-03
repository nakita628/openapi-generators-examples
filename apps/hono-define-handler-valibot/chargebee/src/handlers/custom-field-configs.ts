import { Hono } from 'hono'
import { getCustomFieldConfigsRetrieveHandler, getCustomFieldConfigsHandler } from '../routes'

export const customFieldConfigsHandler = new Hono()
  .get(
    '/custom_field_configs/retrieve',
    getCustomFieldConfigsRetrieveHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom_field_configs',
    getCustomFieldConfigsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
