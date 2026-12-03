import { Hono } from 'hono'
import { getActionModifyCertificatesHandler, postActionModifyCertificatesHandler } from '../routes'

export const actionModifyCertificatesHandler = new Hono()
  .get(
    '/#Action=ModifyCertificates',
    getActionModifyCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyCertificates',
    postActionModifyCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
