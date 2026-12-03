import { Hono } from 'hono'
import { postAreaOfInterestHandler } from '../routes'

export const areaOfInterestHandler = new Hono().post(
  '/areaOfInterest',
  postAreaOfInterestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
