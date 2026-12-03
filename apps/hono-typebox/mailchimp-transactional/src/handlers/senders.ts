import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/senders/list', tbValidator('json', SendersListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/domains', tbValidator('json', SendersDomainsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/add-domain', tbValidator('json', SendersAddDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/check-domain', tbValidator('json', SendersCheckDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/verify-domain', tbValidator('json', SendersVerifyDomainRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/info', tbValidator('json', SendersInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/time-series', tbValidator('json', SendersTimeSeriesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/senders/delete-domain', tbValidator('json', SendersDeleteDomainRequestSchema), (c) => { throw new Error('Not implemented') })
