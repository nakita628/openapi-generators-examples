import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UsVerificationsWritableSchema } from '../components'

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  sValidator('query', type({ 'case?': "'upper' | 'proper'" })),
  sValidator('json', UsVerificationsWritableSchema),
  sValidator('form', UsVerificationsWritableSchema),
  (c) => { throw new Error('Not implemented') },
)
