import { Hono } from 'hono'
import {
  getActionRemoveListenerCertificatesHandler,
  postActionRemoveListenerCertificatesHandler,
} from '../routes'

export const actionRemoveListenerCertificatesHandler = new Hono()
  .get(
    '/#Action=RemoveListenerCertificates',
    getActionRemoveListenerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RemoveListenerCertificates',
    postActionRemoveListenerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
