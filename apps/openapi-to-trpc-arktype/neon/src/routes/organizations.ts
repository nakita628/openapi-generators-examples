import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  MemberRoleSchema,
  MemberSchema,
  OrgApiKeyCreateRequestSchema,
  OrgApiKeyCreateResponseSchema,
  OrgApiKeyRevokeResponseSchema,
  OrgApiKeysListResponseItemSchema,
  OrganizationInvitationsResponseSchema,
  OrganizationInviteCreateRequestSchema,
  OrganizationMembersResponseSchema,
  OrganizationSchema,
  VPCEndpointDetailsSchema,
  VPCEndpointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrgId: t.procedure
    .input(type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdApiKeys: t.procedure
    .input(type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(type(OrgApiKeysListResponseItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdApiKeys: t.procedure
    .input(
      type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), body: OrgApiKeyCreateRequestSchema }),
    )
    .output(OrgApiKeyCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdApiKeysKeyId: t.procedure
    .input(
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        key_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(OrgApiKeyRevokeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembers: t.procedure
    .input(type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(OrganizationMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdMembersMemberId: t.procedure
    .input(type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), member_id: 'string.uuid' }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdMembersMemberId: t.procedure
    .input(type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), member_id: 'string.uuid' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrgIdMembersMemberId: t.procedure
    .input(
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        member_id: 'string.uuid',
        role: MemberRoleSchema,
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdInvitations: t.procedure
    .input(type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(OrganizationInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdInvitations: t.procedure
    .input(
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        invitations: type(OrganizationInviteCreateRequestSchema).array(),
      }),
    )
    .output(OrganizationInvitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints: t.procedure
    .input(type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), region_id: 'string' }))
    .output(VPCEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        region_id: 'string',
        vpc_endpoint_id: 'string',
      }),
    )
    .output(VPCEndpointDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        region_id: 'string',
        vpc_endpoint_id: 'string',
        label: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        region_id: 'string',
        vpc_endpoint_id: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
