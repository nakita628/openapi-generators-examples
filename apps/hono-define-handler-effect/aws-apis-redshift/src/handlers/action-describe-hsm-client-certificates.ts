import { Hono } from 'hono'
import {
  getActionDescribeHsmClientCertificatesHandler,
  postActionDescribeHsmClientCertificatesHandler,
} from '../routes'

export const actionDescribeHsmClientCertificatesHandler = new Hono()
  .get(
    '/#Action=DescribeHsmClientCertificates',
    getActionDescribeHsmClientCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeHsmClientCertificates',
    postActionDescribeHsmClientCertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
