import { Hono } from 'hono'
import { postDescribeWorldTemplateHandler } from '../routes'

export const describeWorldTemplateHandler = new Hono().post(
  '/describeWorldTemplate',
  postDescribeWorldTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
