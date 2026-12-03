import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphScopedRoleMembershipCollectionResponseSchema,
  MicrosoftGraphScopedRoleMembershipSchema,
} from '../components'

const t = initTRPC.create()

export const scopedRoleMembershipsRouter = t.router({
  getScopedRoleMemberships: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'administrativeUnitId' | 'administrativeUnitId desc' | 'roleId' | 'roleId desc' | 'roleMemberInfo' | 'roleMemberInfo desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'administrativeUnitId' | 'roleId' | 'roleMemberInfo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScopedRoleMemberships: t.procedure
    .input(MicrosoftGraphScopedRoleMembershipSchema)
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopedRoleMembershipsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      type({
        'scopedRoleMembership-id': 'string',
        '$select?': type("'id' | 'administrativeUnitId' | 'roleId' | 'roleMemberInfo'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(type({ 'scopedRoleMembership-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      type({ 'scopedRoleMembership-id': 'string', body: MicrosoftGraphScopedRoleMembershipSchema }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
