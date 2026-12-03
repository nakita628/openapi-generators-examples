import { Hono } from 'hono'
import {
  getActionDescribeCertificatesHandler,
  postActionDescribeCertificatesHandler,
} from '../routes'

export const actionDescribeCertificatesHandler = new Hono()
  .get(
    '/#Action=DescribeCertificates',
    getActionDescribeCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeCertificates',
    postActionDescribeCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
