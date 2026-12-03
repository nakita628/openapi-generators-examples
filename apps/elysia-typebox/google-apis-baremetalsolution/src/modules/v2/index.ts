import { Elysia } from 'elysia'
import {
  AllowedClientSchema,
  EmptySchema,
  FetchInstanceProvisioningSettingsResponseSchema,
  GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema,
  GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema,
  InstanceSchema,
  InstanceConfigSchema,
  InstanceQuotaSchema,
  IntakeVlanAttachmentSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListLunsResponseSchema,
  ListNetworkUsageResponseSchema,
  ListNetworksResponseSchema,
  ListNfsSharesResponseSchema,
  ListProvisioningQuotasResponseSchema,
  ListSSHKeysResponseSchema,
  ListVolumeSnapshotsResponseSchema,
  ListVolumesResponseSchema,
  LocationSchema,
  LogicalNetworkInterfaceSchema,
  LunSchema,
  LunRangeSchema,
  NetworkSchema,
  NetworkAddressSchema,
  NetworkAddressReservationSchema,
  NetworkConfigSchema,
  NetworkMountPointSchema,
  NetworkUsageSchema,
  NfsExportSchema,
  NfsShareSchema,
  OSImageSchema,
  OperationSchema,
  ProvisioningConfigSchema,
  ProvisioningQuotaSchema,
  QosPolicySchema,
  SSHKeySchema,
  ServerNetworkTemplateSchema,
  SnapshotReservationDetailSchema,
  StatusSchema,
  SubmitProvisioningConfigRequestSchema,
  SubmitProvisioningConfigResponseSchema,
  VRFSchema,
  VlanAttachmentSchema,
  VolumeSchema,
  VolumeConfigSchema,
  VolumeSnapshotSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AllowedClient: AllowedClientSchema,
    Empty: EmptySchema,
    FetchInstanceProvisioningSettingsResponse: FetchInstanceProvisioningSettingsResponseSchema,
    GoogleCloudBaremetalsolutionV2LogicalInterface:
      GoogleCloudBaremetalsolutionV2LogicalInterfaceSchema,
    GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterface:
      GoogleCloudBaremetalsolutionV2ServerNetworkTemplateLogicalInterfaceSchema,
    Instance: InstanceSchema,
    InstanceConfig: InstanceConfigSchema,
    InstanceQuota: InstanceQuotaSchema,
    IntakeVlanAttachment: IntakeVlanAttachmentSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListLunsResponse: ListLunsResponseSchema,
    ListNetworkUsageResponse: ListNetworkUsageResponseSchema,
    ListNetworksResponse: ListNetworksResponseSchema,
    ListNfsSharesResponse: ListNfsSharesResponseSchema,
    ListProvisioningQuotasResponse: ListProvisioningQuotasResponseSchema,
    ListSSHKeysResponse: ListSSHKeysResponseSchema,
    ListVolumeSnapshotsResponse: ListVolumeSnapshotsResponseSchema,
    ListVolumesResponse: ListVolumesResponseSchema,
    Location: LocationSchema,
    LogicalNetworkInterface: LogicalNetworkInterfaceSchema,
    Lun: LunSchema,
    LunRange: LunRangeSchema,
    Network: NetworkSchema,
    NetworkAddress: NetworkAddressSchema,
    NetworkAddressReservation: NetworkAddressReservationSchema,
    NetworkConfig: NetworkConfigSchema,
    NetworkMountPoint: NetworkMountPointSchema,
    NetworkUsage: NetworkUsageSchema,
    NfsExport: NfsExportSchema,
    NfsShare: NfsShareSchema,
    OSImage: OSImageSchema,
    Operation: OperationSchema,
    ProvisioningConfig: ProvisioningConfigSchema,
    ProvisioningQuota: ProvisioningQuotaSchema,
    QosPolicy: QosPolicySchema,
    SSHKey: SSHKeySchema,
    ServerNetworkTemplate: ServerNetworkTemplateSchema,
    SnapshotReservationDetail: SnapshotReservationDetailSchema,
    Status: StatusSchema,
    SubmitProvisioningConfigRequest: SubmitProvisioningConfigRequestSchema,
    SubmitProvisioningConfigResponse: SubmitProvisioningConfigResponseSchema,
    VRF: VRFSchema,
    VlanAttachment: VlanAttachmentSchema,
    Volume: VolumeSchema,
    VolumeConfig: VolumeConfigSchema,
    VolumeSnapshot: VolumeSnapshotSchema,
  })
  .get('/v2/:location/instanceProvisioningSettings:fetch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsInstanceProvisioningSettingsFetchParams,
    query: V2Model.baremetalsolutionProjectsLocationsInstanceProvisioningSettingsFetchQuery,
    response: { 200: 'FetchInstanceProvisioningSettingsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Get instance provisioning settings for a given project. This is hidden method used by UI only.',
      operationId: 'baremetalsolution.projects.locations.instanceProvisioningSettings.fetch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/networks:listNetworkUsage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsNetworksListNetworkUsageParams,
    query: V2Model.baremetalsolutionProjectsLocationsNetworksListNetworkUsageQuery,
    response: { 200: 'ListNetworkUsageResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List all Networks (and used IPs for each Network) in the vendor account associated with the specified project.',
      operationId: 'baremetalsolution.projects.locations.networks.listNetworkUsage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsGetParams,
    query: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsGetQuery,
    response: { 200: 'VolumeSnapshot' },
    detail: {
      tags: ['projects'],
      description:
        'Returns the specified snapshot resource. Returns INVALID_ARGUMENT if called for a non-boot volume.',
      operationId: 'baremetalsolution.projects.locations.volumes.snapshots.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:location', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsDeleteParams,
    query: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a volume snapshot. Returns INVALID_ARGUMENT if called for a non-boot volume.',
      operationId: 'baremetalsolution.projects.locations.volumes.snapshots.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:location', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsVolumesPatchParams,
    query: V2Model.baremetalsolutionProjectsLocationsVolumesPatchQuery,
    body: 'Volume',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Update details of a single storage volume.',
      operationId: 'baremetalsolution.projects.locations.volumes.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsListParams,
    query: V2Model.baremetalsolutionProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'baremetalsolution.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsInstancesListParams,
    query: V2Model.baremetalsolutionProjectsLocationsInstancesListQuery,
    response: { 200: 'ListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List servers in a given project and location.',
      operationId: 'baremetalsolution.projects.locations.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:location/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsInstancesCreateParams,
    query: V2Model.baremetalsolutionProjectsLocationsInstancesCreateQuery,
    body: 'Instance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Create an Instance.',
      operationId: 'baremetalsolution.projects.locations.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/luns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsVolumesLunsListParams,
    query: V2Model.baremetalsolutionProjectsLocationsVolumesLunsListQuery,
    response: { 200: 'ListLunsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List storage volume luns for given storage volume.',
      operationId: 'baremetalsolution.projects.locations.volumes.luns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/networks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsNetworksListParams,
    query: V2Model.baremetalsolutionProjectsLocationsNetworksListQuery,
    response: { 200: 'ListNetworksResponse' },
    detail: {
      tags: ['projects'],
      description: 'List network in a given project and location.',
      operationId: 'baremetalsolution.projects.locations.networks.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/nfsShares', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsNfsSharesListParams,
    query: V2Model.baremetalsolutionProjectsLocationsNfsSharesListQuery,
    response: { 200: 'ListNfsSharesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List NFS shares.',
      operationId: 'baremetalsolution.projects.locations.nfsShares.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:location/nfsShares', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsNfsSharesCreateParams,
    query: V2Model.baremetalsolutionProjectsLocationsNfsSharesCreateQuery,
    body: 'NfsShare',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Create an NFS share.',
      operationId: 'baremetalsolution.projects.locations.nfsShares.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:location/provisioningConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsProvisioningConfigsCreateParams,
    query: V2Model.baremetalsolutionProjectsLocationsProvisioningConfigsCreateQuery,
    body: 'ProvisioningConfig',
    response: { 200: 'ProvisioningConfig' },
    detail: {
      tags: ['projects'],
      description: 'Create new ProvisioningConfig.',
      operationId: 'baremetalsolution.projects.locations.provisioningConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:location/provisioningConfigs:submit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsProvisioningConfigsSubmitParams,
    query: V2Model.baremetalsolutionProjectsLocationsProvisioningConfigsSubmitQuery,
    body: 'SubmitProvisioningConfigRequest',
    response: { 200: 'SubmitProvisioningConfigResponse' },
    detail: {
      tags: ['projects'],
      description: 'Submit a provisiong configuration for a given project.',
      operationId: 'baremetalsolution.projects.locations.provisioningConfigs.submit',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/provisioningQuotas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsProvisioningQuotasListParams,
    query: V2Model.baremetalsolutionProjectsLocationsProvisioningQuotasListQuery,
    response: { 200: 'ListProvisioningQuotasResponse' },
    detail: {
      tags: ['projects'],
      description: 'List the budget details to provision resources on a given project.',
      operationId: 'baremetalsolution.projects.locations.provisioningQuotas.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/snapshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsListParams,
    query: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsListQuery,
    response: { 200: 'ListVolumeSnapshotsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Retrieves the list of snapshots for the specified volume. Returns a response with an empty list of snapshots if called for a non-boot volume.',
      operationId: 'baremetalsolution.projects.locations.volumes.snapshots.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:location/snapshots', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsCreateParams,
    query: V2Model.baremetalsolutionProjectsLocationsVolumesSnapshotsCreateQuery,
    body: 'VolumeSnapshot',
    response: { 200: 'VolumeSnapshot' },
    detail: {
      tags: ['projects'],
      description:
        'Takes a snapshot of a boot volume. Returns INVALID_ARGUMENT if called for a non-boot volume.',
      operationId: 'baremetalsolution.projects.locations.volumes.snapshots.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/sshKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsSshKeysListParams,
    query: V2Model.baremetalsolutionProjectsLocationsSshKeysListQuery,
    response: { 200: 'ListSSHKeysResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the public SSH keys registered for the specified project. These SSH keys are used only for the interactive serial console feature.',
      operationId: 'baremetalsolution.projects.locations.sshKeys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:location/sshKeys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsSshKeysCreateParams,
    query: V2Model.baremetalsolutionProjectsLocationsSshKeysCreateQuery,
    body: 'SSHKey',
    response: { 200: 'SSHKey' },
    detail: {
      tags: ['projects'],
      description:
        'Register a public SSH key in the specified project for use with the interactive serial console feature.',
      operationId: 'baremetalsolution.projects.locations.sshKeys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:location/volumes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.baremetalsolutionProjectsLocationsVolumesListParams,
    query: V2Model.baremetalsolutionProjectsLocationsVolumesListQuery,
    response: { 200: 'ListVolumesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List storage volumes in a given project and location.',
      operationId: 'baremetalsolution.projects.locations.volumes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
