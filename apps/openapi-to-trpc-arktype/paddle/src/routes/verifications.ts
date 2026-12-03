import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetaSchema,
  PaginatedMetaSchema,
  VerificationIdSchema,
  VerificationSchema,
  VerificationTypeSchema,
} from '../components'

const t = initTRPC.create()

export const verificationsRouter = t.router({
  getVerifications: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'verification_type?': VerificationTypeSchema,
        'order_by?': 'string',
      }),
    )
    .output(type({ data: type(VerificationSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerificationsVerificationId: t.procedure
    .input(type({ verification_id: VerificationIdSchema }))
    .output(type({ data: VerificationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
