import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PerformVerificationRequestSchema } from '../components'

export const checkAccountHolderHandler = new Hono().post(
  '/checkAccountHolder',
  sValidator('json', PerformVerificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
