import { Elysia, t } from 'elysia'
import { RegistryModel } from './model'

export const registry = new Elysia()
  .get('/registry/v2/devices/:deviceOrExternalId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdParams,
    query: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdQuery,
    headers: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdHeaders,
    response: {
      200: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdResponse200,
      400: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdResponse400,
      401: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdResponse401,
      403: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdResponse403,
      404: RegistryModel.getRegistryV2DevicesByDeviceOrExternalIdResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Gets the trackingId for a device',
      description: 'Gets the `trackingId` for a claimed device by its `deviceId`.\n',
      operationId: 'getRegistryV2DevicesByDeviceOrExternalId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/registry/v2/devices/:deviceOrExternalId', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdParams,
    query: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdQuery,
    headers: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdHeaders,
    body: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdBody,
    response: {
      200: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdResponse200,
      201: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdResponse201,
      400: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdResponse400,
      401: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdResponse401,
      403: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdResponse403,
      404: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdResponse404,
      409: RegistryModel.putRegistryV2DevicesByDeviceOrExternalIdResponse409,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Claims a device',
      description:
        "Claims a device, associating a device to a user account.\nThe user who claimed a device is the device owner,\nwhich is different from the device vendor.\n\nUnclaimed devices cannot login or send any data to HERE Tracking.\nA claimed device data is stored in HERE Tracking and is available to the\ndevice owner's project, which the device has been claimed to.\n\nWhen a device is claimed, it gets assigned a `trackingId`.\nThis is a unique ID associated with the device data in HERE Tracking.\n\n`trackingId` is different from the `deviceId`.\nThe `deviceId` is permanently associated with the hardware, while the `trackingId`\nis associated with the device data.\nIf the device is later sold or transferred, the `deviceId` remains the same but the\n`trackingId` changes in case the device is reclaimed.\nThis way the new owner cannot access the old data.\n\nIf the user is a member of multiple projects, the target project ID needs to be\nspecified in the `projectId` query parameter (note that this is different from the `appId`).\n\nOnly users with a valid HERE Tracking license are authorized to claim\nnew devices. Claimed devices are associated with the owner\napplication ID, and the total device count is kept up-to-date for billing purposes.\n",
      operationId: 'putRegistryV2DevicesByDeviceOrExternalId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/registry/v2/devices/:deviceOrExternalId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.deleteRegistryV2DevicesByDeviceOrExternalIdParams,
    query: RegistryModel.deleteRegistryV2DevicesByDeviceOrExternalIdQuery,
    headers: RegistryModel.deleteRegistryV2DevicesByDeviceOrExternalIdHeaders,
    response: {
      204: t.Void(),
      400: RegistryModel.deleteRegistryV2DevicesByDeviceOrExternalIdResponse400,
      401: RegistryModel.deleteRegistryV2DevicesByDeviceOrExternalIdResponse401,
      403: RegistryModel.deleteRegistryV2DevicesByDeviceOrExternalIdResponse403,
      404: RegistryModel.deleteRegistryV2DevicesByDeviceOrExternalIdResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Deactivates a device.',
      description:
        'Deactivates a provisioned device.\nThis operation will deactivate the device license (`deviceId` and `deviceSecret`).\nDeactivated devices cannot be claimed anymore.\n\nNOTE: The device must be unclaimed before it can be deactivated.\n',
      operationId: 'deleteRegistryV2DevicesByDeviceOrExternalId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/registry/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: RegistryModel.getRegistryV2HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Registry'],
      summary: 'Gets service health',
      operationId: 'getRegistryV2Health',
    },
  })
  .get('/registry/v2/licenses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RegistryModel.getRegistryV2LicensesQuery,
    headers: RegistryModel.getRegistryV2LicensesHeaders,
    response: {
      200: RegistryModel.getRegistryV2LicensesResponse200,
      400: RegistryModel.getRegistryV2LicensesResponse400,
      401: RegistryModel.getRegistryV2LicensesResponse401,
      403: RegistryModel.getRegistryV2LicensesResponse403,
      404: RegistryModel.getRegistryV2LicensesResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Gets a list user projects along with the license information',
      description:
        'Gets a list of projects the user is a member of, along with the license information details for each project.\n',
      operationId: 'getRegistryV2Licenses',
      security: [{ Bearer: [] }],
    },
  })
  .get('/registry/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: RegistryModel.getRegistryV2VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Registry'],
      summary: 'Gets service version',
      operationId: 'getRegistryV2Version',
    },
  })
  .get('/registry/v2/:trackingId/devices', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.getRegistryV2ByTrackingIdDevicesParams,
    query: RegistryModel.getRegistryV2ByTrackingIdDevicesQuery,
    headers: RegistryModel.getRegistryV2ByTrackingIdDevicesHeaders,
    response: {
      200: RegistryModel.getRegistryV2ByTrackingIdDevicesResponse200,
      400: RegistryModel.getRegistryV2ByTrackingIdDevicesResponse400,
      401: RegistryModel.getRegistryV2ByTrackingIdDevicesResponse401,
      403: RegistryModel.getRegistryV2ByTrackingIdDevicesResponse403,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Lists all the devices provisioned by a user',
      description:
        'Lists all the devices provisioned by a user project identified by the `appId`.\n',
      operationId: 'getRegistryV2ByTrackingIdDevices',
      security: [{ Bearer: [] }],
    },
  })
  .post('/registry/v2/:trackingId/devices', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.postRegistryV2ByTrackingIdDevicesParams,
    query: RegistryModel.postRegistryV2ByTrackingIdDevicesQuery,
    headers: RegistryModel.postRegistryV2ByTrackingIdDevicesHeaders,
    body: RegistryModel.postRegistryV2ByTrackingIdDevicesBody,
    response: {
      202: RegistryModel.postRegistryV2ByTrackingIdDevicesResponse202,
      400: RegistryModel.postRegistryV2ByTrackingIdDevicesResponse400,
      401: RegistryModel.postRegistryV2ByTrackingIdDevicesResponse401,
      403: RegistryModel.postRegistryV2ByTrackingIdDevicesResponse403,
      404: RegistryModel.postRegistryV2ByTrackingIdDevicesResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Creates licenses for multiple devices',
      description:
        "Starts a batch job to create licenses for either physical devices or\nvirtual devices. Virtual devices are meant for cloud-to-cloud use case.\n\nA physical device license is a `deviceId` and `deviceSecret` credential pair. The batch\njob creates a number of physical device licenses specified by the `count`\nparameter in the request body.\nThe response contains an array of `deviceId` and `deviceSecret` pairs.\n\nVirtual devices are identified with an external device ID and the requestor's\nproject `appId`. The virtual device external ID is application-specific\nand the user is free to allocate it as user finds suitable.\nThe external IDs for the virtual devices to be created are specified\nin the `devices` array in request body. For virtual devices\nthe response contains only an array of `deviceId`s, but no `deviceSecret`s.\n\nThe `autoclaim` parameter can only be used when creating virtual devices.\nIf `autoclaim`=`true`, the created virtual devices are immediately claimed\nby the requesting user account. In this case the response contains also\ntracking IDs for the claimed devices.\n",
      operationId: 'postRegistryV2ByTrackingIdDevices',
      security: [{ Bearer: [] }],
    },
  })
  .get('/registry/v2/:trackingId/licenseCount', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.getRegistryV2ByTrackingIdLicenseCountParams,
    headers: RegistryModel.getRegistryV2ByTrackingIdLicenseCountHeaders,
    response: {
      200: RegistryModel.getRegistryV2ByTrackingIdLicenseCountResponse200,
      400: RegistryModel.getRegistryV2ByTrackingIdLicenseCountResponse400,
      401: RegistryModel.getRegistryV2ByTrackingIdLicenseCountResponse401,
      403: RegistryModel.getRegistryV2ByTrackingIdLicenseCountResponse403,
      404: RegistryModel.getRegistryV2ByTrackingIdLicenseCountResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Gets a number of device licenses provisioned by a user',
      description:
        'Gets a number of provisioned device licenses for a user project identified by the `appId`.\n',
      operationId: 'getRegistryV2ByTrackingIdLicenseCount',
      security: [{ Bearer: [] }],
    },
  })
  .post('/registry/v2/:trackingId/one-device', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.postRegistryV2ByTrackingIdOneDeviceParams,
    query: RegistryModel.postRegistryV2ByTrackingIdOneDeviceQuery,
    headers: RegistryModel.postRegistryV2ByTrackingIdOneDeviceHeaders,
    response: {
      201: RegistryModel.postRegistryV2ByTrackingIdOneDeviceResponse201,
      400: RegistryModel.postRegistryV2ByTrackingIdOneDeviceResponse400,
      401: RegistryModel.postRegistryV2ByTrackingIdOneDeviceResponse401,
      403: RegistryModel.postRegistryV2ByTrackingIdOneDeviceResponse403,
      404: RegistryModel.postRegistryV2ByTrackingIdOneDeviceResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Creates a license for a single physical device',
      description:
        'Device license is a `deviceId` and `deviceSecret` credential pair.\nThe created credentials will be returned in the response body.\n\nIf `autoclaim` query parameter is set to `true`, the created device will also be claimed by the same user account.\n',
      operationId: 'postRegistryV2ByTrackingIdOneDevice',
      security: [{ Bearer: [] }],
    },
  })
  .get('/registry/v2/:trackingId/results', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.getRegistryV2ByTrackingIdResultsParams,
    query: RegistryModel.getRegistryV2ByTrackingIdResultsQuery,
    headers: RegistryModel.getRegistryV2ByTrackingIdResultsHeaders,
    response: {
      200: RegistryModel.getRegistryV2ByTrackingIdResultsResponse200,
      400: RegistryModel.getRegistryV2ByTrackingIdResultsResponse400,
      401: RegistryModel.getRegistryV2ByTrackingIdResultsResponse401,
      403: RegistryModel.getRegistryV2ByTrackingIdResultsResponse403,
      404: RegistryModel.getRegistryV2ByTrackingIdResultsResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Gets the multiple device license request job results',
      description:
        'Gets results of a previously created multiple device license request batch job upon its successful completion.\n',
      operationId: 'getRegistryV2ByTrackingIdResults',
      security: [{ Bearer: [] }],
    },
  })
  .get('/registry/v2/:trackingId/status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.getRegistryV2ByTrackingIdStatusParams,
    headers: RegistryModel.getRegistryV2ByTrackingIdStatusHeaders,
    response: {
      200: RegistryModel.getRegistryV2ByTrackingIdStatusResponse200,
      400: RegistryModel.getRegistryV2ByTrackingIdStatusResponse400,
      401: RegistryModel.getRegistryV2ByTrackingIdStatusResponse401,
      403: RegistryModel.getRegistryV2ByTrackingIdStatusResponse403,
      404: RegistryModel.getRegistryV2ByTrackingIdStatusResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Gets the multiple device license request job status',
      description:
        'Checks the progress of a previously created multiple device license request batch job.\n',
      operationId: 'getRegistryV2ByTrackingIdStatus',
      security: [{ Bearer: [] }],
    },
  })
  .get('/registry/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.getRegistryV2ByTrackingIdParams,
    query: RegistryModel.getRegistryV2ByTrackingIdQuery,
    headers: RegistryModel.getRegistryV2ByTrackingIdHeaders,
    response: {
      200: RegistryModel.getRegistryV2ByTrackingIdResponse200,
      400: RegistryModel.getRegistryV2ByTrackingIdResponse400,
      401: RegistryModel.getRegistryV2ByTrackingIdResponse401,
      403: RegistryModel.getRegistryV2ByTrackingIdResponse403,
      404: RegistryModel.getRegistryV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Gets the deviceId',
      description: 'Gets the `deviceId` of a claimed device by its `trackingId`.\n',
      operationId: 'getRegistryV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/registry/v2/:trackingId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.deleteRegistryV2ByTrackingIdParams,
    query: RegistryModel.deleteRegistryV2ByTrackingIdQuery,
    headers: RegistryModel.deleteRegistryV2ByTrackingIdHeaders,
    response: {
      204: t.Void(),
      400: RegistryModel.deleteRegistryV2ByTrackingIdResponse400,
      401: RegistryModel.deleteRegistryV2ByTrackingIdResponse401,
      403: RegistryModel.deleteRegistryV2ByTrackingIdResponse403,
      404: RegistryModel.deleteRegistryV2ByTrackingIdResponse404,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Unclaims a device',
      description:
        'Unclaims a device removing the ownership association between the user and the device. The device data will no longer be accessible to the user. The device can then be reclaimed by a different or the same user.',
      operationId: 'deleteRegistryV2ByTrackingId',
      security: [{ Bearer: [] }],
    },
  })
  .post('/registry/v4/resources/:resourceType/find', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: RegistryModel.postRegistryV4ResourcesByResourceTypeFindParams,
    query: RegistryModel.postRegistryV4ResourcesByResourceTypeFindQuery,
    headers: RegistryModel.postRegistryV4ResourcesByResourceTypeFindHeaders,
    body: RegistryModel.postRegistryV4ResourcesByResourceTypeFindBody,
    response: {
      200: RegistryModel.postRegistryV4ResourcesByResourceTypeFindResponse200,
      400: RegistryModel.postRegistryV4ResourcesByResourceTypeFindResponse400,
      401: RegistryModel.postRegistryV4ResourcesByResourceTypeFindResponse401,
      403: RegistryModel.postRegistryV4ResourcesByResourceTypeFindResponse403,
      404: RegistryModel.postRegistryV4ResourcesByResourceTypeFindResponse404,
      429: RegistryModel.postRegistryV4ResourcesByResourceTypeFindResponse429,
    },
    detail: {
      tags: ['Registry'],
      summary: 'Gets all resources of a resource type',
      description: 'Gets all resources of the resource type `resourceType`.\n',
      operationId: 'postRegistryV4ResourcesByResourceTypeFind',
      security: [{ Bearer: [] }],
    },
  })
