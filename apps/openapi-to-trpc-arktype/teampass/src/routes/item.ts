import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatedResultSchema,
  ItemCreateBodySchema,
  ItemSchema,
  ItemSummarySchema,
  ItemUpdateBodySchema,
} from '../components'

const t = initTRPC.create()

export const itemRouter = t.router({
  getItemGet: t.procedure
    .input(
      type({
        'id?': 'number.integer',
        'label?': 'string',
        'description?': 'string',
        'like?': '0 | 1',
        'limit?': 'number.integer >= 0 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(ItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemInFolders: t.procedure
    .input(
      type({
        folders: 'string',
        'limit?': 'number.integer >= 0 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(ItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemFindByUrl: t.procedure
    .input(type({ url: 'string' }))
    .output(type(ItemSummarySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemGetOtp: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(
      type({
        'otp_code?': 'string',
        'expires_in?': 'number.integer',
        'item_id?': 'number.integer',
        'algorithm?': "'sha1' | 'sha256' | 'sha512'",
        'digits?': '6 | 8',
        'period?': 'number.integer >= 1 & number.integer <= 86400',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemChanges: t.procedure
    .input(
      type({
        since: 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(
      type({
        'cursor?': type('number.integer').describe(
          'Cursor to store and send as `since` on the next call.',
        ),
        'has_more?': type('boolean').describe(
          'More changes are waiting: call again with the returned cursor.',
        ),
        'full_sync_required?': type('boolean').describe(
          'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
        ),
        'changed?': type(ItemSchema).array(),
        'removed?': type(
          type({
            'id?': 'number.integer',
            'revision?': 'number.integer',
            'revision_changed_at?': type('number.integer').describe(
              'Unix UTC timestamp in seconds of the winning journal revision.',
            ),
            'reason?': type("'deleted' | 'purged' | 'out_of_scope'").describe(
              'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemAllTags: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postItemCreate: t.procedure
    .input(ItemCreateBodySchema)
    .output(CreatedResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemUpdate: t.procedure
    .input(ItemUpdateBodySchema)
    .output(
      type({
        'error?': 'boolean',
        'message?': 'string',
        'item_id?': 'number.integer',
        'revision?': type('number.integer').describe('Revision of the item after the update'),
        'revision_changed_at?': type('number.integer | null').describe(
          'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemDelete: t.procedure
    .input(
      type({
        id: 'number.integer >= 1',
        'revision?': 'number.integer >= 0 & number.integer <= 4294967295',
      }),
    )
    .output(
      type({
        'error?': 'boolean',
        'message?': 'string',
        'item_id?': 'number.integer',
        'revision?': type('number.integer').describe('Deletion revision exposed by item/changes'),
        'revision_changed_at?': type('number.integer | null').describe(
          'Unix UTC timestamp paired with the deletion revision',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
