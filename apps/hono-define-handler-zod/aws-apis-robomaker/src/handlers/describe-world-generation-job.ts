import { Hono } from 'hono'
import { postDescribeWorldGenerationJobHandler } from '../routes'

export const describeWorldGenerationJobHandler = new Hono().post(
  '/describeWorldGenerationJob',
  postDescribeWorldGenerationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
