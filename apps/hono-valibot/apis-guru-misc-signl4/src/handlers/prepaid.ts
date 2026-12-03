import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PrepaidSettingsInfoSchema } from '../components'

export const prepaidHandler = new Hono()
  .get('/prepaid/balance', (c) => { throw new Error('Not implemented') })
  .get('/prepaid/settings', (c) => { throw new Error('Not implemented') })
  .put('/prepaid/settings', sValidator('json', PrepaidSettingsInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/prepaid/transactions', (c) => { throw new Error('Not implemented') })
