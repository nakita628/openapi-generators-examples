import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangeSchema,
  ChangesListResponseSchema,
  DnsKeySchema,
  DnsKeysListResponseSchema,
  GoogleIamV1GetPolicyOptionsSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  ManagedZoneCloudLoggingConfigSchema,
  ManagedZoneDnsSecConfigSchema,
  ManagedZoneForwardingConfigSchema,
  ManagedZoneOperationsListResponseSchema,
  ManagedZonePeeringConfigSchema,
  ManagedZonePrivateVisibilityConfigSchema,
  ManagedZoneReverseLookupConfigSchema,
  ManagedZoneSchema,
  ManagedZoneServiceDirectoryConfigSchema,
  ManagedZonesListResponseSchema,
  OperationSchema,
  PoliciesListResponseSchema,
  PoliciesPatchResponseSchema,
  PoliciesUpdateResponseSchema,
  PolicyAlternativeNameServerConfigSchema,
  PolicyNetworkSchema,
  PolicySchema,
  ProjectSchema,
  RRSetRoutingPolicySchema,
  ResourceRecordSetSchema,
  ResourceRecordSetsListResponseSchema,
  ResponsePoliciesListResponseSchema,
  ResponsePoliciesPatchResponseSchema,
  ResponsePoliciesUpdateResponseSchema,
  ResponsePolicyGKEClusterSchema,
  ResponsePolicyNetworkSchema,
  ResponsePolicyRuleLocalDataSchema,
  ResponsePolicyRuleSchema,
  ResponsePolicyRulesListResponseSchema,
  ResponsePolicyRulesPatchResponseSchema,
  ResponsePolicyRulesUpdateResponseSchema,
  ResponsePolicySchema,
} from '../components'

const t = initTRPC.create()

