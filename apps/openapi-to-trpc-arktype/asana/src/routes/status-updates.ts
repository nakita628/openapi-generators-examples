import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const statusUpdatesRouter = t.router({
  getStatusUpdatesStatusUpdateGid: t.procedure
    .input(
      type({
        status_update_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'author',
            'author.name',
            'created_at',
            'created_by',
            'created_by.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'modified_at',
            'num_hearts',
            'num_likes',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'status_type',
            'text',
            'title',
          ),
        ).array(),
      }),
    )
    .output(type({ 'data?': StatusUpdateResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusUpdatesStatusUpdateGid: t.procedure
    .input(type({ status_update_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusUpdates: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        parent: 'string',
        'created_since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'opt_fields?': type(
          type.enumerated(
            'author',
            'author.name',
            'created_at',
            'created_by',
            'created_by.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'modified_at',
            'num_hearts',
            'num_likes',
            'offset',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'path',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'status_type',
            'text',
            'title',
            'uri',
          ),
        ).array(),
      }),
    )
    .output(
      type({ 'data?': type(StatusUpdateCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusUpdates: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          type.enumerated(
            'author',
            'author.name',
            'created_at',
            'created_by',
            'created_by.name',
            'hearted',
            'hearts',
            'hearts.user',
            'hearts.user.name',
            'html_text',
            'liked',
            'likes',
            'likes.user',
            'likes.user.name',
            'modified_at',
            'num_hearts',
            'num_likes',
            'parent',
            'parent.name',
            'parent.resource_subtype',
            'reaction_summary',
            'reaction_summary.count',
            'reaction_summary.emoji_base',
            'reaction_summary.reacted',
            'reaction_summary.variant',
            'resource_subtype',
            'status_type',
            'text',
            'title',
          ),
        ).array(),
        'data?': StatusUpdateRequestSchema,
      }),
    )
    .output(type({ 'data?': StatusUpdateResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
