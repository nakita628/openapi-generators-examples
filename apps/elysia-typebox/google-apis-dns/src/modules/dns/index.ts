import { Elysia, t } from 'elysia'
import {
  ChangeSchema,
  ChangesListResponseSchema,
  DnsKeySchema,
  DnsKeyDigestSchema,
  DnsKeySpecSchema,
  DnsKeysListResponseSchema,
  ManagedZoneSchema,
  ManagedZoneCloudLoggingConfigSchema,
  ManagedZoneDnsSecConfigSchema,
  ManagedZoneForwardingConfigSchema,
  ManagedZoneForwardingConfigNameServerTargetSchema,
  ManagedZoneOperationsListResponseSchema,
  ManagedZonePeeringConfigSchema,
  ManagedZonePeeringConfigTargetNetworkSchema,
  ManagedZonePrivateVisibilityConfigSchema,
  ManagedZonePrivateVisibilityConfigGKEClusterSchema,
  ManagedZonePrivateVisibilityConfigNetworkSchema,
  ManagedZoneReverseLookupConfigSchema,
  ManagedZoneServiceDirectoryConfigSchema,
  ManagedZoneServiceDirectoryConfigNamespaceSchema,
  ManagedZonesListResponseSchema,
  OperationSchema,
  OperationDnsKeyContextSchema,
  OperationManagedZoneContextSchema,
  PoliciesListResponseSchema,
  PoliciesPatchResponseSchema,
  PoliciesUpdateResponseSchema,
  PolicySchema,
  PolicyAlternativeNameServerConfigSchema,
  PolicyAlternativeNameServerConfigTargetNameServerSchema,
  PolicyNetworkSchema,
  ProjectSchema,
  QuotaSchema,
  RRSetRoutingPolicySchema,
  RRSetRoutingPolicyGeoPolicySchema,
  RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema,
  RRSetRoutingPolicyHealthCheckTargetsSchema,
  RRSetRoutingPolicyLoadBalancerTargetSchema,
  RRSetRoutingPolicyPrimaryBackupPolicySchema,
  RRSetRoutingPolicyWrrPolicySchema,
  RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema,
  ResourceRecordSetSchema,
  ResourceRecordSetsListResponseSchema,
  ResponseHeaderSchema,
  ResponsePoliciesListResponseSchema,
  ResponsePoliciesPatchResponseSchema,
  ResponsePoliciesUpdateResponseSchema,
  ResponsePolicySchema,
  ResponsePolicyGKEClusterSchema,
  ResponsePolicyNetworkSchema,
  ResponsePolicyRuleSchema,
  ResponsePolicyRuleLocalDataSchema,
  ResponsePolicyRulesListResponseSchema,
  ResponsePolicyRulesPatchResponseSchema,
  ResponsePolicyRulesUpdateResponseSchema,
} from '../../components/schemas'
import { DnsModel } from './model'

