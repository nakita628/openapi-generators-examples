import { Hono } from 'hono'
import {
  postSiteToSiteVpnAttachmentsHandler,
  getSiteToSiteVpnAttachmentsAttachmentIdHandler,
} from '../routes'

export const siteToSiteVpnAttachmentsHandler = new Hono()
  .post(
    '/site-to-site-vpn-attachments',
    postSiteToSiteVpnAttachmentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/site-to-site-vpn-attachments/:attachmentId',
    getSiteToSiteVpnAttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
