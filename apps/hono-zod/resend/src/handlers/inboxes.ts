import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateInboxOptionsSchema,
  UpdateInboxOptionsSchema,
  UpdateInboxAgentOptionsSchema,
  CreateInboxLabelOptionsSchema,
  UpdateInboxLabelOptionsSchema,
  UpdateInboxThreadOptionsSchema,
  AddInboxThreadLabelsOptionsSchema,
  SetInboxThreadLabelsOptionsSchema,
  ReplyInboxThreadEmailOptionsSchema,
  ForwardInboxThreadEmailOptionsSchema,
  CreateInboxDraftOptionsSchema,
  UpdateInboxDraftOptionsSchema,
  SendInboxDraftOptionsSchema,
} from '../components'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inboxes', sValidator('json', CreateInboxOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/inboxes/:inbox_id', sValidator('param', z.object({ inbox_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/inboxes/:inbox_id', sValidator('param', z.object({ inbox_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/inboxes/:inbox_id',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('json', UpdateInboxOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/agent',
    sValidator('param', z.object({ inbox_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/agent',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('json', UpdateInboxAgentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/labels',
    sValidator('param', z.object({ inbox_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/labels',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator('json', CreateInboxLabelOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/labels/:label_id',
    sValidator('param', z.object({ inbox_id: z.string(), label_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/labels/:label_id',
    sValidator('param', z.object({ inbox_id: z.string(), label_id: z.uuid() })),
    sValidator('json', UpdateInboxLabelOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'query',
      z.object({
        folders: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          )
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).max(50),
          )
          .exactOptional(),
        read: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/search',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().max(256).exactOptional(),
        from: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          )
          .exactOptional(),
        cc: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          )
          .exactOptional(),
        bcc: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(20),
          )
          .exactOptional(),
        has_attachment: z.stringbool().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        folders: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['inbox', 'archive', 'spam', 'sent', 'trash'])),
          )
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).max(50),
          )
          .exactOptional(),
        read: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id',
    sValidator('param', z.object({ inbox_id: z.string(), thread_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id',
    sValidator('param', z.object({ inbox_id: z.string(), thread_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/threads/:thread_id',
    sValidator('param', z.object({ inbox_id: z.string(), thread_id: z.uuid() })),
    sValidator('json', UpdateInboxThreadOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    sValidator('param', z.object({ inbox_id: z.string(), thread_id: z.uuid() })),
    sValidator('json', SetInboxThreadLabelsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    sValidator('param', z.object({ inbox_id: z.string(), thread_id: z.uuid() })),
    sValidator('json', AddInboxThreadLabelsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id/labels/:label_id',
    sValidator(
      'param',
      z.object({ inbox_id: z.string(), thread_id: z.uuid(), label_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails',
    sValidator('param', z.object({ inbox_id: z.string(), thread_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id',
    sValidator(
      'param',
      z.object({ inbox_id: z.string(), thread_id: z.uuid(), email_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/reply',
    sValidator(
      'param',
      z.object({ inbox_id: z.string(), thread_id: z.uuid(), email_id: z.uuid() }),
    ),
    sValidator(
      'header',
      z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
    ),
    sValidator('json', ReplyInboxThreadEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/forward',
    sValidator(
      'param',
      z.object({ inbox_id: z.string(), thread_id: z.uuid(), email_id: z.uuid() }),
    ),
    sValidator(
      'header',
      z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
    ),
    sValidator('json', ForwardInboxThreadEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts',
    sValidator('param', z.object({ inbox_id: z.string() })),
    sValidator(
      'header',
      z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
    ),
    sValidator('json', CreateInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts/:draft_id',
    sValidator('param', z.object({ inbox_id: z.string(), draft_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/drafts/:draft_id',
    sValidator('param', z.object({ inbox_id: z.string(), draft_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/drafts/:draft_id',
    sValidator('param', z.object({ inbox_id: z.string(), draft_id: z.uuid() })),
    sValidator('json', UpdateInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts/:draft_id/send',
    sValidator('param', z.object({ inbox_id: z.string(), draft_id: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'idempotency-key': z.string().min(1).max(256).exactOptional() }),
    ),
    sValidator('json', SendInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
