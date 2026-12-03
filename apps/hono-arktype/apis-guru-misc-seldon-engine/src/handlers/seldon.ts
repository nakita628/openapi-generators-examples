import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    sValidator(
      'param',
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
      }),
    ),
    sValidator('json', FeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    sValidator(
      'param',
      type({
        namespace: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
        deployment: type('string')
          .and(/^.{1,2097152}/)
          .narrow(
            (data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'),
          ),
      }),
    ),
    sValidator('json', SeldonMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
