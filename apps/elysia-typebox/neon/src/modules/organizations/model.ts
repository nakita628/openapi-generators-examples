import { t, type UnwrapSchema } from 'elysia'
import { OrgApiKeysListResponseItemSchema } from '../../components/schemas'

export const OrganizationsModel = {
  getOrganizationParams: t.Object({ org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  listOrgApiKeysParams: t.Object({ org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  listOrgApiKeysResponse200: t.Array(OrgApiKeysListResponseItemSchema, {
    example: [
      {
        id: 165432,
        name: 'orgkey_1',
        created_at: '2022-11-15T20:13:35Z',
        created_by: {
          id: '629982cc-de05-43db-ae16-28f2399c4910',
          name: 'John Smith',
          image: 'http://link.to.image',
        },
        last_used_at: '2022-11-15T20:22:51Z',
        last_used_from_addr: '192.0.2.255',
      },
      {
        id: 165433,
        name: 'orgkey_2',
        created_at: '2022-11-15T20:12:36Z',
        created_by: {
          id: '629982cc-de05-43db-ae16-28f2399c4910',
          name: 'John Smith',
          image: 'http://link.to.image',
        },
        last_used_at: '2022-11-15T20:15:04Z',
        last_used_from_addr: '192.0.2.255',
      },
    ],
  }),
  createOrgApiKeyParams: t.Object({ org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  revokeOrgApiKeyParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    key_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getOrganizationMembersParams: t.Object({ org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  getOrganizationMemberParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    member_id: t.String({ format: 'uuid' }),
  }),
  removeOrganizationMemberParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    member_id: t.String({ format: 'uuid' }),
  }),
  updateOrganizationMemberParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    member_id: t.String({ format: 'uuid' }),
  }),
  getOrganizationInvitationsParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  createOrganizationInvitationsParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  listOrganizationVPCEndpointsParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    region_id: t.String(),
  }),
  getOrganizationVPCEndpointDetailsParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    region_id: t.String(),
    vpc_endpoint_id: t.String(),
  }),
  assignOrganizationVPCEndpointParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    region_id: t.String(),
    vpc_endpoint_id: t.String(),
  }),
  deleteOrganizationVPCEndpointParams: t.Object({
    org_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    region_id: t.String(),
    vpc_endpoint_id: t.String(),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