export const dns = new Elysia()
  .model({
    Change: ChangeSchema,
    ChangesListResponse: ChangesListResponseSchema,
    DnsKey: DnsKeySchema,
    DnsKeyDigest: DnsKeyDigestSchema,
    DnsKeySpec: DnsKeySpecSchema,
    DnsKeysListResponse: DnsKeysListResponseSchema,
    ManagedZone: ManagedZoneSchema,
    ManagedZoneCloudLoggingConfig: ManagedZoneCloudLoggingConfigSchema,
    ManagedZoneDnsSecConfig: ManagedZoneDnsSecConfigSchema,
    ManagedZoneForwardingConfig: ManagedZoneForwardingConfigSchema,
    ManagedZoneForwardingConfigNameServerTarget: ManagedZoneForwardingConfigNameServerTargetSchema,
    ManagedZoneOperationsListResponse: ManagedZoneOperationsListResponseSchema,
    ManagedZonePeeringConfig: ManagedZonePeeringConfigSchema,
    ManagedZonePeeringConfigTargetNetwork: ManagedZonePeeringConfigTargetNetworkSchema,
    ManagedZonePrivateVisibilityConfig: ManagedZonePrivateVisibilityConfigSchema,
    ManagedZonePrivateVisibilityConfigGKECluster:
      ManagedZonePrivateVisibilityConfigGKEClusterSchema,
    ManagedZonePrivateVisibilityConfigNetwork: ManagedZonePrivateVisibilityConfigNetworkSchema,
    ManagedZoneReverseLookupConfig: ManagedZoneReverseLookupConfigSchema,
    ManagedZoneServiceDirectoryConfig: ManagedZoneServiceDirectoryConfigSchema,
    ManagedZoneServiceDirectoryConfigNamespace: ManagedZoneServiceDirectoryConfigNamespaceSchema,
    ManagedZonesListResponse: ManagedZonesListResponseSchema,
    Operation: OperationSchema,
    OperationDnsKeyContext: OperationDnsKeyContextSchema,
    OperationManagedZoneContext: OperationManagedZoneContextSchema,
    PoliciesListResponse: PoliciesListResponseSchema,
    PoliciesPatchResponse: PoliciesPatchResponseSchema,
    PoliciesUpdateResponse: PoliciesUpdateResponseSchema,
    Policy: PolicySchema,
    PolicyAlternativeNameServerConfig: PolicyAlternativeNameServerConfigSchema,
    PolicyAlternativeNameServerConfigTargetNameServer:
      PolicyAlternativeNameServerConfigTargetNameServerSchema,
    PolicyNetwork: PolicyNetworkSchema,
    Project: ProjectSchema,
    Quota: QuotaSchema,
    RRSetRoutingPolicy: RRSetRoutingPolicySchema,
    RRSetRoutingPolicyGeoPolicy: RRSetRoutingPolicyGeoPolicySchema,
    RRSetRoutingPolicyGeoPolicyGeoPolicyItem: RRSetRoutingPolicyGeoPolicyGeoPolicyItemSchema,
    RRSetRoutingPolicyHealthCheckTargets: RRSetRoutingPolicyHealthCheckTargetsSchema,
    RRSetRoutingPolicyLoadBalancerTarget: RRSetRoutingPolicyLoadBalancerTargetSchema,
    RRSetRoutingPolicyPrimaryBackupPolicy: RRSetRoutingPolicyPrimaryBackupPolicySchema,
    RRSetRoutingPolicyWrrPolicy: RRSetRoutingPolicyWrrPolicySchema,
    RRSetRoutingPolicyWrrPolicyWrrPolicyItem: RRSetRoutingPolicyWrrPolicyWrrPolicyItemSchema,
    ResourceRecordSet: ResourceRecordSetSchema,
    ResourceRecordSetsListResponse: ResourceRecordSetsListResponseSchema,
    ResponseHeader: ResponseHeaderSchema,
    ResponsePoliciesListResponse: ResponsePoliciesListResponseSchema,
    ResponsePoliciesPatchResponse: ResponsePoliciesPatchResponseSchema,
    ResponsePoliciesUpdateResponse: ResponsePoliciesUpdateResponseSchema,
    ResponsePolicy: ResponsePolicySchema,
    ResponsePolicyGKECluster: ResponsePolicyGKEClusterSchema,
    ResponsePolicyNetwork: ResponsePolicyNetworkSchema,
    ResponsePolicyRule: ResponsePolicyRuleSchema,
    ResponsePolicyRuleLocalData: ResponsePolicyRuleLocalDataSchema,
    ResponsePolicyRulesListResponse: ResponsePolicyRulesListResponseSchema,
    ResponsePolicyRulesPatchResponse: ResponsePolicyRulesPatchResponseSchema,
    ResponsePolicyRulesUpdateResponse: ResponsePolicyRulesUpdateResponseSchema,
  })
  .get('/dns/v2/projects/:project/locations/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DnsModel.dnsProjectsGetParams,
    query: DnsModel.dnsProjectsGetQuery,
    response: { 200: 'Project' },
    detail: {
      tags: ['projects'],
      description: 'Fetches the representation of an existing Project.',
      operationId: 'dns.projects.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
    },
  })
  .get('/dns/v2/projects/:project/locations/:location/managedZones', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DnsModel.dnsManagedZonesListParams,
    query: DnsModel.dnsManagedZonesListQuery,
    response: { 200: 'ManagedZonesListResponse' },
    detail: {
      tags: ['managedZones'],
      description: 'Enumerates ManagedZones that have been created but not yet deleted.',
      operationId: 'dns.managedZones.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
    },
  })
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsManagedZonesCreateParams,
      query: DnsModel.dnsManagedZonesCreateQuery,
      body: 'ManagedZone',
      response: { 200: 'ManagedZone' },
      detail: {
        tags: ['managedZones'],
        description: 'Creates a new ManagedZone.',
        operationId: 'dns.managedZones.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsManagedZonesGetParams,
      query: DnsModel.dnsManagedZonesGetQuery,
      response: { 200: 'ManagedZone' },
      detail: {
        tags: ['managedZones'],
        description: 'Fetches the representation of an existing ManagedZone.',
        operationId: 'dns.managedZones.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsManagedZonesUpdateParams,
      query: DnsModel.dnsManagedZonesUpdateQuery,
      body: 'ManagedZone',
      response: { 200: 'Operation' },
      detail: {
        tags: ['managedZones'],
        description: 'Updates an existing ManagedZone.',
        operationId: 'dns.managedZones.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsManagedZonesDeleteParams,
      query: DnsModel.dnsManagedZonesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['managedZones'],
        description: 'Deletes a previously created ManagedZone.',
        operationId: 'dns.managedZones.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsManagedZonesPatchParams,
      query: DnsModel.dnsManagedZonesPatchQuery,
      body: 'ManagedZone',
      response: { 200: 'Operation' },
      detail: {
        tags: ['managedZones'],
        description: 'Applies a partial update to an existing ManagedZone.',
        operationId: 'dns.managedZones.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsChangesListParams,
      query: DnsModel.dnsChangesListQuery,
      response: { 200: 'ChangesListResponse' },
      detail: {
        tags: ['changes'],
        description: 'Enumerates Changes to a ResourceRecordSet collection.',
        operationId: 'dns.changes.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsChangesCreateParams,
      query: DnsModel.dnsChangesCreateQuery,
      body: 'Change',
      response: { 200: 'Change' },
      detail: {
        tags: ['changes'],
        description: 'Atomically updates the ResourceRecordSet collection.',
        operationId: 'dns.changes.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/changes/:changeId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsChangesGetParams,
      query: DnsModel.dnsChangesGetQuery,
      response: { 200: 'Change' },
      detail: {
        tags: ['changes'],
        description: 'Fetches the representation of an existing Change.',
        operationId: 'dns.changes.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/dnsKeys',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsDnsKeysListParams,
      query: DnsModel.dnsDnsKeysListQuery,
      response: { 200: 'DnsKeysListResponse' },
      detail: {
        tags: ['dnsKeys'],
        description: 'Enumerates DnsKeys to a ResourceRecordSet collection.',
        operationId: 'dns.dnsKeys.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/dnsKeys/:dnsKeyId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsDnsKeysGetParams,
      query: DnsModel.dnsDnsKeysGetQuery,
      response: { 200: 'DnsKey' },
      detail: {
        tags: ['dnsKeys'],
        description: 'Fetches the representation of an existing DnsKey.',
        operationId: 'dns.dnsKeys.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/operations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsManagedZoneOperationsListParams,
      query: DnsModel.dnsManagedZoneOperationsListQuery,
      response: { 200: 'ManagedZoneOperationsListResponse' },
      detail: {
        tags: ['managedZoneOperations'],
        description: 'Enumerates Operations for the given ManagedZone.',
        operationId: 'dns.managedZoneOperations.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/operations/:operation',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsManagedZoneOperationsGetParams,
      query: DnsModel.dnsManagedZoneOperationsGetQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['managedZoneOperations'],
        description: 'Fetches the representation of an existing Operation.',
        operationId: 'dns.managedZoneOperations.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResourceRecordSetsListParams,
      query: DnsModel.dnsResourceRecordSetsListQuery,
      response: { 200: 'ResourceRecordSetsListResponse' },
      detail: {
        tags: ['resourceRecordSets'],
        description: 'Enumerates ResourceRecordSets that you have created but not yet deleted.',
        operationId: 'dns.resourceRecordSets.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResourceRecordSetsCreateParams,
      query: DnsModel.dnsResourceRecordSetsCreateQuery,
      body: 'ResourceRecordSet',
      response: { 200: 'ResourceRecordSet' },
      detail: {
        tags: ['resourceRecordSets'],
        description: 'Creates a new ResourceRecordSet.',
        operationId: 'dns.resourceRecordSets.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResourceRecordSetsGetParams,
      query: DnsModel.dnsResourceRecordSetsGetQuery,
      response: { 200: 'ResourceRecordSet' },
      detail: {
        tags: ['resourceRecordSets'],
        description: 'Fetches the representation of an existing ResourceRecordSet.',
        operationId: 'dns.resourceRecordSets.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResourceRecordSetsDeleteParams,
      query: DnsModel.dnsResourceRecordSetsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['resourceRecordSets'],
        description: 'Deletes a previously created ResourceRecordSet.',
        operationId: 'dns.resourceRecordSets.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/managedZones/:managedZone/rrsets/:name/:type',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResourceRecordSetsPatchParams,
      query: DnsModel.dnsResourceRecordSetsPatchQuery,
      body: 'ResourceRecordSet',
      response: { 200: 'ResourceRecordSet' },
      detail: {
        tags: ['resourceRecordSets'],
        description: 'Applies a partial update to an existing ResourceRecordSet.',
        operationId: 'dns.resourceRecordSets.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get('/dns/v2/projects/:project/locations/:location/policies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DnsModel.dnsPoliciesListParams,
    query: DnsModel.dnsPoliciesListQuery,
    response: { 200: 'PoliciesListResponse' },
    detail: {
      tags: ['policies'],
      description: 'Enumerates all Policies associated with a project.',
      operationId: 'dns.policies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
    },
  })
  .post('/dns/v2/projects/:project/locations/:location/policies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DnsModel.dnsPoliciesCreateParams,
    query: DnsModel.dnsPoliciesCreateQuery,
    body: 'Policy',
    response: { 200: 'Policy' },
    detail: {
      tags: ['policies'],
      description: 'Creates a new Policy.',
      operationId: 'dns.policies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
        },
      ],
    },
  })
  .get(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsPoliciesGetParams,
      query: DnsModel.dnsPoliciesGetQuery,
      response: { 200: 'Policy' },
      detail: {
        tags: ['policies'],
        description: 'Fetches the representation of an existing Policy.',
        operationId: 'dns.policies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsPoliciesUpdateParams,
      query: DnsModel.dnsPoliciesUpdateQuery,
      body: 'Policy',
      response: { 200: 'PoliciesUpdateResponse' },
      detail: {
        tags: ['policies'],
        description: 'Updates an existing Policy.',
        operationId: 'dns.policies.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsPoliciesDeleteParams,
      query: DnsModel.dnsPoliciesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['policies'],
        description:
          'Deletes a previously created Policy. Fails if the policy is still being referenced by a network.',
        operationId: 'dns.policies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/policies/:policy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsPoliciesPatchParams,
      query: DnsModel.dnsPoliciesPatchQuery,
      body: 'Policy',
      response: { 200: 'PoliciesPatchResponse' },
      detail: {
        tags: ['policies'],
        description: 'Applies a partial update to an existing Policy.',
        operationId: 'dns.policies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePoliciesListParams,
      query: DnsModel.dnsResponsePoliciesListQuery,
      response: { 200: 'ResponsePoliciesListResponse' },
      detail: {
        tags: ['responsePolicies'],
        description: 'Enumerates all Response Policies associated with a project.',
        operationId: 'dns.responsePolicies.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/responsePolicies',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePoliciesCreateParams,
      query: DnsModel.dnsResponsePoliciesCreateQuery,
      body: 'ResponsePolicy',
      response: { 200: 'ResponsePolicy' },
      detail: {
        tags: ['responsePolicies'],
        description: 'Creates a new Response Policy',
        operationId: 'dns.responsePolicies.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePoliciesGetParams,
      query: DnsModel.dnsResponsePoliciesGetQuery,
      response: { 200: 'ResponsePolicy' },
      detail: {
        tags: ['responsePolicies'],
        description: 'Fetches the representation of an existing Response Policy.',
        operationId: 'dns.responsePolicies.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePoliciesUpdateParams,
      query: DnsModel.dnsResponsePoliciesUpdateQuery,
      body: 'ResponsePolicy',
      response: { 200: 'ResponsePoliciesUpdateResponse' },
      detail: {
        tags: ['responsePolicies'],
        description: 'Updates an existing Response Policy.',
        operationId: 'dns.responsePolicies.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePoliciesDeleteParams,
      query: DnsModel.dnsResponsePoliciesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['responsePolicies'],
        description:
          'Deletes a previously created Response Policy. Fails if the response policy is non-empty or still being referenced by a network.',
        operationId: 'dns.responsePolicies.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePoliciesPatchParams,
      query: DnsModel.dnsResponsePoliciesPatchQuery,
      body: 'ResponsePolicy',
      response: { 200: 'ResponsePoliciesPatchResponse' },
      detail: {
        tags: ['responsePolicies'],
        description: 'Applies a partial update to an existing Response Policy.',
        operationId: 'dns.responsePolicies.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePolicyRulesListParams,
      query: DnsModel.dnsResponsePolicyRulesListQuery,
      response: { 200: 'ResponsePolicyRulesListResponse' },
      detail: {
        tags: ['responsePolicyRules'],
        description: 'Enumerates all Response Policy Rules associated with a project.',
        operationId: 'dns.responsePolicyRules.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .post(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePolicyRulesCreateParams,
      query: DnsModel.dnsResponsePolicyRulesCreateQuery,
      body: 'ResponsePolicyRule',
      response: { 200: 'ResponsePolicyRule' },
      detail: {
        tags: ['responsePolicyRules'],
        description: 'Creates a new Response Policy Rule.',
        operationId: 'dns.responsePolicyRules.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .get(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePolicyRulesGetParams,
      query: DnsModel.dnsResponsePolicyRulesGetQuery,
      response: { 200: 'ResponsePolicyRule' },
      detail: {
        tags: ['responsePolicyRules'],
        description: 'Fetches the representation of an existing Response Policy Rule.',
        operationId: 'dns.responsePolicyRules.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readonly'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .put(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePolicyRulesUpdateParams,
      query: DnsModel.dnsResponsePolicyRulesUpdateQuery,
      body: 'ResponsePolicyRule',
      response: { 200: 'ResponsePolicyRulesUpdateResponse' },
      detail: {
        tags: ['responsePolicyRules'],
        description: 'Updates an existing Response Policy Rule.',
        operationId: 'dns.responsePolicyRules.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .delete(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePolicyRulesDeleteParams,
      query: DnsModel.dnsResponsePolicyRulesDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['responsePolicyRules'],
        description: 'Deletes a previously created Response Policy Rule.',
        operationId: 'dns.responsePolicyRules.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
  .patch(
    '/dns/v2/projects/:project/locations/:location/responsePolicies/:responsePolicy/rules/:responsePolicyRule',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: DnsModel.dnsResponsePolicyRulesPatchParams,
      query: DnsModel.dnsResponsePolicyRulesPatchQuery,
      body: 'ResponsePolicyRule',
      response: { 200: 'ResponsePolicyRulesPatchResponse' },
      detail: {
        tags: ['responsePolicyRules'],
        description: 'Applies a partial update to an existing Response Policy Rule.',
        operationId: 'dns.responsePolicyRules.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
            Oauth2c: ['https://www.googleapis.com/auth/ndev.clouddns.readwrite'],
          },
        ],
      },
    },
  )
