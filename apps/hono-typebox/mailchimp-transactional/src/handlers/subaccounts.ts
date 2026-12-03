import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/subaccounts/list', tbValidator('json', SubaccountsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/add', tbValidator('json', SubaccountsAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/info', tbValidator('json', SubaccountsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/update', tbValidator('json', SubaccountsUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/delete', tbValidator('json', SubaccountsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/pause', tbValidator('json', SubaccountsPauseRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/subaccounts/resume', tbValidator('json', SubaccountsResumeRequestSchema), (c) => { throw new Error('Not implemented') })
