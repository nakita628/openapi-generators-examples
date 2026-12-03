import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PerformVerificationRequestSchema } from '../components'

export const checkAccountHolderHandler = new Hono().post(
  '/checkAccountHolder',
  tbValidator('json', PerformVerificationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
