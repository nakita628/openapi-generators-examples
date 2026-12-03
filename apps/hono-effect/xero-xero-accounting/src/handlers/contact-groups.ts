import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ContactsSchema, ContactGroupsSchema } from '../components'

export const contactGroupsHandler = new Hono()
  .get(
    '/ContactGroups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContactGroupsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ContactGroups/:ContactGroupID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ContactGroups/:ContactGroupID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContactGroupsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ContactGroups/:ContactGroupID/Contacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContactsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ContactGroups/:ContactGroupID/Contacts/:ContactID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactGroupID: Schema.String.check(Schema.isUUID()),
          ContactID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
