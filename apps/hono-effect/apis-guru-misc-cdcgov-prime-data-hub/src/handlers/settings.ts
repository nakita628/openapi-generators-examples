import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../components'

export const settingsHandler = new Hono()
  .get('/settings/organizations', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/settings/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/organizations/:organizationName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, receiverName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, receiverName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReceiverSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, receiverName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, senderName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, senderName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SenderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, senderName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
