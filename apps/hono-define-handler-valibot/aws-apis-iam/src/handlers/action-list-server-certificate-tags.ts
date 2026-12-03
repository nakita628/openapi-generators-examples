import { Hono } from 'hono'
import {
  getActionListServerCertificateTagsHandler,
  postActionListServerCertificateTagsHandler,
} from '../routes'

export const actionListServerCertificateTagsHandler = new Hono()
  .get(
    '/#Action=ListServerCertificateTags',
    getActionListServerCertificateTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListServerCertificateTags',
    postActionListServerCertificateTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
