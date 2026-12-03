import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OperationSchema, SshKeySchema } from '../components'

const t = initTRPC.create()

export const sshKeyRouter = t.router({
  getSshKeyName: t.procedure
    .input(type({ name: 'string' }))
    .output(SshKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeyName: t.procedure
    .input(type({ name: 'string' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKey: t.procedure.output(type({ 'ssh-keys?': type(SshKeySchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSshKey: t.procedure
    .input(
      type({
        name: type('string')
          .and(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
          .describe('SSH key name'),
        'public-key': type('string').describe('Public key value'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
