import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bundleRecipientsHandler = new Hono()
  .get(
    '/bundle_recipients',
    sValidator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        bundle_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bundle_recipients',
    sValidator(
      'form',
      z.object({
        bundle_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Bundle to share.' }),
        company: z
          .string()
          .meta({ description: 'Company of recipient.', examples: ['Acme Ltd'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of recipient.', examples: ['John Smith'] })
          .exactOptional(),
        note: z
          .string()
          .meta({ description: 'Note to include in email.', examples: ['Just a note.'] })
          .exactOptional(),
        recipient: z
          .string()
          .meta({
            description: 'Email addresses to share this bundle with.',
            examples: ['johndoe@gmail.com'],
          }),
        share_after_create: z
          .stringbool()
          .meta({ description: 'Set to true to share the link with the recipient upon creation.' })
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
