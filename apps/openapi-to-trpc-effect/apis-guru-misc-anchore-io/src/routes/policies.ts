import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyBundleListSchema, PolicyBundleRecordSchema, PolicyBundleSchema } from '../components'

const t = initTRPC.create()

export const policiesRouter = t.router({
  getPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ detail: Schema.optionalKey(Schema.Boolean) })))
    .output(Schema.toStandardSchemaV1(PolicyBundleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(PolicyBundleSchema))
    .output(Schema.toStandardSchemaV1(PolicyBundleRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policyId: Schema.String, detail: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyBundleListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          last_updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          policy_source: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Source location of where the policy bundle originated',
            }),
          ),
          policybundle: Schema.optionalKey(PolicyBundleSchema),
          userId: Schema.optionalKey(
            Schema.String.annotate({ description: 'UserId of the user that owns the bundle' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicyBundleListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoliciesPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ policyId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
