import { Hono } from 'hono'
import {
  getDataAttributesHandler,
  postDataAttributesHandler,
  putDataAttributesDataAttributeIdHandler,
} from '../routes'

export const dataAttributesHandler = new Hono()
  .get(
    '/data_attributes',
    getDataAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/data_attributes',
    postDataAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/data_attributes/:data_attribute_id',
    putDataAttributesDataAttributeIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
