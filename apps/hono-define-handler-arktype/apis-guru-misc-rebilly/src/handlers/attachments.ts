import { Hono } from 'hono'
import {
  getAttachmentsHandler,
  postAttachmentsHandler,
  getAttachmentsIdHandler,
  putAttachmentsIdHandler,
  deleteAttachmentsIdHandler,
} from '../routes'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments',
    getAttachmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attachments',
    postAttachmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attachments/:id',
    getAttachmentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/attachments/:id',
    putAttachmentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attachments/:id',
    deleteAttachmentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
