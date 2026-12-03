import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphGroupLifecyclePolicyCollectionResponseSchema,
  MicrosoftGraphGroupLifecyclePolicySchema,
} from '../components'

const t = initTRPC.create()

export const groupLifecyclePoliciesRouter = t.router({
  getGroupLifecyclePolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'alternateNotificationEmails' | 'alternateNotificationEmails desc' | 'groupLifetimeInDays' | 'groupLifetimeInDays desc' | 'managedGroupTypes' | 'managedGroupTypes desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'alternateNotificationEmails' | 'groupLifetimeInDays' | 'managedGroupTypes'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphGroupLifecyclePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePolicies: t.procedure
    .input(MicrosoftGraphGroupLifecyclePolicySchema)
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupLifecyclePoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      type({
        'groupLifecyclePolicy-id': 'string',
        '$select?': type(
          "'id' | 'alternateNotificationEmails' | 'groupLifetimeInDays' | 'managedGroupTypes'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(type({ 'groupLifecyclePolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      type({ 'groupLifecyclePolicy-id': 'string', body: MicrosoftGraphGroupLifecyclePolicySchema }),
    )
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup: t.procedure
    .input(type({ 'groupLifecyclePolicy-id': 'string', 'groupId?': 'string' }))
    .output(type({ 'value?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup: t.procedure
    .input(type({ 'groupLifecyclePolicy-id': 'string', 'groupId?': 'string' }))
    .output(type({ 'value?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
