import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

export const seldonHandler = new Hono()
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/feedback',
    sValidator(
      'param',
      z.object({
        namespace: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
        deployment: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
      }),
    ),
    sValidator('json', FeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/seldon/:namespace/:deployment/api/v1.0/predictions',
    sValidator(
      'param',
      z.object({
        namespace: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
        deployment: z
          .string()
          .regex(/^.{1,2097152}/)
          .max(2097152),
      }),
    ),
    sValidator('json', SeldonMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
