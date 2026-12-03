import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClientProfileSchema,
  OperationStatusSchema,
  PamMessageSchema,
  ProjectCompletionReportSchema,
} from '../components'

const t = initTRPC.create()

export const pamRouter = t.router({
  postPamChat: t.procedure
    .input(PamMessageSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPamProfilesClientClientId: t.procedure
    .input(
      type({
        clientId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ClientProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPamProjectsProjectIdCompletionReport: t.procedure
    .input(
      type({
        projectId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ProjectCompletionReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
