import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AttachedItemSchema } from '../components'

const t = initTRPC.create()

export const attachedItemsRouter = t.router({
  getAttachedItemsAttachedItemId: t.procedure
    .input(
      type({
        parent_item_id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'attached-item-id': 'string',
      }),
    )
    .output(
      type({
        attached_item: AttachedItemSchema.describe('Resource object representing attached_item\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemId: t.procedure
    .input(type({ 'attached-item-id': 'string' }))
    .output(
      type({
        attached_item: AttachedItemSchema.describe('Resource object representing attached_item\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachedItemsAttachedItemIdDelete: t.procedure
    .input(type({ 'attached-item-id': 'string' }))
    .output(
      type({
        attached_item: AttachedItemSchema.describe('Resource object representing attached_item\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
