import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AutoForwardSchema,
  AutoReplySchema,
  CreateMailboxRequestSchema,
  UpdateMailboxPasswordRequestSchema,
} from '../components'

export const mailboxesHandler = new Hono()
  .get(
    '/mailboxes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Obligated domain name for getting mailboxes.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailboxes',
    sValidator('json', Schema.toStandardSchemaV1(CreateMailboxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mailboxes/:mailboxName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailboxes/:mailboxName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoforward',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AutoForwardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoreply',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AutoReplySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMailboxPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
