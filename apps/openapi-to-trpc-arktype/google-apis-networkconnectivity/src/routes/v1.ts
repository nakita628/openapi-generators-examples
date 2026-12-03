import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  LinkedInterconnectAttachmentsSchema,
  LinkedRouterApplianceInstancesSchema,
  LinkedVpnTunnelsSchema,
  ListHubsResponseSchema,
  ListInternalRangesResponseSchema,
  ListLocationsResponseSchema,
  ListSpokesResponseSchema,
  PolicySchema,
  RoutingVPCSchema,
  SpokeSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(SpokeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'requestId?': 'string',
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'requestId?': 'string',
        'updateMask?': 'string',
        'createTime?': type('string').describe('Output only. The time the spoke was created.'),
        'description?': type('string').describe('An optional description of the spoke.'),
        'hub?': type('string').describe(
          'Immutable. The name of the hub that this spoke is attached to.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional labels in key:value format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).',
        ),
        'linkedInterconnectAttachments?': LinkedInterconnectAttachmentsSchema.describe(
          'VLAN attachments that are associated with the spoke.',
        ),
        'linkedRouterApplianceInstances?': LinkedRouterApplianceInstancesSchema.describe(
          'Router appliance instances that are associated with the spoke.',
        ),
        'linkedVpnTunnels?': LinkedVpnTunnelsSchema.describe(
          'VPN tunnels that are associated with the spoke.',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'",
        ).describe('Output only. The current lifecycle state of this spoke.'),
        'uniqueId?': type('string').describe(
          'Output only. The Google-generated UUID for the spoke. This value is unique across all spoke resources. If a spoke is deleted and another with the same name is created, the new spoke is assigned a different unique_id.',
        ),
        'updateTime?': type('string').describe('Output only. The time the spoke was last updated.'),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLocations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentHubs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListHubsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentHubs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'hubId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe('Output only. The time the hub was created.'),
        'description?': type('string').describe('An optional description of the hub.'),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional labels in key:value format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).',
        ),
        'name?': type('string').describe(
          'Immutable. The name of the hub. Hub names must be unique. They use the following form: `projects/{project_number}/locations/global/hubs/{hub_id}`',
        ),
        'routingVpcs?': type(RoutingVPCSchema)
          .array()
          .describe(
            "The VPC networks associated with this hub's spokes. This field is read-only. Network Connectivity Center automatically populates it based on the set of spokes attached to the hub.",
          ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'",
        ).describe('Output only. The current lifecycle state of this hub.'),
        'uniqueId?': type('string').describe(
          'Output only. The Google-generated UUID for the hub. This value is unique across all hub resources. If a hub is deleted and another with the same name is created, the new hub is assigned a different unique_id.',
        ),
        'updateTime?': type('string').describe('Output only. The time the hub was last updated.'),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentInternalRanges: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListInternalRangesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInternalRanges: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'internalRangeId?': 'string',
        'requestId?': 'string',
        'createTime?': type('string').describe('Time when the internal range was created.'),
        'description?': type('string').describe('A description of this resource.'),
        'ipCidrRange?': type('string').describe('The IP range that this internal range defines.'),
        'labels?': type({ '[string]': 'string' }).describe('User-defined labels.'),
        'name?': type('string').describe(
          'Immutable. The name of an internal range. Format: projects/{project}/locations/{location}/internalRanges/{internal_range} See: https://google.aip.dev/122#fields-representing-resource-names',
        ),
        'network?': type('string').describe(
          'The URL or resource ID of the network in which to reserve the internal range. The network cannot be deleted if there are any reserved internal ranges referring to it. Legacy networks are not supported. This can only be specified for a global internal address. Example: - URL: /compute/v1/projects/{project}/global/networks/{resourceId} - ID: network123',
        ),
        'overlaps?': type("'OVERLAP_UNSPECIFIED' | 'OVERLAP_ROUTE_RANGE'")
          .array()
          .describe(
            'Optional. Types of resources that are allowed to overlap with the current internal range.',
          ),
        'peering?': type("'PEERING_UNSPECIFIED' | 'FOR_SELF' | 'FOR_PEER' | 'NOT_SHARED'").describe(
          'The type of peering set for this internal range.',
        ),
        'prefixLength?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'An alternate to ip_cidr_range. Can be set when trying to create a reservation that automatically finds a free range of the given size. If both ip_cidr_range and prefix_length are set, there is an error if the range sizes do not match. Can also be used during updates to change the range size.',
        ),
        'targetCidrRange?': type('string[]').describe(
          'Optional. Can be set to narrow down or pick a different address space while searching for a free range. If not set, defaults to the "10.0.0.0/8" address space. This can be used to search in other rfc-1918 address spaces like "172.16.0.0/12" and "192.168.0.0/16" or non-rfc-1918 address spaces used in the VPC.',
        ),
        'updateTime?': type('string').describe('Time when the internal range was updated.'),
        'usage?': type("'USAGE_UNSPECIFIED' | 'FOR_VPC' | 'EXTERNAL_TO_VPC'").describe(
          'The type of usage set for this InternalRange.',
        ),
        'users?': type('string[]').describe(
          'Output only. The list of resources that refer to this internal range. Resources that use the internal range for their range allocation are referred to as users of the range. Other resources mark themselves as users while doing so by creating a reference to this internal range. Having a user, based on this reference, prevents deletion of the internal range referred to. Can be empty.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSpokes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListSpokesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSpokes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requestId?': 'string',
        'spokeId?': 'string',
        'createTime?': type('string').describe('Output only. The time the spoke was created.'),
        'description?': type('string').describe('An optional description of the spoke.'),
        'hub?': type('string').describe(
          'Immutable. The name of the hub that this spoke is attached to.',
        ),
        'labels?': type({ '[string]': 'string' }).describe(
          'Optional labels in key:value format. For more information about labels, see [Requirements for labels](https://cloud.google.com/resource-manager/docs/creating-managing-labels#requirements).',
        ),
        'linkedInterconnectAttachments?': LinkedInterconnectAttachmentsSchema.describe(
          'VLAN attachments that are associated with the spoke.',
        ),
        'linkedRouterApplianceInstances?': LinkedRouterApplianceInstancesSchema.describe(
          'Router appliance instances that are associated with the spoke.',
        ),
        'linkedVpnTunnels?': LinkedVpnTunnelsSchema.describe(
          'VPN tunnels that are associated with the spoke.',
        ),
        'name?': type('string').describe(
          'Immutable. The name of the spoke. Spoke names must be unique. They use the following form: `projects/{project_number}/locations/{region}/spokes/{spoke_id}`',
        ),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'CREATING' | 'ACTIVE' | 'DELETING' | 'UPDATING'",
        ).describe('Output only. The current lifecycle state of this spoke.'),
        'uniqueId?': type('string').describe(
          'Output only. The Google-generated UUID for the spoke. This value is unique across all spoke resources. If a spoke is deleted and another with the same name is created, the new spoke is assigned a different unique_id.',
        ),
        'updateTime?': type('string').describe('Output only. The time the spoke was last updated.'),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'options.requestedPolicyVersion?': 'number.integer',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'policy?': PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