export const dnsRouter = t.router({
  getDnsV2ProjectsProjectLocationsLocation: t.procedure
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
        project: 'string',
        location: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
        project: 'string',
        location: 'string',
        'dnsName?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ManagedZonesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZones: t.procedure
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
        project: 'string',
        location: 'string',
        'clientOperationId?': 'string',
        'cloudLoggingConfig?': ManagedZoneCloudLoggingConfigSchema,
        'creationTime?': type('string').describe(
          'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
        ),
        'description?': type('string').describe(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
        ),
        'dnsName?': type('string').describe(
          'The DNS name of this managed zone, for instance "example.com.".',
        ),
        'dnssecConfig?': ManagedZoneDnsSecConfigSchema.describe('DNSSEC configuration.'),
        'forwardingConfig?': ManagedZoneForwardingConfigSchema.describe(
          'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
        ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only)',
        ),
        'kind?': 'string',
        'labels?': type({ '[string]': 'string' }).describe('User labels.'),
        'name?': type('string').describe(
          'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
        ),
        'nameServerSet?': type('string').describe(
          'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
        ),
        'nameServers?': type('string[]').describe(
          'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
        ),
        'peeringConfig?': ManagedZonePeeringConfigSchema.describe(
          'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
        ),
        'privateVisibilityConfig?': ManagedZonePrivateVisibilityConfigSchema.describe(
          'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
        ),
        'reverseLookupConfig?': ManagedZoneReverseLookupConfigSchema.describe(
          'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
        ),
        'serviceDirectoryConfig?': ManagedZoneServiceDirectoryConfigSchema.describe(
          'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
        ),
        'visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
          "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
        ),
      }),
    )
    .output(ManagedZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .output(ManagedZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'clientOperationId?': 'string',
        'cloudLoggingConfig?': ManagedZoneCloudLoggingConfigSchema,
        'creationTime?': type('string').describe(
          'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
        ),
        'description?': type('string').describe(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
        ),
        'dnsName?': type('string').describe(
          'The DNS name of this managed zone, for instance "example.com.".',
        ),
        'dnssecConfig?': ManagedZoneDnsSecConfigSchema.describe('DNSSEC configuration.'),
        'forwardingConfig?': ManagedZoneForwardingConfigSchema.describe(
          'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
        ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only)',
        ),
        'kind?': 'string',
        'labels?': type({ '[string]': 'string' }).describe('User labels.'),
        'name?': type('string').describe(
          'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
        ),
        'nameServerSet?': type('string').describe(
          'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
        ),
        'nameServers?': type('string[]').describe(
          'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
        ),
        'peeringConfig?': ManagedZonePeeringConfigSchema.describe(
          'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
        ),
        'privateVisibilityConfig?': ManagedZonePrivateVisibilityConfigSchema.describe(
          'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
        ),
        'reverseLookupConfig?': ManagedZoneReverseLookupConfigSchema.describe(
          'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
        ),
        'serviceDirectoryConfig?': ManagedZoneServiceDirectoryConfigSchema.describe(
          'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
        ),
        'visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
          "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZone: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'clientOperationId?': 'string',
        'cloudLoggingConfig?': ManagedZoneCloudLoggingConfigSchema,
        'creationTime?': type('string').describe(
          'The time that this resource was created on the server. This is in RFC3339 text format. Output only.',
        ),
        'description?': type('string').describe(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the managed zone's function.",
        ),
        'dnsName?': type('string').describe(
          'The DNS name of this managed zone, for instance "example.com.".',
        ),
        'dnssecConfig?': ManagedZoneDnsSecConfigSchema.describe('DNSSEC configuration.'),
        'forwardingConfig?': ManagedZoneForwardingConfigSchema.describe(
          'The presence for this field indicates that outbound forwarding is enabled for this zone. The value of this field contains the set of destinations to forward to.',
        ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only)',
        ),
        'kind?': 'string',
        'labels?': type({ '[string]': 'string' }).describe('User labels.'),
        'name?': type('string').describe(
          'User assigned name for this resource. Must be unique within the project. The name must be 1-63 characters long, must begin with a letter, end with a letter or digit, and only contain lowercase letters, digits or dashes.',
        ),
        'nameServerSet?': type('string').describe(
          'Optionally specifies the NameServerSet for this ManagedZone. A NameServerSet is a set of DNS name servers that all host the same ManagedZones. Most users leave this field unset. If you need to use this field, contact your account team.',
        ),
        'nameServers?': type('string[]').describe(
          'Delegate your managed_zone to these virtual name servers; defined by the server (output only)',
        ),
        'peeringConfig?': ManagedZonePeeringConfigSchema.describe(
          'The presence of this field indicates that DNS Peering is enabled for this zone. The value of this field contains the network to peer with.',
        ),
        'privateVisibilityConfig?': ManagedZonePrivateVisibilityConfigSchema.describe(
          'For privately visible zones, the set of Virtual Private Cloud resources that the zone is visible from.',
        ),
        'reverseLookupConfig?': ManagedZoneReverseLookupConfigSchema.describe(
          'The presence of this field indicates that this is a managed reverse lookup zone and Cloud DNS resolves reverse lookup queries using automatically configured records for VPC resources. This only applies to networks listed under private_visibility_config.',
        ),
        'serviceDirectoryConfig?': ManagedZoneServiceDirectoryConfigSchema.describe(
          'This field links to the associated service directory namespace. Do not set this field for public zones or forwarding zones.',
        ),
        'visibility?': type("'PUBLIC' | 'PRIVATE'").describe(
          "The zone's visibility: public zones are exposed to the Internet, while private zones are visible only to Virtual Private Cloud resources.",
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'sortBy?': "'CHANGE_SEQUENCE'",
        'sortOrder?': 'string',
      }),
    )
    .output(ChangesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChanges: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'clientOperationId?': 'string',
        'additions?': type(ResourceRecordSetSchema)
          .array()
          .describe('Which ResourceRecordSets to add?'),
        'deletions?': type(ResourceRecordSetSchema)
          .array()
          .describe('Which ResourceRecordSets to remove? Must match existing data exactly.'),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only).',
        ),
        'isServing?': type('boolean').describe('If the DNS queries for the zone will be served.'),
        'kind?': 'string',
        'startTime?': type('string').describe(
          'The time that this operation was started by the server (output only). This is in RFC3339 text format.',
        ),
        'status?': type("'PENDING' | 'DONE'").describe(
          'Status of the operation (output only). A status of "done" means that the request to update the authoritative servers has been sent, but the servers might not be updated yet.',
        ),
      }),
    )
    .output(ChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneChangesChangeId: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        changeId: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .output(ChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeys: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'digestType?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(DnsKeysListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneDnsKeysDnsKeyId: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        dnsKeyId: 'string',
        'clientOperationId?': 'string',
        'digestType?': 'string',
      }),
    )
    .output(DnsKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperations: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
        'sortBy?': "'START_TIME' | 'ID'",
      }),
    )
    .output(ManagedZoneOperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneOperationsOperation: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        operation: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'maxResults?': 'number.integer',
        'name?': 'string',
        'pageToken?': 'string',
        'type?': 'string',
      }),
    )
    .output(ResourceRecordSetsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsets: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        'clientOperationId?': 'string',
        'kind?': 'string',
        'name?': type('string').describe('For example, www.example.com.'),
        'routingPolicy?': RRSetRoutingPolicySchema.describe(
          'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
        ),
        'rrdatas?': type('string[]').describe(
          'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
        ),
        'signatureRrdatas?': type('string[]').describe('As defined in RFC 4034 (section 3.2).'),
        'ttl?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
        ),
        'type?': type('string').describe(
          'The identifier of a supported record type. See the list of Supported DNS record types.',
        ),
      }),
    )
    .output(ResourceRecordSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        name: 'string',
        type: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .output(ResourceRecordSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        name: 'string',
        type: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationManagedZonesManagedZoneRrsetsNameType: t.procedure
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
        project: 'string',
        location: 'string',
        managedZone: 'string',
        name: 'string',
        type: 'string',
        'clientOperationId?': 'string',
        'kind?': 'string',
        'routingPolicy?': RRSetRoutingPolicySchema.describe(
          'Configures dynamic query responses based on either the geo location of the querying user or a weighted round robin based routing policy. A valid ResourceRecordSet contains only rrdata (for static resolution) or a routing_policy (for dynamic resolution).',
        ),
        'rrdatas?': type('string[]').describe(
          'As defined in RFC 1035 (section 5) and RFC 1034 (section 3.6.1) -- see examples.',
        ),
        'signatureRrdatas?': type('string[]').describe('As defined in RFC 4034 (section 3.2).'),
        'ttl?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of seconds that this ResourceRecordSet can be cached by resolvers.',
        ),
      }),
    )
    .output(ResourceRecordSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
        project: 'string',
        location: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(PoliciesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationPolicies: t.procedure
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
        project: 'string',
        location: 'string',
        'clientOperationId?': 'string',
        'alternativeNameServerConfig?': PolicyAlternativeNameServerConfigSchema.describe(
          'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
        ),
        'description?': type('string').describe(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
        ),
        'enableInboundForwarding?': type('boolean').describe(
          'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
        ),
        'enableLogging?': type('boolean').describe(
          'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
        ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only).',
        ),
        'kind?': 'string',
        'name?': type('string').describe('User-assigned name for this policy.'),
        'networks?': type(PolicyNetworkSchema)
          .array()
          .describe('List of network names specifying networks to which this policy is applied.'),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        project: 'string',
        location: 'string',
        policy: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .output(PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        project: 'string',
        location: 'string',
        policy: 'string',
        'clientOperationId?': 'string',
        'alternativeNameServerConfig?': PolicyAlternativeNameServerConfigSchema.describe(
          'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
        ),
        'description?': type('string').describe(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
        ),
        'enableInboundForwarding?': type('boolean').describe(
          'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
        ),
        'enableLogging?': type('boolean').describe(
          'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
        ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only).',
        ),
        'kind?': 'string',
        'name?': type('string').describe('User-assigned name for this policy.'),
        'networks?': type(PolicyNetworkSchema)
          .array()
          .describe('List of network names specifying networks to which this policy is applied.'),
      }),
    )
    .output(PoliciesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        project: 'string',
        location: 'string',
        policy: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationPoliciesPolicy: t.procedure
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
        project: 'string',
        location: 'string',
        policy: 'string',
        'clientOperationId?': 'string',
        'alternativeNameServerConfig?': PolicyAlternativeNameServerConfigSchema.describe(
          'Sets an alternative name server for the associated networks. When specified, all DNS queries are forwarded to a name server that you choose. Names such as .internal are not available when an alternative name server is specified.',
        ),
        'description?': type('string').describe(
          "A mutable string of at most 1024 characters associated with this resource for the user's convenience. Has no effect on the policy's function.",
        ),
        'enableInboundForwarding?': type('boolean').describe(
          'Allows networks bound to this policy to receive DNS queries sent by VMs or applications over VPN connections. When enabled, a virtual IP address is allocated from each of the subnetworks that are bound to this policy.',
        ),
        'enableLogging?': type('boolean').describe(
          'Controls whether logging is enabled for the networks bound to this policy. Defaults to no logging if not set.',
        ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only).',
        ),
        'kind?': 'string',
        'name?': type('string').describe('User-assigned name for this policy.'),
        'networks?': type(PolicyNetworkSchema)
          .array()
          .describe('List of network names specifying networks to which this policy is applied.'),
      }),
    )
    .output(PoliciesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
        project: 'string',
        location: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ResponsePoliciesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePolicies: t.procedure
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
        project: 'string',
        location: 'string',
        'clientOperationId?': 'string',
        'description?': type('string').describe(
          'User-provided description for this Response Policy.',
        ),
        'gkeClusters?': type(ResponsePolicyGKEClusterSchema)
          .array()
          .describe(
            'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only).',
        ),
        'kind?': 'string',
        'labels?': type({ '[string]': 'string' }).describe('User labels.'),
        'networks?': type(ResponsePolicyNetworkSchema)
          .array()
          .describe('List of network names specifying networks to which this policy is applied.'),
        'responsePolicyName?': type('string').describe(
          'User assigned name for this Response Policy.',
        ),
      }),
    )
    .output(ResponsePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .output(ResponsePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        'clientOperationId?': 'string',
        'description?': type('string').describe(
          'User-provided description for this Response Policy.',
        ),
        'gkeClusters?': type(ResponsePolicyGKEClusterSchema)
          .array()
          .describe(
            'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only).',
        ),
        'kind?': 'string',
        'labels?': type({ '[string]': 'string' }).describe('User labels.'),
        'networks?': type(ResponsePolicyNetworkSchema)
          .array()
          .describe('List of network names specifying networks to which this policy is applied.'),
        'responsePolicyName?': type('string').describe(
          'User assigned name for this Response Policy.',
        ),
      }),
    )
    .output(ResponsePoliciesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        'clientOperationId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicy: t.procedure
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
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        'clientOperationId?': 'string',
        'description?': type('string').describe(
          'User-provided description for this Response Policy.',
        ),
        'gkeClusters?': type(ResponsePolicyGKEClusterSchema)
          .array()
          .describe(
            'The list of Google Kubernetes Engine clusters to which this response policy is applied.',
          ),
        'id?': type('string').describe(
          'Unique identifier for the resource; defined by the server (output only).',
        ),
        'kind?': 'string',
        'labels?': type({ '[string]': 'string' }).describe('User labels.'),
        'networks?': type(ResponsePolicyNetworkSchema)
          .array()
          .describe('List of network names specifying networks to which this policy is applied.'),
        'responsePolicyName?': type('string').describe(
          'User assigned name for this Response Policy.',
        ),
      }),
    )
    .output(ResponsePoliciesPatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ResponsePolicyRulesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRules: t.procedure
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
        project: 'string',
        location: 'string',
        responsePolicy: 'string',
        'clientOperationId?': 'string',
        'behavior?': type("'BEHAVIOR_UNSPECIFIED' | 'BYPASS_RESPONSE_POLICY'").describe(
          'Answer this query with a behavior rather than DNS data.',
        ),
        'dnsName?': type('string').describe(
          'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
        ),
        'kind?': 'string',
        'localData?': ResponsePolicyRuleLocalDataSchema.describe(
          'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
        ),
        'ruleName?': type('string').describe(
          'An identifier for this rule. Must be unique with the ResponsePolicy.',
        ),
      }),
    )
    .output(ResponsePolicyRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          project: 'string',
          location: 'string',
          responsePolicy: 'string',
          responsePolicyRule: 'string',
          'clientOperationId?': 'string',
        }),
      )
      .output(ResponsePolicyRuleSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          project: 'string',
          location: 'string',
          responsePolicy: 'string',
          responsePolicyRule: 'string',
          'clientOperationId?': 'string',
          'behavior?': type("'BEHAVIOR_UNSPECIFIED' | 'BYPASS_RESPONSE_POLICY'").describe(
            'Answer this query with a behavior rather than DNS data.',
          ),
          'dnsName?': type('string').describe(
            'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
          ),
          'kind?': 'string',
          'localData?': ResponsePolicyRuleLocalDataSchema.describe(
            'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
          ),
          'ruleName?': type('string').describe(
            'An identifier for this rule. Must be unique with the ResponsePolicy.',
          ),
        }),
      )
      .output(ResponsePolicyRulesUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          project: 'string',
          location: 'string',
          responsePolicy: 'string',
          responsePolicyRule: 'string',
          'clientOperationId?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchDnsV2ProjectsProjectLocationsLocationResponsePoliciesResponsePolicyRulesResponsePolicyRule:
    t.procedure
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
          project: 'string',
          location: 'string',
          responsePolicy: 'string',
          responsePolicyRule: 'string',
          'clientOperationId?': 'string',
          'behavior?': type("'BEHAVIOR_UNSPECIFIED' | 'BYPASS_RESPONSE_POLICY'").describe(
            'Answer this query with a behavior rather than DNS data.',
          ),
          'dnsName?': type('string').describe(
            'The DNS name (wildcard or exact) to apply this rule to. Must be unique within the Response Policy Rule.',
          ),
          'kind?': 'string',
          'localData?': ResponsePolicyRuleLocalDataSchema.describe(
            'Answer this query directly with DNS data. These ResourceRecordSets override any other DNS behavior for the matched name; in particular they override private zones, the public internet, and GCP internal DNS. No SOA nor NS types are allowed.',
          ),
          'ruleName?': type('string').describe(
            'An identifier for this rule. Must be unique with the ResponsePolicy.',
          ),
        }),
      )
      .output(ResponsePolicyRulesPatchResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postDnsV2ResourceGetIamPolicy: t.procedure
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
        'options?': GoogleIamV1GetPolicyOptionsSchema.describe(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceSetIamPolicy: t.procedure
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
        'policy?': GoogleIamV1PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsV2ResourceTestIamPermissions: t.procedure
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
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
