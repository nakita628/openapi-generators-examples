import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllocationSchema,
  AllocationsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PrepaymentsSchema,
} from '../components'

const t = initTRPC.create()

export const PrepaymentsRouter = t.router({
  getPrepayments: t.procedure
    .input(
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': 'number.integer',
        'unitdp?': 'number.integer',
        'pageSize?': 'number.integer',
        'InvoiceNumbers?': 'string[]',
        'References?': 'string[]',
      }),
    )
    .output(PrepaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaymentsPrepaymentID: t.procedure
    .input(type({ PrepaymentID: 'string.uuid' }))
    .output(PrepaymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrepaymentsPrepaymentIDAllocations: t.procedure
    .input(
      type({
        PrepaymentID: 'string.uuid',
        'summarizeErrors?': 'boolean',
        'Allocations?': type(AllocationSchema).array(),
      }),
    )
    .output(AllocationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrepaymentsPrepaymentIDAllocationsAllocationID: t.procedure
    .input(type({ PrepaymentID: 'string.uuid', AllocationID: 'string.uuid' }))
    .output(AllocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrepaymentsPrepaymentIDHistory: t.procedure
    .input(type({ PrepaymentID: 'string.uuid' }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrepaymentsPrepaymentIDHistory: t.procedure
    .input(
      type({ PrepaymentID: 'string.uuid', 'HistoryRecords?': type(HistoryRecordSchema).array() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
