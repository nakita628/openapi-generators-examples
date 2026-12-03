import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AccountsSchema, AccountSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/Accounts',
    sValidator('query', type({ 'where?': 'string', 'order?': 'string' })),
    sValidator(
      'header',
      type({
        'xero-tenant-id': 'string',
        'if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Accounts',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID',
    sValidator('param', type({ AccountID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Accounts/:AccountID',
    sValidator('param', type({ AccountID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', AccountsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Accounts/:AccountID',
    sValidator('param', type({ AccountID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments',
    sValidator('param', type({ AccountID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments/:AttachmentID',
    sValidator('param', type({ AccountID: 'string.uuid', AttachmentID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID/Attachments/:FileName',
    sValidator('param', type({ AccountID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', contenttype: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Accounts/:AccountID/Attachments/:FileName',
    sValidator('param', type({ AccountID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Accounts/:AccountID/Attachments/:FileName',
    sValidator('param', type({ AccountID: 'string.uuid', FileName: 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
