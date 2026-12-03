import { Elysia, t } from 'elysia'
import {
  ApiKeyCreateRequestSchema,
  ApiKeyCreateResponseSchema,
  ApiKeyCreatorDataSchema,
  ApiKeyRevokeResponseSchema,
  ApiKeysListResponseItemSchema,
  EmptyResponseSchema,
  ErrorCodeSchema,
  GeneralErrorSchema,
  InvitationSchema,
  MemberSchema,
  MemberRoleSchema,
  MemberUserInfoSchema,
  MemberWithUserSchema,
  OrgApiKeyCreateRequestSchema,
  OrgApiKeyCreateResponseSchema,
  OrgApiKeyRevokeResponseSchema,
  OrgApiKeysListResponseItemSchema,
  OrganizationSchema,
  OrganizationInvitationsResponseSchema,
  OrganizationInviteCreateRequestSchema,
  OrganizationInvitesCreateRequestSchema,
  OrganizationMemberUpdateRequestSchema,
  OrganizationMembersResponseSchema,
  VPCEndpointSchema,
  VPCEndpointAssignmentSchema,
  VPCEndpointDetailsSchema,
  VPCEndpointsResponseSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    ApiKeyCreateRequest: ApiKeyCreateRequestSchema,
    ApiKeyCreateResponse: ApiKeyCreateResponseSchema,
    ApiKeyCreatorData: ApiKeyCreatorDataSchema,
    ApiKeyRevokeResponse: ApiKeyRevokeResponseSchema,
    ApiKeysListResponseItem: ApiKeysListResponseItemSchema,
    EmptyResponse: EmptyResponseSchema,
    ErrorCode: ErrorCodeSchema,
    GeneralError: GeneralErrorSchema,
    Invitation: InvitationSchema,
    Member: MemberSchema,
    MemberRole: MemberRoleSchema,
    MemberUserInfo: MemberUserInfoSchema,
    MemberWithUser: MemberWithUserSchema,
    OrgApiKeyCreateRequest: OrgApiKeyCreateRequestSchema,
    OrgApiKeyCreateResponse: OrgApiKeyCreateResponseSchema,
    OrgApiKeyRevokeResponse: OrgApiKeyRevokeResponseSchema,
    OrgApiKeysListResponseItem: OrgApiKeysListResponseItemSchema,
    Organization: OrganizationSchema,
    OrganizationInvitationsResponse: OrganizationInvitationsResponseSchema,
    OrganizationInviteCreateRequest: OrganizationInviteCreateRequestSchema,
    OrganizationInvitesCreateRequest: OrganizationInvitesCreateRequestSchema,
    OrganizationMemberUpdateRequest: OrganizationMemberUpdateRequestSchema,
    OrganizationMembersResponse: OrganizationMembersResponseSchema,
    VPCEndpoint: VPCEndpointSchema,
    VPCEndpointAssignment: VPCEndpointAssignmentSchema,
    VPCEndpointDetails: VPCEndpointDetailsSchema,
    VPCEndpointsResponse: VPCEndpointsResponseSchema,
  })
  .get('/organizations/:org_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationParams,
    response: { 200: 'Organization', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization details',
      description: 'Retrieves information about the specified organization.\n',
      operationId: 'getOrganization',
    },
  })
  .get('/organizations/:org_id/api_keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrgApiKeysParams,
    response: { 200: OrganizationsModel.listOrgApiKeysResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get a list of organization API keys',
      description:
        'Retrieves the API keys for the specified organization.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      operationId: 'listOrgApiKeys',
    },
  })
  .post('/organizations/:org_id/api_keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrgApiKeyParams,
    body: 'OrgApiKeyCreateRequest',
    response: { 200: 'OrgApiKeyCreateResponse', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Create an organization API key',
      description:
        'Creates an API key for the specified organization.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      operationId: 'createOrgApiKey',
    },
  })
  .delete('/organizations/:org_id/api_keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.revokeOrgApiKeyParams,
    response: { 200: 'OrgApiKeyRevokeResponse', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Revoke an organization API key',
      description:
        'Revokes the specified organization API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for an organization.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      operationId: 'revokeOrgApiKey',
    },
  })
  .get('/organizations/:org_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationMembersParams,
    response: { 200: 'OrganizationMembersResponse', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization members details',
      description: 'Retrieves information about the specified organization members.\n',
      operationId: 'getOrganizationMembers',
    },
  })
  .get('/organizations/:org_id/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationMemberParams,
    response: { 200: 'Member', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization member details',
      description: 'Retrieves information about the specified organization member.\n',
      operationId: 'getOrganizationMember',
    },
  })
  .delete('/organizations/:org_id/members/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.removeOrganizationMemberParams,
    response: { 200: 'EmptyResponse', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove member from the organization',
      description:
        'Remove member from the organization.\nOnly an admin of the organization can perform this action.\nIf another admin is being removed, it will not be allows in case it is the only admin left in the organization.\n',
      operationId: 'removeOrganizationMember',
    },
  })
  .patch('/organizations/:org_id/members/:member_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationMemberParams,
    body: 'OrganizationMemberUpdateRequest',
    response: { 200: 'Member', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Update the role for an organization member',
      description: 'Only an admin can perform this action.\n',
      operationId: 'updateOrganizationMember',
    },
  })
  .get('/organizations/:org_id/invitations', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationInvitationsParams,
    response: { 200: 'OrganizationInvitationsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get organization invitation details',
      description:
        'Retrieves information about extended invitations for the specified organization\n',
      operationId: 'getOrganizationInvitations',
    },
  })
  .post('/organizations/:org_id/invitations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationInvitationsParams,
    body: 'OrganizationInvitesCreateRequest',
    response: { 200: 'OrganizationInvitationsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Create organization invitations',
      description:
        "Creates invitations for a specific organization.\nIf the invited user has an existing account, they automatically join as a member.\nIf they don't yet have an account, they are invited to create one, after which they become a member.\nEach invited user receives an email notification.\n",
      operationId: 'createOrganizationInvitations',
    },
  })
  .get('/organizations/:org_id/vpc/region/:region_id/vpc_endpoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationVPCEndpointsParams,
    response: { 200: 'VPCEndpointsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Organizations'],
      summary: 'Get the list of VPC endpoints',
      description:
        'Retrieves the list of VPC endpoints for the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      operationId: 'listOrganizationVPCEndpoints',
    },
  })
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.getOrganizationVPCEndpointDetailsParams,
      response: { 200: 'VPCEndpointDetails', default: 'GeneralError' },
      detail: {
        tags: ['Organizations'],
        summary: 'Retrieve the state of a VPC endpoint configuration',
        description:
          'Retrieves detailed information about the VPC endpoint.\nThis endpoint is under active development and its semantics may change in the future.\n',
        operationId: 'getOrganizationVPCEndpointDetails',
      },
    },
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.assignOrganizationVPCEndpointParams,
      body: 'VPCEndpointAssignment',
      response: { 200: t.Void(), default: 'GeneralError' },
      detail: {
        tags: ['Organizations'],
        summary: 'Assign or update a VPC endpoint',
        description:
          'Assigns the specified VPC endpoint to the specified organization\nor updates the existing assignment.\nThis endpoint is under active development and its semantics may change in the future.\n',
        operationId: 'assignOrganizationVPCEndpoint',
      },
    },
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.deleteOrganizationVPCEndpointParams,
      response: { 200: t.Void(), default: 'GeneralError' },
      detail: {
        tags: ['Organizations'],
        summary: 'Delete a VPC endpoint',
        description:
          'Deletes the specified VPC endpoint from the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
        operationId: 'deleteOrganizationVPCEndpoint',
      },
    },
  )
