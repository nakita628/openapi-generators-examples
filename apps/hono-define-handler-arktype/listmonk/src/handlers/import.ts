import { Hono } from 'hono'
import {
  getImportSubscribersHandler,
  postImportSubscribersHandler,
  deleteImportSubscribersHandler,
  getImportSubscribersLogsHandler,
} from '../routes'

export const importHandler = new Hono()
  .get(
    '/import/subscribers',
    getImportSubscribersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/import/subscribers',
    postImportSubscribersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/import/subscribers',
    deleteImportSubscribersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/import/subscribers/logs',
    getImportSubscribersLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
