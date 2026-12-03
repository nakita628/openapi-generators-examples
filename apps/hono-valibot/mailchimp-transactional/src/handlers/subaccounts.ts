import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsListRequestSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsUpdateRequestSchema,
} from '../components'

export const subaccountsHandler = new Hono()
  .post('/subaccounts/list', sValidator('json', SubaccountsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/add', sValidator('json', SubaccountsAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/info', sValidator('json', SubaccountsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/update', sValidator('json', SubaccountsUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/delete', sValidator('json', SubaccountsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/pause', sValidator('json', SubaccountsPauseRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/resume', sValidator('json', SubaccountsResumeRequestSchema), (c) => { throw new Error('Not implemented') })
