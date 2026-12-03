import { Hono } from 'hono'
import {
  getActionDescribeListenerCertificatesHandler,
  postActionDescribeListenerCertificatesHandler,
} from '../routes'

export const actionDescribeListenerCertificatesHandler = new Hono()
  .get(
    '/#Action=DescribeListenerCertificates',
    getActionDescribeListenerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeListenerCertificates',
    postActionDescribeListenerCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
