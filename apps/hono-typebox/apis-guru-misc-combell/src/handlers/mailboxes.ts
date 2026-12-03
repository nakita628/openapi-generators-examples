import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AutoForwardSchema,
  AutoReplySchema,
  CreateMailboxRequestSchema,
  UpdateMailboxPasswordRequestSchema,
} from '../components'

export const mailboxesHandler = new Hono()
  .get(
    '/mailboxes',
    tbValidator(
      'query',
      Type.Object({
        domain_name: Type.Optional(
          Type.Union([
            Type.String({ description: 'Obligated domain name for getting mailboxes.' }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mailboxes', tbValidator('json', CreateMailboxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mailboxes/:mailboxName',
    tbValidator('param', Type.Object({ mailboxName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailboxes/:mailboxName',
    tbValidator('param', Type.Object({ mailboxName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoforward',
    tbValidator('param', Type.Object({ mailboxName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
    ),
    tbValidator('json', AutoForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoreply',
    tbValidator('param', Type.Object({ mailboxName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
    ),
    tbValidator('json', AutoReplySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/password',
    tbValidator('param', Type.Object({ mailboxName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
    ),
    tbValidator('json', UpdateMailboxPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
