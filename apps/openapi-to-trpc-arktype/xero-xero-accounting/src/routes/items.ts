import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HistoryRecordSchema, HistoryRecordsSchema, ItemSchema, ItemsSchema } from '../components'

const t = initTRPC.create()

export const ItemsRouter = t.router({
  getItems: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string', 'unitdp?': 'number.integer' }))
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItems: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'Items?': type(ItemSchema).array(),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItems: t.procedure
    .input(
      type({
        'summarizeErrors?': 'boolean',
        'unitdp?': 'number.integer',
        'Items?': type(ItemSchema).array(),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getItemsItemID: t.procedure
    .input(type({ ItemID: 'string.uuid', 'unitdp?': 'number.integer' }))
    .output(ItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemsItemID: t.procedure
    .input(
      type({
        ItemID: 'string.uuid',
        'unitdp?': 'number.integer',
        'Items?': type(ItemSchema).array(),
      }),
    )
    .output(ItemsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteItemsItemID: t.procedure.input(type({ ItemID: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getItemsItemIDHistory: t.procedure
    .input(type({ ItemID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putItemsItemIDHistory: t.procedure
    .input(type({ ItemID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }))
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
