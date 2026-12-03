import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NativeServiceNameSchema } from '../components'

const t = initTRPC.create()

export const nativeTriggersRouter = t.router({
  postNativeTriggersServiceNameWWorkspaceIdWebhookInternalId: t.procedure
    .input(
      type({
        service_name: NativeServiceNameSchema,
        workspace_id: 'string',
        internal_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
