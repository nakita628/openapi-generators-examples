import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ContactsSchema, ContactGroupsSchema } from '../components'

export const contactGroupsHandler = new Hono()
  .get(
    '/ContactGroups',
    sValidator(
      'query',
      z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ContactGroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ContactGroups/:ContactGroupID',
    sValidator('param', z.object({ ContactGroupID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ContactGroups/:ContactGroupID',
    sValidator('param', z.object({ ContactGroupID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ContactGroupsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups/:ContactGroupID/Contacts',
    sValidator('param', z.object({ ContactGroupID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ContactsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts',
    sValidator('param', z.object({ ContactGroupID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts/:ContactID',
    sValidator('param', z.object({ ContactGroupID: z.uuid(), ContactID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
