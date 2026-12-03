import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'domain_name?': type('string | null').describe(
          'Obligated domain name for getting mailboxes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mailboxes', sValidator('json', CreateMailboxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mailboxes/:mailboxName',
    sValidator('param', type({ mailboxName: 'string' })),
    sValidator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailboxes/:mailboxName',
    sValidator('param', type({ mailboxName: 'string' })),
    sValidator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoforward',
    sValidator('param', type({ mailboxName: 'string' })),
    sValidator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    sValidator('json', AutoForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoreply',
    sValidator('param', type({ mailboxName: 'string' })),
    sValidator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    sValidator('json', AutoReplySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/password',
    sValidator('param', type({ mailboxName: 'string' })),
    sValidator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    sValidator('json', UpdateMailboxPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
