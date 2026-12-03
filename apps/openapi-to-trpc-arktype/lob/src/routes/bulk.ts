import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IntlVerificationsPayloadSchema,
  IntlVerificationsSchema,
  MultipleComponentsSchema,
  UsVerificationsSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  postBulkUsVerifications: t.procedure
    .input(
      type({
        'case?': "'upper' | 'proper'",
        addresses: type(type(MultipleComponentsSchema).array()).and(type('1 <= unknown[] <= 20')),
      }),
    )
    .output(UsVerificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIntlVerifications: t.procedure
    .input(IntlVerificationsPayloadSchema)
    .output(IntlVerificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
