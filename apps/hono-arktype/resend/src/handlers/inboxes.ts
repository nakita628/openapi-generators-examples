import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inboxes', sValidator('json', CreateInboxOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/inboxes/:inbox_id', sValidator('param', type({ inbox_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/inboxes/:inbox_id', sValidator('param', type({ inbox_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/inboxes/:inbox_id',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('json', UpdateInboxOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/inboxes/:inbox_id/agent', sValidator('param', type({ inbox_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/inboxes/:inbox_id/agent',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('json', UpdateInboxAgentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/inboxes/:inbox_id/labels', sValidator('param', type({ inbox_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/inboxes/:inbox_id/labels',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('json', CreateInboxLabelOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/labels/:label_id',
    sValidator('param', type({ inbox_id: 'string', label_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/labels/:label_id',
    sValidator('param', type({ inbox_id: 'string', label_id: 'string.uuid' })),
    sValidator('json', UpdateInboxLabelOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator(
      'query',
      type({
        'folders?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'inbox' | 'archive' | 'spam' | 'sent' | 'trash'").array(),
        ),
        'labels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('unknown[] <= 50')),
        ),
        'read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/search',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator(
      'query',
      type({
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'from?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
        'to?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
        'cc?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
        'bcc?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
        'has_attachment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'start_date?': 'string',
        'end_date?': 'string',
        'folders?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'inbox' | 'archive' | 'spam' | 'sent' | 'trash'").array(),
        ),
        'labels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('unknown[] <= 50')),
        ),
        'read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id',
    sValidator('param', type({ inbox_id: 'string', thread_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id',
    sValidator('param', type({ inbox_id: 'string', thread_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/threads/:thread_id',
    sValidator('param', type({ inbox_id: 'string', thread_id: 'string.uuid' })),
    sValidator('json', UpdateInboxThreadOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    sValidator('param', type({ inbox_id: 'string', thread_id: 'string.uuid' })),
    sValidator('json', SetInboxThreadLabelsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    sValidator('param', type({ inbox_id: 'string', thread_id: 'string.uuid' })),
    sValidator('json', AddInboxThreadLabelsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id/labels/:label_id',
    sValidator(
      'param',
      type({ inbox_id: 'string', thread_id: 'string.uuid', label_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails',
    sValidator('param', type({ inbox_id: 'string', thread_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id',
    sValidator(
      'param',
      type({ inbox_id: 'string', thread_id: 'string.uuid', email_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/reply',
    sValidator(
      'param',
      type({ inbox_id: 'string', thread_id: 'string.uuid', email_id: 'string.uuid' }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', ReplyInboxThreadEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/forward',
    sValidator(
      'param',
      type({ inbox_id: 'string', thread_id: 'string.uuid', email_id: 'string.uuid' }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', ForwardInboxThreadEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', CreateInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts/:draft_id',
    sValidator('param', type({ inbox_id: 'string', draft_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/drafts/:draft_id',
    sValidator('param', type({ inbox_id: 'string', draft_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/drafts/:draft_id',
    sValidator('param', type({ inbox_id: 'string', draft_id: 'string.uuid' })),
    sValidator('json', UpdateInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts/:draft_id/send',
    sValidator('param', type({ inbox_id: 'string', draft_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', SendInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
