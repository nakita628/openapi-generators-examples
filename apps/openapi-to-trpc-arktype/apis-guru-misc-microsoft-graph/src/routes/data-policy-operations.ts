import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphDataPolicyOperationCollectionResponseSchema,
  MicrosoftGraphDataPolicyOperationSchema,
} from '../components'

const t = initTRPC.create()

export const dataPolicyOperationsRouter = t.router({
  getDataPolicyOperations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'completedDateTime' | 'completedDateTime desc' | 'progress' | 'progress desc' | 'status' | 'status desc' | 'storageLocation' | 'storageLocation desc' | 'submittedDateTime' | 'submittedDateTime desc' | 'userId' | 'userId desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'completedDateTime' | 'progress' | 'status' | 'storageLocation' | 'submittedDateTime' | 'userId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDataPolicyOperationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataPolicyOperations: t.procedure
    .input(MicrosoftGraphDataPolicyOperationSchema)
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataPolicyOperationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(
      type({
        'dataPolicyOperation-id': 'string',
        '$select?': type(
          "'id' | 'completedDateTime' | 'progress' | 'status' | 'storageLocation' | 'submittedDateTime' | 'userId'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(type({ 'dataPolicyOperation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataPolicyOperationsDataPolicyOperationId: t.procedure
    .input(
      type({ 'dataPolicyOperation-id': 'string', body: MicrosoftGraphDataPolicyOperationSchema }),
    )
    .output(MicrosoftGraphDataPolicyOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
