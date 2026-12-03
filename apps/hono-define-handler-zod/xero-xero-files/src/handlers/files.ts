import { Hono } from 'hono'
import {
  getFilesHandler,
  postFilesHandler,
  getFilesFileIdHandler,
  putFilesFileIdHandler,
  deleteFilesFileIdHandler,
  postFilesFolderIdHandler,
  getFilesFileIdContentHandler,
  getFilesFileIdAssociationsHandler,
  postFilesFileIdAssociationsHandler,
  deleteFilesFileIdAssociationsObjectIdHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/Files',
    getFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Files',
    postFilesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Files/:FileId',
    getFilesFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Files/:FileId',
    putFilesFileIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Files/:FileId',
    deleteFilesFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Files/:FolderId',
    postFilesFolderIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Files/:FileId/Content',
    getFilesFileIdContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Files/:FileId/Associations',
    getFilesFileIdAssociationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Files/:FileId/Associations',
    postFilesFileIdAssociationsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Files/:FileId/Associations/:ObjectId',
    deleteFilesFileIdAssociationsObjectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
