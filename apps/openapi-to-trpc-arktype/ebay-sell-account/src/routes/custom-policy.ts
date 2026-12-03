import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomPolicyCreateRequestSchema,
  CustomPolicyResponseSchema,
  CustomPolicySchema,
} from '../components'

const t = initTRPC.create()

export const customPolicyRouter = t.router({
  getCustomPolicy: t.procedure
    .input(type({ 'policy_types?': 'string' }))
    .output(CustomPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomPolicy: t.procedure
    .input(CustomPolicyCreateRequestSchema.describe('Request to create a new Custom Policy.'))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomPolicyCustomPolicyId: t.procedure
    .input(type({ custom_policy_id: 'string' }))
    .output(CustomPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomPolicyCustomPolicyId: t.procedure
    .input(
      type({
        custom_policy_id: 'string',
        'description?': type('string').describe(
          "Details of the seller's specific policy and terms for this policy.<br/><br/><b>Max length:</b> 15,000",
        ),
        'label?': type('string').describe(
          'Customer-facing label shown on View Item pages for items to which the policy applies. This seller-defined string is displayed as a system-generated hyperlink pointing to detailed policy information.<br/><br/><b>Max length:</b> 65',
        ),
        'name?': type('string').describe(
          'The seller-defined name for the custom policy. Names must be unique for policies assigned to the same seller, policy type, and eBay marketplace.<br /><span class="tablenote"><strong>Note:</strong> This field is visible only to the seller. </span><br/><br/><b>Max length:</b> 65',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
