import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SSHKeyListSchema, SSHKeySchema } from '../components'

const t = initTRPC.create()

export const sshKeysRouter = t.router({
  getSshKeys: t.procedure
    .input(type({ 'search?': 'string', 'include?': 'string[]' }))
    .output(SSHKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKeys: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'instances_ids?': type('string.uuid[]').describe(
          'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
        ),
        'key?': 'string',
        'label?': 'string',
        'tags?': 'string[]',
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKeysId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(SSHKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSshKeysId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'key?': 'string',
        'label?': 'string',
        'tags?': 'string[]',
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeysId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
