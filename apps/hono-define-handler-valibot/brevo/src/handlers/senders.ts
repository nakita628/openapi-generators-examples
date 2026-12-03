import { Hono } from 'hono'
import {
  getSendersHandler,
  postSendersHandler,
  getSendersDomainsHandler,
  postSendersDomainsHandler,
  getSendersDomainsDomainNameHandler,
  deleteSendersDomainsDomainNameHandler,
  putSendersDomainsDomainNameAuthenticateHandler,
  getSendersIpsHandler,
  putSendersSenderIdHandler,
  deleteSendersSenderIdHandler,
  getSendersSenderIdIpsHandler,
  putSendersSenderIdValidateHandler,
} from '../routes'

export const sendersHandler = new Hono()
  .get(
    '/senders',
    getSendersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders',
    postSendersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senders/domains',
    getSendersDomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/senders/domains',
    postSendersDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senders/domains/:domainName',
    getSendersDomainsDomainNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/senders/domains/:domainName',
    deleteSendersDomainsDomainNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/senders/domains/:domainName/authenticate',
    putSendersDomainsDomainNameAuthenticateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senders/ips',
    getSendersIpsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/senders/:senderId',
    putSendersSenderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/senders/:senderId',
    deleteSendersSenderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/senders/:senderId/ips',
    getSendersSenderIdIpsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/senders/:senderId/validate',
    putSendersSenderIdValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
