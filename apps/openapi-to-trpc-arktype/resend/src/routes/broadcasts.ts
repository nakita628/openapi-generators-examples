import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancelBroadcastResponseSuccessSchema,
  CreateBroadcastOptionsSchema,
  CreateBroadcastResponseSuccessSchema,
  DuplicateBroadcastResponseSuccessSchema,
  GetBroadcastResponseSuccessSchema,
  ListBroadcastClickedLinksResponseSuccessSchema,
  ListBroadcastRecipientsResponseSuccessSchema,
  ListBroadcastsResponseSuccessSchema,
  RemoveBroadcastResponseSuccessSchema,
  SendBroadcastResponseSuccessSchema,
  UpdateBroadcastResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const broadcastsRouter = t.router({
  getBroadcasts: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListBroadcastsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcasts: t.procedure
    .input(CreateBroadcastOptionsSchema)
    .output(CreateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetBroadcastResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBroadcastsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RemoveBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBroadcastsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('Name of the broadcast.'),
        'audience_id?': type('string').describe(
          'Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to.',
        ),
        'segment_id?': type('string').describe(
          'Unique identifier of the segment this broadcast will be sent to.',
        ),
        'from?': type('string').describe('The email address of the sender.'),
        'subject?': type('string').describe('The subject line of the email.'),
        'reply_to?': type('string[]').describe(
          'The email addresses to which replies should be sent.',
        ),
        'preview_text?': type('string').describe('The preview text of the email.'),
        'html?': type('string').describe('The HTML version of the message.'),
        'text?': type('string').describe('The plain text version of the message.'),
        'topic_id?': type('string').describe('The topic ID that the broadcast will be scoped to.'),
      }),
    )
    .output(UpdateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdSend: t.procedure
    .input(
      type({
        id: 'string',
        'scheduled_at?': type('string').describe(
          'Schedule email to be sent later. The date should be in ISO 8601 format.',
        ),
      }),
    )
    .output(SendBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdCancel: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CancelBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBroadcastsIdDuplicate: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DuplicateBroadcastResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdRecipients: t.procedure
    .input(
      type({
        id: 'string.uuid',
        type: "'sent' | 'delivered' | 'opened' | 'clicked' | 'bounced' | 'complained' | 'unsubscribed' | 'suppressed'",
        'email?': 'string',
        'bounce_type?': "'permanent' | 'transient' | 'undetermined'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListBroadcastRecipientsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBroadcastsIdClickedLinks: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListBroadcastClickedLinksResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
