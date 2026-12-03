import { Hono } from 'hono'
import {
  getArchivesHandler,
  postArchivesHandler,
  putArchivesArchiveIdHandler,
  deleteArchivesArchiveIdHandler,
} from '../routes'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    getArchivesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/archives',
    postArchivesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/archives/:archive_id',
    putArchivesArchiveIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/archives/:archive_id',
    deleteArchivesArchiveIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
