import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  EmptyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accessRequestsRouter = t.router({
  getAccessRequests: t.procedure
    .input(
      type({
        target: 'string',
        'user?': 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'approval_status' | 'message' | 'requester' | 'requester.name' | 'target'",
        ).array(),
      }),
    )
    .output(type({ 'data?': type(AccessRequestResponseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequests: t.procedure
    .input(type({ 'data?': AccessRequestCreateRequestSchema }))
    .output(type({ 'data?': AccessRequestResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidApprove: t.procedure
    .input(type({ access_request_gid: 'string' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessRequestsAccessRequestGidReject: t.procedure
    .input(type({ access_request_gid: 'string' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
