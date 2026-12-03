import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TypesAcknowledgedResponseBaseSchema, TypesDurationSchema } from '../components'

const t = initTRPC.create()

export const encryptionRouter = t.router({
  postEncryptionReset: t.procedure
    .input(
      type({
        accept_data_loss: 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
