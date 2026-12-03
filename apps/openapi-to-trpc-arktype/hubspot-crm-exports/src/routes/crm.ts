import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionResponseWithSingleResultURISchema,
  PublicExportRequestSchema,
  PublicExportResponseSchema,
  TaskLocatorSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmExports202609ExportAsync: t.procedure
    .input(PublicExportRequestSchema)
    .output(TaskLocatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExports202609ExportAsyncTasksTaskIdStatus: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(ActionResponseWithSingleResultURISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmExports202609ExportExportId: t.procedure
    .input(
      type({
        exportId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PublicExportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
