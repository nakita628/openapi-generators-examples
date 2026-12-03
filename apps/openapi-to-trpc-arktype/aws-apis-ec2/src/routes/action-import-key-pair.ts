import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionImportKeyPairRouter = t.router({
  getActionImportKeyPair: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        KeyName: 'string',
        PublicKeyMaterial: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'ImportKeyPair'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportKeyPair: t.procedure
    .input(type({ Action: "'ImportKeyPair'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
