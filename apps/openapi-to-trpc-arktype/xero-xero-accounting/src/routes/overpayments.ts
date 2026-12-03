import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocationSchema,
  AllocationsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  OverpaymentsSchema,
} from '../components'

const t = initTRPC.create()

export const OverpaymentsRouter = t.router({
  getOverpayments: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'unitdp?': 'number.integer',
        'pageSize?': 'number.integer',
        'References?': 'string[]',
      }),
    )
    .output(OverpaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverpaymentsOverpaymentID: t.procedure
    .input(type({ OverpaymentID: 'string.uuid' }))
    .output(OverpaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOverpaymentsOverpaymentIDAllocations: t.procedure
    .input(
      type({
        OverpaymentID: 'string.uuid',
        'summarizeErrors?': 'boolean',
        'Allocations?': type(AllocationSchema).array(),
      }),
    )
    .output(AllocationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverpaymentsOverpaymentIDAllocationsAllocationID: t.procedure
    .input(type({ OverpaymentID: 'string.uuid', AllocationID: 'string.uuid' }))
    .output(AllocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverpaymentsOverpaymentIDHistory: t.procedure
    .input(type({ OverpaymentID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOverpaymentsOverpaymentIDHistory: t.procedure
    .input(
      type({ OverpaymentID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
