import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
        deployment: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
      }),
    ),
    tbValidator('json', FeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
        deployment: Type.String({ pattern: '^.{1,2097152}', maxLength: 2097152 }),
      }),
    ),
    tbValidator('json', SeldonMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
