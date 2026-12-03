import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SSHKeyCollectionResponseSchema, SSHKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const sshKeysRouter = t.router({
  getSshKeys: t.procedure
    .input(type({ 'userId?': 'string', 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(SSHKeyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKeys: t.procedure
    .input(
      type({
        publicKey: type('string').describe(
          'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
        ),
        userId: type('number.integer').describe('ID of the user to assign the new key to. '),
      }),
    )
    .output(SSHKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKeysId: t.procedure
    .input(type({ id: 'string' }))
    .output(SSHKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeysId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
