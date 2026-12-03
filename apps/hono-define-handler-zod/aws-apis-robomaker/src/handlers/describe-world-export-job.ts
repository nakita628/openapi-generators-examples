import { Hono } from 'hono'
import { postDescribeWorldExportJobHandler } from '../routes'

export const describeWorldExportJobHandler = new Hono().post(
  '/describeWorldExportJob',
  postDescribeWorldExportJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
