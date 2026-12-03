import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    sValidator(
      'param',
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      }),
    ),
    sValidator('json', FeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    sValidator(
      'param',
      v.object({
        namespace: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
        deployment: v.pipe(v.string(), v.regex(/^.{1,2097152}/), v.maxCodePoints(2097152)),
      }),
    ),
    sValidator('json', SeldonMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
