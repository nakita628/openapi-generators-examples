import { Hono } from 'hono'
import { postDescribeAcceleratorOfferingsHandler } from '../routes'

export const describeAcceleratorOfferingsHandler = new Hono().post(
  '/describe-accelerator-offerings',
  postDescribeAcceleratorOfferingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
