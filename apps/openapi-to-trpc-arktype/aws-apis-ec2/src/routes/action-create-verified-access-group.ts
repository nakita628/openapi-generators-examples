import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVerifiedAccessGroupRouter = t.router({
  getActionCreateVerifiedAccessGroup: t.procedure
    .input(
      type({
        VerifiedAccessInstanceId: 'string',
        'Description?': 'string',
        'PolicyDocument?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'CreateVerifiedAccessGroup'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessGroup: t.procedure
    .input(type({ Action: "'CreateVerifiedAccessGroup'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
