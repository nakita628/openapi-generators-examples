import { Hono } from 'hono'
import {
  postAttachmentPublicHandler,
  getAttachmentPublicAttachmentPublicUUIDContentHandler,
  getAttachmentPublicItemIdHandler,
} from '../routes'

export const attachmentPublicHandler = new Hono()
  .post(
    '/attachment-public',
    postAttachmentPublicHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attachment-public/:attachment-publicUUID/content',
    getAttachmentPublicAttachmentPublicUUIDContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attachment-public/:itemId',
    getAttachmentPublicItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
