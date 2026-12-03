import { Hono } from 'hono'
import {
  getCustomFieldsResourceHandler,
  getCustomFieldsResourceNameHandler,
  putCustomFieldsResourceNameHandler,
} from '../routes'

export const customFieldsHandler = new Hono()
  .get(
    '/custom-fields/:resource',
    getCustomFieldsResourceHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/custom-fields/:resource/:name',
    getCustomFieldsResourceNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/custom-fields/:resource/:name',
    putCustomFieldsResourceNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
