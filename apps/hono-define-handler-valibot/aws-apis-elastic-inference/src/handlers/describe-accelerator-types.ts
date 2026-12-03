import { Hono } from 'hono'
import { getDescribeAcceleratorTypesHandler } from '../routes'

export const describeAcceleratorTypesHandler = new Hono().get(
  '/describe-accelerator-types',
  getDescribeAcceleratorTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
