import { Hono } from 'hono'
import {
  getFaxFaxIdHandler,
  deleteFaxFaxIdHandler,
  getFaxFilesFaxIdHandler,
  getFaxListHandler,
  postFaxSendHandler,
} from '../routes'

export const faxHandler = new Hono()
  .get(
    '/fax/:fax_id',
    getFaxFaxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fax/:fax_id',
    deleteFaxFaxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax/files/:fax_id',
    getFaxFilesFaxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax/list',
    getFaxListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fax/send',
    postFaxSendHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
