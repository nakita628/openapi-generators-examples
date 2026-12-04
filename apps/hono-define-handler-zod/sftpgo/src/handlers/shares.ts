import { Hono } from 'hono'
import {
  getSharesIdHandler,
  postSharesIdHandler,
  getSharesIdFilesHandler,
  getSharesIdDirsHandler,
  postSharesIdFileNameHandler,
} from '../routes'

export const sharesHandler = new Hono()
  .get(
    '/shares/:id',
    getSharesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shares/:id',
    postSharesIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shares/:id/files',
    getSharesIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shares/:id/dirs',
    getSharesIdDirsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shares/:id/:fileName',
    postSharesIdFileNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
