import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SubaccountAddRequestSchema, SubaccountRequestSchema } from '../components'

export const subaccountHandler = new Hono()
  .put('/subaccount', tbValidator('json', SubaccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccount', tbValidator('json', SubaccountAddRequestSchema), (c) => { throw new Error('Not implemented') })
