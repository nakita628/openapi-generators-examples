import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchDeletePhoneNumberResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchDeleteRouter = t.router({
  postPhoneNumbersOperationBatchDelete: t.procedure
    .input(
      type({
        operation: "'batch-delete'",
        PhoneNumberIds: type(type(StringSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('List of phone number IDs.'),
      }),
    )
    .output(BatchDeletePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
