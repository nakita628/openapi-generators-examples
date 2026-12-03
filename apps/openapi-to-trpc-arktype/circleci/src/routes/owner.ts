import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BundleDiffSchema,
  DecisionLogSchema,
  DecisionSchema,
  DecisionSettingsSchema,
  PolicyBundleSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const ownerRouter = t.router({
  getOwnerOwnerIDContextContextDecision: t.procedure
    .input(
      type({
        ownerID: 'string',
        context: 'string',
        'status?': 'string',
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'branch?': 'string',
        'project_id?': 'string',
        'build_number?': 'string',
        'offset?': 'number.integer',
      }),
    )
    .output(type(DecisionLogSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextDecision: t.procedure
    .input(type({ ownerID: 'string', context: 'string', input: 'string', 'metadata?': type({}) }))
    .output(DecisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(type({ ownerID: 'string', context: 'string' }))
    .output(DecisionSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnerOwnerIDContextContextDecisionSettings: t.procedure
    .input(type({ ownerID: 'string', context: 'string', 'enabled?': 'boolean' }))
    .output(DecisionSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionID: t.procedure
    .input(type({ ownerID: 'string', context: 'string', decisionID: 'string' }))
    .output(DecisionLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle: t.procedure
    .input(type({ ownerID: 'string', context: 'string', decisionID: 'string' }))
    .output(PolicyBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(type({ ownerID: 'string', context: 'string' }))
    .output(PolicyBundleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnerOwnerIDContextContextPolicyBundle: t.procedure
    .input(
      type({
        ownerID: 'string',
        context: 'string',
        'dry?': 'boolean',
        'policies?': type({ '[string]': type('string').describe('policy content') }),
      }),
    )
    .output(BundleDiffSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnerOwnerIDContextContextPolicyBundlePolicyName: t.procedure
    .input(type({ ownerID: 'string', context: 'string', policyName: 'string' }))
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
