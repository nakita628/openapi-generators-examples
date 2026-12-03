import { Hono } from 'hono'
import {
  getMailzonesDomainNameHandler,
  postMailzonesDomainNameAliasesHandler,
  putMailzonesDomainNameAliasesEmailAddressHandler,
  deleteMailzonesDomainNameAliasesEmailAddressHandler,
  putMailzonesDomainNameAntispamHandler,
  postMailzonesDomainNameCatchallHandler,
  deleteMailzonesDomainNameCatchallEmailAddressHandler,
  postMailzonesDomainNameSmtpdomainsHandler,
  putMailzonesDomainNameSmtpdomainsHostnameHandler,
  deleteMailzonesDomainNameSmtpdomainsHostnameHandler,
} from '../routes'

export const mailzonesHandler = new Hono()
  .get(
    '/mailzones/:domainName',
    getMailzonesDomainNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mailzones/:domainName/aliases',
    postMailzonesDomainNameAliasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mailzones/:domainName/aliases/:emailAddress',
    putMailzonesDomainNameAliasesEmailAddressHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mailzones/:domainName/aliases/:emailAddress',
    deleteMailzonesDomainNameAliasesEmailAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mailzones/:domainName/antispam',
    putMailzonesDomainNameAntispamHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mailzones/:domainName/catchall',
    postMailzonesDomainNameCatchallHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mailzones/:domainName/catchall/:emailAddress',
    deleteMailzonesDomainNameCatchallEmailAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mailzones/:domainName/smtpdomains',
    postMailzonesDomainNameSmtpdomainsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mailzones/:domainName/smtpdomains/:hostname',
    putMailzonesDomainNameSmtpdomainsHostnameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mailzones/:domainName/smtpdomains/:hostname',
    deleteMailzonesDomainNameSmtpdomainsHostnameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
