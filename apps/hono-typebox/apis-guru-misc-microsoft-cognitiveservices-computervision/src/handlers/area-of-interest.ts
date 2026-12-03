import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ImageUrlSchema } from '../components'

export const areaOfInterestHandler = new Hono().post(
  '/areaOfInterest',
  tbValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
