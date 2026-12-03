import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const inventoriesRouter = t.router({
  getInventoriesInfo: t.procedure
    .output(
      type({
        action: type("'queueInformation'").describe('The id of the action'),
        data: type({
          queueMaxSize: 'number.integer',
          queueSaturated: type('boolean').describe('Is the inventory queue full'),
        }).describe('Information about the service'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesUpload: t.procedure
    .output(
      type({
        action: type("'uploadInventory'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherRestart: t.procedure
    .output(
      type({
        action: type("'fileWatcherRestart'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStart: t.procedure
    .output(
      type({
        action: type("'fileWatcherStart'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStop: t.procedure
    .output(
      type({
        action: type("'fileWatcherStop'").describe('The id of the action'),
        data: 'string',
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
