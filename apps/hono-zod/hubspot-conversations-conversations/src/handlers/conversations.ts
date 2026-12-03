import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputStringSchema,
  PublicMessageEggSchema,
  PublicThreadAssignRequestSchema,
  PublicThreadUpdateRequestSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/conversations/2026-09/actors/batch/read',
    sValidator(
      'query',
      z.object({
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/actors/:actorId',
    sValidator('param', z.object({ actorId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/channel-accounts',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        channelId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        inboxId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/channel-accounts/:channelAccountId',
    sValidator(
      'param',
      z.object({
        channelAccountId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/channels',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/channels/:channelId',
    sValidator(
      'param',
      z.object({
        channelId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/inboxes',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        defaultPageLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/inboxes/:inboxId',
    sValidator(
      'param',
      z.object({
        inboxId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/threads',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        associatedContactId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        associatedTicketId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        association: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('TICKET').meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        inboxId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        latestMessageTimestampAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        threadStatus: z
          .enum(['CLOSED', 'OPEN'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId',
    sValidator(
      'param',
      z.object({
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        association: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('TICKET').meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/conversations/2026-09/threads/:threadId',
    sValidator(
      'param',
      z.object({
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/conversations/conversations/2026-09/threads/:threadId',
    sValidator(
      'param',
      z.object({
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PublicThreadUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/conversations/2026-09/threads/:threadId/assignee',
    sValidator(
      'param',
      z.object({
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicThreadAssignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/conversations/2026-09/threads/:threadId/assignee',
    sValidator(
      'param',
      z.object({
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages',
    sValidator(
      'param',
      z.object({
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/conversations/2026-09/threads/:threadId/messages',
    sValidator(
      'param',
      z.object({
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', PublicMessageEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages/:messageId',
    sValidator(
      'param',
      z.object({
        messageId: z.string().meta({ examples: [null] }),
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages/:messageId/original-content',
    sValidator(
      'param',
      z.object({
        messageId: z.string().meta({ examples: [null] }),
        threadId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
