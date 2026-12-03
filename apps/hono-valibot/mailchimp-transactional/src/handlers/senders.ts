import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersInfoRequestSchema,
  SendersListRequestSchema,
  SendersTimeSeriesRequestSchema,
  SendersVerifyDomainRequestSchema,
} from '../components'

export const sendersHandler = new Hono()
  .post('/senders/list', sValidator('json', SendersListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/domains', sValidator('json', SendersDomainsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/add-domain', sValidator('json', SendersAddDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/check-domain', sValidator('json', SendersCheckDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/verify-domain', sValidator('json', SendersVerifyDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/info', sValidator('json', SendersInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/time-series', sValidator('json', SendersTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/delete-domain', sValidator('json', SendersDeleteDomainRequestSchema), (c) => { throw new Error('Not implemented') })
