import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicyBundleListSchema, PolicyBundleRecordSchema, PolicyBundleSchema } from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPolicies: t.procedure
    .input(type({ 'detail?': 'boolean' }))
    .output(PolicyBundleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicies: t.procedure
    .input(PolicyBundleSchema)
    .output(PolicyBundleRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPolicyId: t.procedure
    .input(type({ policyId: 'string', 'detail?': 'boolean' }))
    .output(PolicyBundleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPolicyId: t.procedure
    .input(
      type({
        policyId: 'string',
        'active?': 'boolean',
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'policy_source?': type('string').describe(
          'Source location of where the policy bundle originated',
        ),
        'policybundle?': PolicyBundleSchema,
        'userId?': type('string').describe('UserId of the user that owns the bundle'),
      }),
    )
    .output(PolicyBundleListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPolicyId: t.procedure.input(type({ policyId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
