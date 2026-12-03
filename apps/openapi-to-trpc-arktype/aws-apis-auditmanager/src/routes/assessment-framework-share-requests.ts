import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteAssessmentFrameworkShareResponseSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentFrameworkShareRequestsRouter = t.router({
  deleteAssessmentFrameworkShareRequestsRequestIdRequestType: t.procedure
    .input(
      type({
        requestId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        requestType: "'SENT' | 'RECEIVED'",
      }),
    )
    .output(DeleteAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworkShareRequestsRequestId: t.procedure
    .input(
      type({
        requestId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        requestType: type("'SENT' | 'RECEIVED'").describe(
          'Specifies whether the share request is a sent request or a received request.',
        ),
        action: type("'ACCEPT' | 'DECLINE' | 'REVOKE'").describe(
          'Specifies the update action for the share request.',
        ),
      }),
    )
    .output(UpdateAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
