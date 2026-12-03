import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        domain_name: z
          .string()
          .nullable()
          .meta({ description: 'Obligated domain name for getting mailboxes.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/mailboxes', sValidator('json', CreateMailboxRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mailboxes/:mailboxName',
    sValidator('param', z.object({ mailboxName: z.string() })),
    sValidator(
      'query',
      z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailboxes/:mailboxName',
    sValidator('param', z.object({ mailboxName: z.string() })),
    sValidator(
      'query',
      z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoforward',
    sValidator('param', z.object({ mailboxName: z.string() })),
    sValidator(
      'query',
      z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
    ),
    sValidator('json', AutoForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoreply',
    sValidator('param', z.object({ mailboxName: z.string() })),
    sValidator(
      'query',
      z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
    ),
    sValidator('json', AutoReplySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/password',
    sValidator('param', z.object({ mailboxName: z.string() })),
    sValidator(
      'query',
      z.object({ mailbox_name: z.string().meta({ description: 'Mailbox name.' }) }),
    ),
    sValidator('json', UpdateMailboxPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
