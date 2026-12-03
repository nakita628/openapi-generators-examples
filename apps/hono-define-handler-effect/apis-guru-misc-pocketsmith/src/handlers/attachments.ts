import { Hono } from 'hono'
import {
  getAttachmentsIdHandler,
  putAttachmentsIdHandler,
  deleteAttachmentsIdHandler,
} from '../routes'

export const attachmentsHandler = new Hono()
  .get(
    '/attachments/:id',
    getAttachmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/attachments/:id',
    putAttachmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attachments/:id',
    deleteAttachmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
