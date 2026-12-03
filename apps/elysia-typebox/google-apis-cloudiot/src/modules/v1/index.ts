import { Elysia } from 'elysia'
import {
  DeviceSchema,
  DeviceConfigSchema,
  DeviceCredentialSchema,
  DeviceRegistrySchema,
  DeviceStateSchema,
  EmptySchema,
  EventNotificationConfigSchema,
  GatewayConfigSchema,
  HttpConfigSchema,
  ListDeviceConfigVersionsResponseSchema,
  ListDeviceRegistriesResponseSchema,
  ListDeviceStatesResponseSchema,
  ListDevicesResponseSchema,
  MqttConfigSchema,
  PublicKeyCertificateSchema,
  PublicKeyCredentialSchema,
  RegistryCredentialSchema,
  StateNotificationConfigSchema,
  StatusSchema,
  X509CertificateDetailsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Device: DeviceSchema,
    DeviceConfig: DeviceConfigSchema,
    DeviceCredential: DeviceCredentialSchema,
    DeviceRegistry: DeviceRegistrySchema,
    DeviceState: DeviceStateSchema,
    Empty: EmptySchema,
    EventNotificationConfig: EventNotificationConfigSchema,
    GatewayConfig: GatewayConfigSchema,
    HttpConfig: HttpConfigSchema,
    ListDeviceConfigVersionsResponse: ListDeviceConfigVersionsResponseSchema,
    ListDeviceRegistriesResponse: ListDeviceRegistriesResponseSchema,
    ListDeviceStatesResponse: ListDeviceStatesResponseSchema,
    ListDevicesResponse: ListDevicesResponseSchema,
    MqttConfig: MqttConfigSchema,
    PublicKeyCertificate: PublicKeyCertificateSchema,
    PublicKeyCredential: PublicKeyCredentialSchema,
    RegistryCredential: RegistryCredentialSchema,
    StateNotificationConfig: StateNotificationConfigSchema,
    Status: StatusSchema,
    X509CertificateDetails: X509CertificateDetailsSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesDevicesGetParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesDevicesGetQuery,
    response: { 200: 'Device' },
    detail: {
      tags: ['projects'],
      description: 'Gets details about a device.',
      operationId: 'cloudiot.projects.locations.registries.devices.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesDevicesDeleteParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesDevicesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a device.',
      operationId: 'cloudiot.projects.locations.registries.devices.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesDevicesPatchParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesDevicesPatchQuery,
    body: 'Device',
    response: { 200: 'Device' },
    detail: {
      tags: ['projects'],
      description: 'Updates a device.',
      operationId: 'cloudiot.projects.locations.registries.devices.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .get('/v1/:parent/configVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesDevicesConfigVersionsListParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesDevicesConfigVersionsListQuery,
    response: { 200: 'ListDeviceConfigVersionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the last few versions of the device configuration in descending order (i.e.: newest first).',
      operationId: 'cloudiot.projects.locations.registries.devices.configVersions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .get('/v1/:parent/states', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesDevicesStatesListParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesDevicesStatesListQuery,
    response: { 200: 'ListDeviceStatesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the last few versions of the device state in descending order (i.e.: newest first).',
      operationId: 'cloudiot.projects.locations.registries.devices.states.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .get('/v1/:parent/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesGroupsDevicesListParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesGroupsDevicesListQuery,
    response: { 200: 'ListDevicesResponse' },
    detail: {
      tags: ['projects'],
      description: 'List devices in a device registry.',
      operationId: 'cloudiot.projects.locations.registries.groups.devices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .post('/v1/:parent/devices', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesDevicesCreateParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesDevicesCreateQuery,
    body: 'Device',
    response: { 200: 'Device' },
    detail: {
      tags: ['projects'],
      description: 'Creates a device in a device registry.',
      operationId: 'cloudiot.projects.locations.registries.devices.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .get('/v1/:parent/registries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesListParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesListQuery,
    response: { 200: 'ListDeviceRegistriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists device registries.',
      operationId: 'cloudiot.projects.locations.registries.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
  .post('/v1/:parent/registries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudiotProjectsLocationsRegistriesCreateParams,
    query: V1Model.cloudiotProjectsLocationsRegistriesCreateQuery,
    body: 'DeviceRegistry',
    response: { 200: 'DeviceRegistry' },
    detail: {
      tags: ['projects'],
      description: 'Creates a device registry that contains devices.',
      operationId: 'cloudiot.projects.locations.registries.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudiot'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudiot'],
        },
      ],
    },
  })
