import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          domain_name: v.pipe(
            v.nullable(v.string()),
            v.description('Obligated domain name for getting mailboxes.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mailboxes', sValidator('json', CreateMailboxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mailboxes/:mailboxName',
    sValidator('param', v.object({ mailboxName: v.string() })),
    sValidator(
      'query',
      v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailboxes/:mailboxName',
    sValidator('param', v.object({ mailboxName: v.string() })),
    sValidator(
      'query',
      v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoforward',
    sValidator('param', v.object({ mailboxName: v.string() })),
    sValidator(
      'query',
      v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
    ),
    sValidator('json', AutoForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoreply',
    sValidator('param', v.object({ mailboxName: v.string() })),
    sValidator(
      'query',
      v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
    ),
    sValidator('json', AutoReplySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/password',
    sValidator('param', v.object({ mailboxName: v.string() })),
    sValidator(
      'query',
      v.object({ mailbox_name: v.pipe(v.string(), v.description('Mailbox name.')) }),
    ),
    sValidator('json', UpdateMailboxPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
