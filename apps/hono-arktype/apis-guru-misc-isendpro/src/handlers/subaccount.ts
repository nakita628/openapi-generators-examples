import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SubaccountAddRequestSchema, SubaccountRequestSchema } from '../components'

export const subaccountHandler = new Hono()
  .put('/subaccount', sValidator('json', SubaccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccount', sValidator('json', SubaccountAddRequestSchema), (c) => { throw new Error('Not implemented') })
