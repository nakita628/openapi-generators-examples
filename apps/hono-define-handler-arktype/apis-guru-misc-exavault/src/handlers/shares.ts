import { Hono } from 'hono'
import {
  getSharesHandler,
  postSharesHandler,
  postSharesCompleteSendIdHandler,
  getSharesIdHandler,
  deleteSharesIdHandler,
  patchSharesIdHandler,
} from '../routes'

export const sharesHandler = new Hono()
  .get(
    '/shares',
    getSharesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shares',
    postSharesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shares/complete-send/:id',
    postSharesCompleteSendIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shares/:id',
    getSharesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shares/:id',
    deleteSharesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/shares/:id',
    patchSharesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
