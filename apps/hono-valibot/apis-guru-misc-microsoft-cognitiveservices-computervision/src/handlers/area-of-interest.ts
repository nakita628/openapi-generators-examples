import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ImageUrlSchema } from '../components'

export const areaOfInterestHandler = new Hono().post(
  '/areaOfInterest',
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
