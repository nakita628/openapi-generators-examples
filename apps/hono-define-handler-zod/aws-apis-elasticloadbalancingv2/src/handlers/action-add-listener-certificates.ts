import { Hono } from 'hono'
import {
  getActionAddListenerCertificatesHandler,
  postActionAddListenerCertificatesHandler,
} from '../routes'

export const actionAddListenerCertificatesHandler = new Hono()
  .get(
    '/#Action=AddListenerCertificates',
    getActionAddListenerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AddListenerCertificates',
    postActionAddListenerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
