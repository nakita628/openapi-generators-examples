import { Hono } from 'hono'
import {
  getFilesFileIdIndexHandler,
  patchFilesFileIdIndexHandler,
  getFilesFileIdVersionsIndexHandler,
  getFilesFileIdVersionsVersionIdIndexHandler,
} from '../routes'

export const filesHandler = new Hono()
  .get(
    '/files/:file_id/',
    getFilesFileIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/files/:file_id/',
    patchFilesFileIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/versions/',
    getFilesFileIdVersionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/files/:file_id/versions/:version_id/',
    getFilesFileIdVersionsVersionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
