import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { InboxModelPatchSchema, InboxModelPostSchema } from '../components'

export const inboxesHandler = new Hono()
  .get('/inboxes', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/inboxes',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', InboxModelPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/inboxes/:inbox_id', sValidator('param', type({ inbox_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/inboxes/:inbox_id',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', InboxModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/document_versions',
    sValidator('param', type({ inbox_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/documents',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/documents',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator(
      'query',
      type({
        'how?': "'FULL' | 'SOURCE_FILES'",
        'what?': "'ALL' | 'DONE'",
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/paginated',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start_receive_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_receive_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'order_by?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/reprocess',
    sValidator('param', type({ inbox_id: 'string' })),
    sValidator('query', type({ 'name?': 'string', 'reviewer?': "'Human' | 'Machine'" })),
    sValidator(
      'form',
      type({
        'hints?': type('string').describe(
          'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
