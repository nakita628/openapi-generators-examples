import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ContactsSchema, ContactGroupsSchema } from '../components'

export const contactGroupsHandler = new Hono()
  .get(
    '/ContactGroups',
    sValidator('query', type({ 'where?': 'string', 'order?': 'string' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', ContactGroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ContactGroups/:ContactGroupID',
    sValidator('param', type({ ContactGroupID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ContactGroups/:ContactGroupID',
    sValidator('param', type({ ContactGroupID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', ContactGroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups/:ContactGroupID/Contacts',
    sValidator('param', type({ ContactGroupID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', ContactsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts',
    sValidator('param', type({ ContactGroupID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts/:ContactID',
    sValidator('param', type({ ContactGroupID: 'string.uuid', ContactID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
