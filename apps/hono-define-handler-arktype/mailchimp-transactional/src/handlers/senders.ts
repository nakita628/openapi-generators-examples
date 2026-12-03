import { Hono } from 'hono'
import {
  postSendersListHandler,
  postSendersDomainsHandler,
  postSendersAddDomainHandler,
  postSendersCheckDomainHandler,
  postSendersVerifyDomainHandler,
  postSendersInfoHandler,
  postSendersTimeSeriesHandler,
  postSendersDeleteDomainHandler,
} from '../routes'

export const sendersHandler = new Hono()
  .post(
    '/senders/list',
    postSendersListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/domains',
    postSendersDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/add-domain',
    postSendersAddDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/check-domain',
    postSendersCheckDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/verify-domain',
    postSendersVerifyDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/info',
    postSendersInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/time-series',
    postSendersTimeSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/delete-domain',
    postSendersDeleteDomainHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
