import { Hono } from 'hono'
import {
  postCustomFieldsHandler,
  getCustomFieldsIdHandler,
  putCustomFieldsIdHandler,
  deleteCustomFieldsIdHandler,
  getCustomFieldsIdOptionsHandler,
  postCustomFieldsIdOptionsHandler,
  getCustomFieldsIdOptionsIdCustomFieldOptionHandler,
  deleteCustomFieldsIdOptionsIdCustomFieldOptionHandler,
} from '../routes'

export const customFieldsHandler = new Hono()
  .post(
    '/customFields',
    postCustomFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customFields/:id',
    getCustomFieldsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customFields/:id',
    putCustomFieldsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customFields/:id',
    deleteCustomFieldsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customFields/:id/options',
    getCustomFieldsIdOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customFields/:id/options',
    postCustomFieldsIdOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customFields/:id/options/:idCustomFieldOption',
    getCustomFieldsIdOptionsIdCustomFieldOptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customFields/:id/options/:idCustomFieldOption',
    deleteCustomFieldsIdOptionsIdCustomFieldOptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
