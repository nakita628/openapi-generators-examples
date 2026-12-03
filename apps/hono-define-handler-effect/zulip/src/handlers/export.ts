import { Hono } from 'hono'
import {
  deleteExportRealmExportIdHandler,
  getExportRealmHandler,
  postExportRealmHandler,
  getExportRealmConsentsHandler,
} from '../routes'

export const exportHandler = new Hono()
  .delete(
    '/export/realm/:export_id',
    deleteExportRealmExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/realm',
    getExportRealmHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/export/realm',
    postExportRealmHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/realm/consents',
    getExportRealmConsentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
