import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchUpdatePhoneNumberResponseSchema,
  UpdatePhoneNumberRequestItemSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersOperationBatchUpdateRouter = t.router({
  postPhoneNumbersOperationBatchUpdate: t.procedure
    .input(
      type({
        operation: "'batch-update'",
        UpdatePhoneNumberRequestItems: type(UpdatePhoneNumberRequestItemSchema)
          .array()
          .describe(
            'The request containing the phone number IDs and product types or calling names to update.',
          ),
      }),
    )
    .output(BatchUpdatePhoneNumberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
