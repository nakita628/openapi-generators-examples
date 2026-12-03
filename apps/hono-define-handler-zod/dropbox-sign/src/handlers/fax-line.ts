import { Hono } from 'hono'
import {
  putFaxLineAddUserHandler,
  getFaxLineAreaCodesHandler,
  postFaxLineCreateHandler,
  getFaxLineHandler,
  deleteFaxLineHandler,
  getFaxLineListHandler,
  putFaxLineRemoveUserHandler,
} from '../routes'

export const faxLineHandler = new Hono()
  .put(
    '/fax_line/add_user',
    putFaxLineAddUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax_line/area_codes',
    getFaxLineAreaCodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fax_line/create',
    postFaxLineCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax_line',
    getFaxLineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fax_line',
    deleteFaxLineHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax_line/list',
    getFaxLineListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fax_line/remove_user',
    putFaxLineRemoveUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
