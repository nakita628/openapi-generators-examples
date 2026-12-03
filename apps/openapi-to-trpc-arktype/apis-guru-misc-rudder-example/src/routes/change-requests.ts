import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const changeRequestsRouter = t.router({
  getChangeRequestsChangeRequestId: t.procedure
    .input(type({ changeRequestId: type('number.integer').describe('Change request id') }))
    .output(
      type({
        action: type("'changeRequestDetails'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestId: t.procedure
    .input(
      type({
        changeRequestId: type('number.integer').describe('Change request id'),
        'description?': type('string').describe('Change request description'),
        'name?': type('string').describe('Change request name'),
      }),
    )
    .output(
      type({
        action: type("'updateChangeRequest'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangeRequestsChangeRequestId: t.procedure
    .input(type({ changeRequestId: type('number.integer').describe('Change request id') }))
    .output(
      type({
        action: type("'declineChangeRequest'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestIdAccept: t.procedure
    .input(
      type({
        changeRequestId: type('number.integer').describe('Change request id'),
        'status?': type("'pending deployment' | 'deployed'").describe(
          'New status of the change request',
        ),
      }),
    )
    .output(
      type({
        action: type("'acceptChangeRequest'").describe('The id of the action'),
        data: type({ rules: type(ChangeRequestSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
