import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SftpHostKeyEntitySchema } from '../components'

const t = initTRPC.create()

export const sftpHostKeysRouter = t.router({
  getSftpHostKeys: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SftpHostKeyEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSftpHostKeys: t.procedure.output(SftpHostKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSftpHostKeysId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SftpHostKeyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSftpHostKeysId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSftpHostKeysId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SftpHostKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
