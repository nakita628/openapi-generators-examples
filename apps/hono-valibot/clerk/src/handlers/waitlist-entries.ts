import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const waitlistEntriesHandler = new Hono()
  .get(
    '/waitlist_entries',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        query: v.optional(v.string()),
        status: v.optional(v.picklist(['pending', 'invited', 'completed', 'rejected'])),
        order_by: v.optional(v.string(), '-created_at'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries',
    sValidator(
      'json',
      v.object({
        email_address: v.pipe(
          v.string(),
          v.description('The email address to add to the waitlist'),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/waitlist_entries/:waitlist_entry_id',
    sValidator('param', v.object({ waitlist_entry_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/invite',
    sValidator('param', v.object({ waitlist_entry_id: v.string() })),
    sValidator(
      'json',
      v.object({
        ignore_existing: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/reject',
    sValidator('param', v.object({ waitlist_entry_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
