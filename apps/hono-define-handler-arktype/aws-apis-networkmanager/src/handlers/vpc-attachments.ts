import { Hono } from 'hono'
import {
  postVpcAttachmentsHandler,
  getVpcAttachmentsAttachmentIdHandler,
  patchVpcAttachmentsAttachmentIdHandler,
} from '../routes'

export const vpcAttachmentsHandler = new Hono()
  .post(
    '/vpc-attachments',
    postVpcAttachmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vpc-attachments/:attachmentId',
    getVpcAttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/vpc-attachments/:attachmentId',
    patchVpcAttachmentsAttachmentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
