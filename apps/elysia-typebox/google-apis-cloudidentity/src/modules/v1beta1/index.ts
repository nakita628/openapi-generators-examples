import { Elysia } from 'elysia'
import {
  AddIdpCredentialRequestSchema,
  AndroidAttributesSchema,
  CertificateAttributesSchema,
  CertificateTemplateSchema,
  CheckTransitiveMembershipResponseSchema,
  CreateDeviceRequestSchema,
  DeviceSchema,
  DeviceUserSchema,
  DsaPublicKeyInfoSchema,
  DynamicGroupMetadataSchema,
  DynamicGroupQuerySchema,
  DynamicGroupStatusSchema,
  EndpointVerificationSpecificAttributesSchema,
  EntityKeySchema,
  ExpiryDetailSchema,
  GroupSchema,
  GroupRelationSchema,
  IdpCredentialSchema,
  InboundSamlSsoProfileSchema,
  InboundSsoAssignmentSchema,
  ListDeviceUsersResponseSchema,
  ListDevicesResponseSchema,
  ListGroupsResponseSchema,
  ListIdpCredentialsResponseSchema,
  ListInboundSamlSsoProfilesResponseSchema,
  ListInboundSsoAssignmentsResponseSchema,
  ListOrgMembershipsResponseSchema,
  ListUserInvitationsResponseSchema,
  LookupGroupNameResponseSchema,
  LookupMembershipNameResponseSchema,
  MemberRelationSchema,
  MembershipSchema,
  MembershipRelationSchema,
  MembershipRoleSchema,
  MembershipRoleRestrictionEvaluationSchema,
  OperationSchema,
  OrgMembershipSchema,
  PosixGroupSchema,
  RestrictionEvaluationsSchema,
  RsaPublicKeyInfoSchema,
  SamlIdpConfigSchema,
  SamlSpConfigSchema,
  SamlSsoInfoSchema,
  SearchDirectGroupsResponseSchema,
  SearchGroupsResponseSchema,
  SearchTransitiveGroupsResponseSchema,
  SearchTransitiveMembershipsResponseSchema,
  SignInBehaviorSchema,
  StatusSchema,
  TransitiveMembershipRoleSchema,
  UserInvitationSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AddIdpCredentialRequest: AddIdpCredentialRequestSchema,
    AndroidAttributes: AndroidAttributesSchema,
    CertificateAttributes: CertificateAttributesSchema,
    CertificateTemplate: CertificateTemplateSchema,
    CheckTransitiveMembershipResponse: CheckTransitiveMembershipResponseSchema,
    CreateDeviceRequest: CreateDeviceRequestSchema,
    Device: DeviceSchema,
    DeviceUser: DeviceUserSchema,
    DsaPublicKeyInfo: DsaPublicKeyInfoSchema,
    DynamicGroupMetadata: DynamicGroupMetadataSchema,
    DynamicGroupQuery: DynamicGroupQuerySchema,
    DynamicGroupStatus: DynamicGroupStatusSchema,
    EndpointVerificationSpecificAttributes: EndpointVerificationSpecificAttributesSchema,
    EntityKey: EntityKeySchema,
    ExpiryDetail: ExpiryDetailSchema,
    Group: GroupSchema,
    GroupRelation: GroupRelationSchema,
    IdpCredential: IdpCredentialSchema,
    InboundSamlSsoProfile: InboundSamlSsoProfileSchema,
    InboundSsoAssignment: InboundSsoAssignmentSchema,
    ListDeviceUsersResponse: ListDeviceUsersResponseSchema,
    ListDevicesResponse: ListDevicesResponseSchema,
    ListGroupsResponse: ListGroupsResponseSchema,
    ListIdpCredentialsResponse: ListIdpCredentialsResponseSchema,
    ListInboundSamlSsoProfilesResponse: ListInboundSamlSsoProfilesResponseSchema,
    ListInboundSsoAssignmentsResponse: ListInboundSsoAssignmentsResponseSchema,
    ListOrgMembershipsResponse: ListOrgMembershipsResponseSchema,
    ListUserInvitationsResponse: ListUserInvitationsResponseSchema,
    LookupGroupNameResponse: LookupGroupNameResponseSchema,
    LookupMembershipNameResponse: LookupMembershipNameResponseSchema,
    MemberRelation: MemberRelationSchema,
    Membership: MembershipSchema,
    MembershipRelation: MembershipRelationSchema,
    MembershipRole: MembershipRoleSchema,
    MembershipRoleRestrictionEvaluation: MembershipRoleRestrictionEvaluationSchema,
    Operation: OperationSchema,
    OrgMembership: OrgMembershipSchema,
    PosixGroup: PosixGroupSchema,
    RestrictionEvaluations: RestrictionEvaluationsSchema,
    RsaPublicKeyInfo: RsaPublicKeyInfoSchema,
    SamlIdpConfig: SamlIdpConfigSchema,
    SamlSpConfig: SamlSpConfigSchema,
    SamlSsoInfo: SamlSsoInfoSchema,
    SearchDirectGroupsResponse: SearchDirectGroupsResponseSchema,
    SearchGroupsResponse: SearchGroupsResponseSchema,
    SearchTransitiveGroupsResponse: SearchTransitiveGroupsResponseSchema,
    SearchTransitiveMembershipsResponse: SearchTransitiveMembershipsResponseSchema,
    SignInBehavior: SignInBehaviorSchema,
    Status: StatusSchema,
    TransitiveMembershipRole: TransitiveMembershipRoleSchema,
    UserInvitation: UserInvitationSchema,
  })
  .get('/v1beta1/devices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityDevicesListQuery,
    response: { 200: 'ListDevicesResponse' },
    detail: {
      tags: ['devices'],
      description: 'Lists/Searches devices.',
      operationId: 'cloudidentity.devices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.devices'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.devices'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.devices.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.devices.readonly'],
        },
      ],
    },
  })
  .post('/v1beta1/devices', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityDevicesCreateQuery,
    body: 'CreateDeviceRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['devices'],
      description:
        'Creates a device. Only company-owned device may be created. **Note**: This method is available only to customers who have one of the following SKUs: Enterprise Standard, Enterprise Plus, Enterprise for Education, and Cloud Identity Premium',
      operationId: 'cloudidentity.devices.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.devices'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.devices'],
        },
      ],
    },
  })
  .get('/v1beta1/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityGroupsListQuery,
    response: { 200: 'ListGroupsResponse' },
    detail: {
      tags: ['groups'],
      description: 'Lists the `Group` resources under a customer or namespace.',
      operationId: 'cloudidentity.groups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/groups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityGroupsCreateQuery,
    body: 'Group',
    response: { 200: 'Operation' },
    detail: {
      tags: ['groups'],
      description: 'Creates a `Group`.',
      operationId: 'cloudidentity.groups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/groups:lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityGroupsLookupQuery,
    response: { 200: 'LookupGroupNameResponse' },
    detail: {
      tags: ['groups'],
      description:
        'Looks up the [resource name](https://cloud.google.com/apis/design/resource_names) of a `Group` by its `EntityKey`.',
      operationId: 'cloudidentity.groups.lookup',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/groups:search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityGroupsSearchQuery,
    response: { 200: 'SearchGroupsResponse' },
    detail: {
      tags: ['groups'],
      description: 'Searches for `Group` resources matching a specified query.',
      operationId: 'cloudidentity.groups.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/inboundSamlSsoProfiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityInboundSamlSsoProfilesListQuery,
    response: { 200: 'ListInboundSamlSsoProfilesResponse' },
    detail: {
      tags: ['inboundSamlSsoProfiles'],
      description: 'Lists InboundSamlSsoProfiles for a customer.',
      operationId: 'cloudidentity.inboundSamlSsoProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/inboundSamlSsoProfiles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityInboundSamlSsoProfilesCreateQuery,
    body: 'InboundSamlSsoProfile',
    response: { 200: 'Operation' },
    detail: {
      tags: ['inboundSamlSsoProfiles'],
      description: 'Creates an InboundSamlSsoProfile for a customer.',
      operationId: 'cloudidentity.inboundSamlSsoProfiles.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/inboundSsoAssignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityInboundSsoAssignmentsListQuery,
    response: { 200: 'ListInboundSsoAssignmentsResponse' },
    detail: {
      tags: ['inboundSsoAssignments'],
      description: 'Lists the InboundSsoAssignments for a `Customer`.',
      operationId: 'cloudidentity.inboundSsoAssignments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/inboundSsoAssignments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudidentityInboundSsoAssignmentsCreateQuery,
    body: 'InboundSsoAssignment',
    response: { 200: 'Operation' },
    detail: {
      tags: ['inboundSsoAssignments'],
      description:
        'Creates an InboundSsoAssignment for users and devices in a `Customer` under a given `Group` or `OrgUnit`.',
      operationId: 'cloudidentity.inboundSsoAssignments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityInboundSsoAssignmentsGetParams,
    query: V1beta1Model.cloudidentityInboundSsoAssignmentsGetQuery,
    response: { 200: 'InboundSsoAssignment' },
    detail: {
      tags: ['inboundSsoAssignments'],
      description: 'Gets an InboundSsoAssignment.',
      operationId: 'cloudidentity.inboundSsoAssignments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityInboundSsoAssignmentsDeleteParams,
    query: V1beta1Model.cloudidentityInboundSsoAssignmentsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['inboundSsoAssignments'],
      description:
        'Deletes an InboundSsoAssignment. To disable SSO, Create (or Update) an assignment that has `sso_mode` == `SSO_OFF`.',
      operationId: 'cloudidentity.inboundSsoAssignments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityInboundSsoAssignmentsPatchParams,
    query: V1beta1Model.cloudidentityInboundSsoAssignmentsPatchQuery,
    body: 'InboundSsoAssignment',
    response: { 200: 'Operation' },
    detail: {
      tags: ['inboundSsoAssignments'],
      description:
        'Updates an InboundSsoAssignment. The body of this request is the `inbound_sso_assignment` field and the `update_mask` is relative to that. For example: a PATCH to `/v1beta1/inboundSsoAssignments/0abcdefg1234567&update_mask=rank` with a body of `{ "rank": 1 }` moves that (presumably group-targeted) SSO assignment to the highest priority and shifts any other group-targeted assignments down in priority.',
      operationId: 'cloudidentity.inboundSsoAssignments.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/deviceUsers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityDevicesDeviceUsersListParams,
    query: V1beta1Model.cloudidentityDevicesDeviceUsersListQuery,
    response: { 200: 'ListDeviceUsersResponse' },
    detail: {
      tags: ['devices'],
      description: 'Lists/Searches DeviceUsers.',
      operationId: 'cloudidentity.devices.deviceUsers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.devices'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.devices'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.devices.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.devices.readonly'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/idpCredentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityInboundSamlSsoProfilesIdpCredentialsListParams,
    query: V1beta1Model.cloudidentityInboundSamlSsoProfilesIdpCredentialsListQuery,
    response: { 200: 'ListIdpCredentialsResponse' },
    detail: {
      tags: ['inboundSamlSsoProfiles'],
      description: 'Returns a list of IdpCredentials in an InboundSamlSsoProfile.',
      operationId: 'cloudidentity.inboundSamlSsoProfiles.idpCredentials.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/idpCredentials:add', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityInboundSamlSsoProfilesIdpCredentialsAddParams,
    query: V1beta1Model.cloudidentityInboundSamlSsoProfilesIdpCredentialsAddQuery,
    body: 'AddIdpCredentialRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['inboundSamlSsoProfiles'],
      description: 'Adds an IdpCredential. Up to 2 credentials are allowed.',
      operationId: 'cloudidentity.inboundSamlSsoProfiles.idpCredentials.add',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityOrgUnitsMembershipsListParams,
    query: V1beta1Model.cloudidentityOrgUnitsMembershipsListQuery,
    response: { 200: 'ListOrgMembershipsResponse' },
    detail: {
      tags: ['orgUnits'],
      description:
        "List OrgMembership resources in an OrgUnit treated as 'parent'. Parent format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits)",
      operationId: 'cloudidentity.orgUnits.memberships.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/memberships', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityGroupsMembershipsCreateParams,
    query: V1beta1Model.cloudidentityGroupsMembershipsCreateQuery,
    body: 'Membership',
    response: { 200: 'Operation' },
    detail: {
      tags: ['groups'],
      description: 'Creates a `Membership`.',
      operationId: 'cloudidentity.groups.memberships.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships:checkTransitiveMembership', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityGroupsMembershipsCheckTransitiveMembershipParams,
    query: V1beta1Model.cloudidentityGroupsMembershipsCheckTransitiveMembershipQuery,
    response: { 200: 'CheckTransitiveMembershipResponse' },
    detail: {
      tags: ['groups'],
      description:
        'Check a potential member for membership in a group. **Note:** This feature is only available to Google Workspace Enterprise Standard, Enterprise Plus, and Enterprise for Education; and Cloud Identity Premium accounts. A member has membership to a group as long as there is a single viewable transitive membership between the group and the member. The actor must have view permissions to at least one transitive membership between the member and group.',
      operationId: 'cloudidentity.groups.memberships.checkTransitiveMembership',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships:getMembershipGraph', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityGroupsMembershipsGetMembershipGraphParams,
    query: V1beta1Model.cloudidentityGroupsMembershipsGetMembershipGraphQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['groups'],
      description:
        'Get a membership graph of just a member or both a member and a group. **Note:** This feature is only available to Google Workspace Enterprise Standard, Enterprise Plus, and Enterprise for Education; and Cloud Identity Premium accounts. Given a member, the response will contain all membership paths from the member. Given both a group and a member, the response will contain all membership paths between the group and the member.',
      operationId: 'cloudidentity.groups.memberships.getMembershipGraph',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships:lookup', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityGroupsMembershipsLookupParams,
    query: V1beta1Model.cloudidentityGroupsMembershipsLookupQuery,
    response: { 200: 'LookupMembershipNameResponse' },
    detail: {
      tags: ['groups'],
      description:
        'Looks up the [resource name](https://cloud.google.com/apis/design/resource_names) of a `Membership` by its `EntityKey`.',
      operationId: 'cloudidentity.groups.memberships.lookup',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships:searchDirectGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityGroupsMembershipsSearchDirectGroupsParams,
    query: V1beta1Model.cloudidentityGroupsMembershipsSearchDirectGroupsQuery,
    response: { 200: 'SearchDirectGroupsResponse' },
    detail: {
      tags: ['groups'],
      description: 'Searches direct groups of a member.',
      operationId: 'cloudidentity.groups.memberships.searchDirectGroups',
    },
  })
  .get('/v1beta1/:parent/memberships:searchTransitiveGroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityGroupsMembershipsSearchTransitiveGroupsParams,
    query: V1beta1Model.cloudidentityGroupsMembershipsSearchTransitiveGroupsQuery,
    response: { 200: 'SearchTransitiveGroupsResponse' },
    detail: {
      tags: ['groups'],
      description:
        'Search transitive groups of a member. **Note:** This feature is only available to Google Workspace Enterprise Standard, Enterprise Plus, and Enterprise for Education; and Cloud Identity Premium accounts. A transitive group is any group that has a direct or indirect membership to the member. Actor must have view permissions all transitive groups.',
      operationId: 'cloudidentity.groups.memberships.searchTransitiveGroups',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/memberships:searchTransitiveMemberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityGroupsMembershipsSearchTransitiveMembershipsParams,
    query: V1beta1Model.cloudidentityGroupsMembershipsSearchTransitiveMembershipsQuery,
    response: { 200: 'SearchTransitiveMembershipsResponse' },
    detail: {
      tags: ['groups'],
      description:
        'Search transitive memberships of a group. **Note:** This feature is only available to Google Workspace Enterprise Standard, Enterprise Plus, and Enterprise for Education; and Cloud Identity Premium accounts. A transitive membership is any direct or indirect membership of a group. Actor must have view permissions to all transitive memberships.',
      operationId: 'cloudidentity.groups.memberships.searchTransitiveMemberships',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-identity.groups.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/userinvitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudidentityCustomersUserinvitationsListParams,
    query: V1beta1Model.cloudidentityCustomersUserinvitationsListQuery,
    response: { 200: 'ListUserInvitationsResponse' },
    detail: {
      tags: ['customers'],
      description:
        "Retrieves a list of UserInvitation resources. **Note:** New consumer accounts with the customer's verified domain created within the previous 48 hours will not appear in the result. This delay also applies to newly-verified domains.",
      operationId: 'cloudidentity.customers.userinvitations.list',
    },
  })
