import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateKeyPairRouter = t.router({
  getActionCreateKeyPair: t.procedure
    .input(
      type({
        KeyName: 'string',
        'DryRun?': 'boolean',
        'KeyType?': "'rsa' | 'ed25519'",
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'KeyFormat?': "'pem' | 'ppk'",
        Action: "'CreateKeyPair'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateKeyPair: t.procedure
    .input(type({ Action: "'CreateKeyPair'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
