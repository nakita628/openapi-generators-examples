import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UsVerificationsWritableSchema } from '../components'

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  sValidator('query', v.object({ case: v.optional(v.picklist(['upper', 'proper']), 'upper') })),
  sValidator('json', UsVerificationsWritableSchema),
  sValidator('form', UsVerificationsWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
