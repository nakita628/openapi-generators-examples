import { Elysia, t } from 'elysia'
import { DevicesModel } from './model'

export const devices = new Elysia()
  .get('/devices/:serial', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceParams,
    response: { 200: DevicesModel.getDeviceResponse200 },
    detail: {
      tags: ['devices', 'configure'],
      summary: 'Return a single device',
      description: 'Return a single device',
      operationId: 'getDevice',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/devices/:serial', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceParams,
    body: DevicesModel.updateDeviceBody,
    response: { 200: DevicesModel.updateDeviceResponse200 },
    detail: {
      tags: ['devices', 'configure'],
      summary: 'Update the attributes of a device',
      description: 'Update the attributes of a device',
      operationId: 'updateDevice',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/appliance/dhcp/subnets', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceApplianceDhcpSubnetsParams,
    response: { 200: DevicesModel.getDeviceApplianceDhcpSubnetsResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'dhcp', 'subnets'],
      summary: 'Return the DHCP subnet information for an appliance',
      description: 'Return the DHCP subnet information for an appliance',
      operationId: 'getDeviceApplianceDhcpSubnets',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/appliance/interfaces/ports/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceApplianceInterfacesPortsUpdateParams,
    body: DevicesModel.createDeviceApplianceInterfacesPortsUpdateBody,
    response: { 200: DevicesModel.createDeviceApplianceInterfacesPortsUpdateResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'interfaces', 'ports', 'update'],
      summary: "Update configurations for an appliance's specified port",
      description: "Update configurations for an appliance's specified port",
      operationId: 'createDeviceApplianceInterfacesPortsUpdate',
    },
  })
  .put('/devices/:serial/appliance/interfaces/ports/:number', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceApplianceInterfacesPortParams,
    body: DevicesModel.updateDeviceApplianceInterfacesPortBody,
    response: { 200: DevicesModel.updateDeviceApplianceInterfacesPortResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'interfaces', 'ports'],
      summary: "Update configurations for an appliance's specified port",
      description: "Update configurations for an appliance's specified port",
      operationId: 'updateDeviceApplianceInterfacesPort',
    },
  })
  .get('/devices/:serial/appliance/performance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceAppliancePerformanceParams,
    query: DevicesModel.getDeviceAppliancePerformanceQuery,
    response: { 200: DevicesModel.getDeviceAppliancePerformanceResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'performance'],
      summary: 'Return the performance score for a single Secure Appliance or Secure Router',
      description:
        'Return the performance score for a single Secure Appliance or Secure Router. Only primary Secure Appliance devices supported. If no data is available, a 204 error code is returned.',
      operationId: 'getDeviceAppliancePerformance',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/appliance/prefixes/delegated', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceAppliancePrefixesDelegatedParams,
    response: { 200: DevicesModel.getDeviceAppliancePrefixesDelegatedResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'prefixes', 'delegated'],
      summary: 'Return current delegated IPv6 prefixes on an appliance.',
      description: 'Return current delegated IPv6 prefixes on an appliance.',
      operationId: 'getDeviceAppliancePrefixesDelegated',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/appliance/prefixes/delegated/vlanAssignments', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceAppliancePrefixesDelegatedVlanAssignmentsParams,
    response: { 200: DevicesModel.getDeviceAppliancePrefixesDelegatedVlanAssignmentsResponse200 },
    detail: {
      tags: ['appliance', 'monitor', 'prefixes', 'delegated', 'vlanAssignments'],
      summary: 'Return prefixes assigned to all IPv6 enabled VLANs on an appliance.',
      description: 'Return prefixes assigned to all IPv6 enabled VLANs on an appliance.',
      operationId: 'getDeviceAppliancePrefixesDelegatedVlanAssignments',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/appliance/radio/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceApplianceRadioSettingsParams,
    response: { 200: DevicesModel.getDeviceApplianceRadioSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'radio', 'settings'],
      summary: 'Return the radio settings of an appliance',
      description: 'Return the radio settings of an appliance',
      operationId: 'getDeviceApplianceRadioSettings',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/devices/:serial/appliance/radio/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceApplianceRadioSettingsParams,
    body: DevicesModel.updateDeviceApplianceRadioSettingsBody,
    response: { 200: DevicesModel.updateDeviceApplianceRadioSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'radio', 'settings'],
      summary: 'Update the radio settings of an appliance',
      description: 'Update the radio settings of an appliance',
      operationId: 'updateDeviceApplianceRadioSettings',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/devices/:serial/appliance/uplinks/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceApplianceUplinksSettingsParams,
    response: { 200: DevicesModel.getDeviceApplianceUplinksSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'uplinks', 'settings'],
      summary: 'Return the uplink settings for a secure router or security appliance',
      description: 'Return the uplink settings for a secure router or security appliance',
      operationId: 'getDeviceApplianceUplinksSettings',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/devices/:serial/appliance/uplinks/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceApplianceUplinksSettingsParams,
    body: DevicesModel.updateDeviceApplianceUplinksSettingsBody,
    response: { 200: DevicesModel.updateDeviceApplianceUplinksSettingsResponse200 },
    detail: {
      tags: ['appliance', 'configure', 'uplinks', 'settings'],
      summary: 'Update the uplink settings for a secure router or security appliance',
      description: 'Update the uplink settings for a secure router or security appliance',
      operationId: 'updateDeviceApplianceUplinksSettings',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/devices/:serial/appliance/vmx/authenticationToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceApplianceVmxAuthenticationTokenParams,
    response: { 201: DevicesModel.createDeviceApplianceVmxAuthenticationTokenResponse201 },
    detail: {
      tags: ['appliance', 'configure', 'vmx', 'authenticationToken'],
      summary: 'Generate a new vMX authentication token',
      description: 'Generate a new vMX authentication token',
      operationId: 'createDeviceApplianceVmxAuthenticationToken',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/devices/:serial/blinkLeds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.blinkDeviceLedsParams,
    body: DevicesModel.blinkDeviceLedsBody,
    response: { 202: DevicesModel.blinkDeviceLedsResponse202 },
    detail: {
      tags: ['devices', 'liveTools'],
      summary: 'Blink the LEDs on a device',
      description:
        'Blink the LEDs on a device.  This endpoint is deprecrated in favor of "/devices/{serial}/liveTools/leds/blink".',
      operationId: 'blinkDeviceLeds',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/camera/analytics/live', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsLiveParams,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsLiveResponse200 },
    detail: {
      tags: ['camera', 'monitor', 'analytics', 'live'],
      summary: 'Returns live state from camera analytics zones',
      description: 'Returns live state from camera analytics zones',
      operationId: 'getDeviceCameraAnalyticsLive',
    },
  })
  .get('/devices/:serial/camera/analytics/overview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsOverviewParams,
    query: DevicesModel.getDeviceCameraAnalyticsOverviewQuery,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsOverviewResponse200 },
    detail: {
      tags: ['camera', 'monitor', 'analytics', 'overview'],
      summary: 'Returns an overview of aggregate analytics data for a timespan',
      description: 'Returns an overview of aggregate analytics data for a timespan',
      operationId: 'getDeviceCameraAnalyticsOverview',
    },
  })
  .get('/devices/:serial/camera/analytics/recent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsRecentParams,
    query: DevicesModel.getDeviceCameraAnalyticsRecentQuery,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsRecentResponse200 },
    detail: {
      tags: ['camera', 'monitor', 'analytics', 'recent'],
      summary: 'Returns most recent record for analytics zones',
      description: 'Returns most recent record for analytics zones',
      operationId: 'getDeviceCameraAnalyticsRecent',
    },
  })
  .get('/devices/:serial/camera/analytics/zones', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsZonesParams,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsZonesResponse200 },
    detail: {
      tags: ['camera', 'monitor', 'analytics', 'zones'],
      summary: 'Returns all configured analytic zones for this camera',
      description: 'Returns all configured analytic zones for this camera',
      operationId: 'getDeviceCameraAnalyticsZones',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .get('/devices/:serial/camera/analytics/zones/:zoneId/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraAnalyticsZoneHistoryParams,
    query: DevicesModel.getDeviceCameraAnalyticsZoneHistoryQuery,
    response: { 200: DevicesModel.getDeviceCameraAnalyticsZoneHistoryResponse200 },
    detail: {
      tags: ['camera', 'monitor', 'analytics', 'zones', 'history'],
      summary: 'Return historical records for analytic zones',
      description: 'Return historical records for analytic zones',
      operationId: 'getDeviceCameraAnalyticsZoneHistory',
    },
  })
  .get('/devices/:serial/camera/clip', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.clipDeviceCameraParams,
    query: DevicesModel.clipDeviceCameraQuery,
    response: { 202: DevicesModel.clipDeviceCameraResponse202 },
    detail: {
      tags: ['camera', 'monitor'],
      summary: 'Generate a video clip of up to 5 minutes long.',
      description: 'Generate a video clip of up to 5 minutes long.',
      operationId: 'clipDeviceCamera',
      security: [{ oauth2: ['camera:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/camera/customAnalytics', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraCustomAnalyticsParams,
    response: { 200: DevicesModel.getDeviceCameraCustomAnalyticsResponse200 },
    detail: {
      tags: ['camera', 'configure', 'customAnalytics'],
      summary: 'Return custom analytics settings for a camera',
      description: 'Return custom analytics settings for a camera',
      operationId: 'getDeviceCameraCustomAnalytics',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .put('/devices/:serial/camera/customAnalytics', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCameraCustomAnalyticsParams,
    body: DevicesModel.updateDeviceCameraCustomAnalyticsBody,
    response: { 200: DevicesModel.updateDeviceCameraCustomAnalyticsResponse200 },
    detail: {
      tags: ['camera', 'configure', 'customAnalytics'],
      summary: 'Update custom analytics settings for a camera',
      description: 'Update custom analytics settings for a camera',
      operationId: 'updateDeviceCameraCustomAnalytics',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .post('/devices/:serial/camera/generateSnapshot', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.generateDeviceCameraSnapshotParams,
    body: DevicesModel.generateDeviceCameraSnapshotBody,
    response: { 202: DevicesModel.generateDeviceCameraSnapshotResponse202 },
    detail: {
      tags: ['camera', 'monitor'],
      summary:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      description:
        'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
      operationId: 'generateDeviceCameraSnapshot',
      security: [{ oauth2: ['camera:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/camera/qualityAndRetention', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraQualityAndRetentionParams,
    response: { 200: DevicesModel.getDeviceCameraQualityAndRetentionResponse200 },
    detail: {
      tags: ['camera', 'configure', 'qualityAndRetention'],
      summary: 'Returns quality and retention settings for the given camera',
      description: 'Returns quality and retention settings for the given camera',
      operationId: 'getDeviceCameraQualityAndRetention',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .put('/devices/:serial/camera/qualityAndRetention', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCameraQualityAndRetentionParams,
    body: DevicesModel.updateDeviceCameraQualityAndRetentionBody,
    response: { 200: DevicesModel.updateDeviceCameraQualityAndRetentionResponse200 },
    detail: {
      tags: ['camera', 'configure', 'qualityAndRetention'],
      summary: 'Update quality and retention settings for the given camera',
      description: 'Update quality and retention settings for the given camera',
      operationId: 'updateDeviceCameraQualityAndRetention',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .get('/devices/:serial/camera/sense', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraSenseParams,
    response: { 200: DevicesModel.getDeviceCameraSenseResponse200 },
    detail: {
      tags: ['camera', 'configure', 'sense'],
      summary: 'Returns sense settings for a given camera',
      description: 'Returns sense settings for a given camera',
      operationId: 'getDeviceCameraSense',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .put('/devices/:serial/camera/sense', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCameraSenseParams,
    body: DevicesModel.updateDeviceCameraSenseBody,
    response: { 200: DevicesModel.updateDeviceCameraSenseResponse200 },
    detail: {
      tags: ['camera', 'configure', 'sense'],
      summary: 'Update sense settings for the given camera',
      description: 'Update sense settings for the given camera',
      operationId: 'updateDeviceCameraSense',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .get('/devices/:serial/camera/sense/objectDetectionModels', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraSenseObjectDetectionModelsParams,
    response: { 200: DevicesModel.getDeviceCameraSenseObjectDetectionModelsResponse200 },
    detail: {
      tags: ['camera', 'configure', 'sense', 'objectDetectionModels'],
      summary: 'Returns the MV Sense object detection model list for the given camera',
      description: 'Returns the MV Sense object detection model list for the given camera',
      operationId: 'getDeviceCameraSenseObjectDetectionModels',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .get('/devices/:serial/camera/video/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraVideoSettingsParams,
    response: { 200: DevicesModel.getDeviceCameraVideoSettingsResponse200 },
    detail: {
      tags: ['camera', 'configure', 'video', 'settings'],
      summary: 'Returns video settings for the given camera',
      description: 'Returns video settings for the given camera',
      operationId: 'getDeviceCameraVideoSettings',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .put('/devices/:serial/camera/video/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCameraVideoSettingsParams,
    body: DevicesModel.updateDeviceCameraVideoSettingsBody,
    response: { 200: DevicesModel.updateDeviceCameraVideoSettingsResponse200 },
    detail: {
      tags: ['camera', 'configure', 'video', 'settings'],
      summary: 'Update video settings for the given camera',
      description: 'Update video settings for the given camera',
      operationId: 'updateDeviceCameraVideoSettings',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .get('/devices/:serial/camera/videoLink', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraVideoLinkParams,
    query: DevicesModel.getDeviceCameraVideoLinkQuery,
    response: { 200: DevicesModel.getDeviceCameraVideoLinkResponse200 },
    detail: {
      tags: ['camera', 'configure', 'videoLink'],
      summary: 'Returns video link to the specified camera',
      description:
        'Returns video link to the specified camera. If a timestamp is supplied, it links to that timestamp.',
      operationId: 'getDeviceCameraVideoLink',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .get('/devices/:serial/camera/wirelessProfiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCameraWirelessProfilesParams,
    response: { 200: DevicesModel.getDeviceCameraWirelessProfilesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'wirelessProfiles'],
      summary: 'Returns wireless profile assigned to the given camera',
      description: 'Returns wireless profile assigned to the given camera',
      operationId: 'getDeviceCameraWirelessProfiles',
      security: [{ oauth2: ['camera:config:read'] }],
    },
  })
  .put('/devices/:serial/camera/wirelessProfiles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCameraWirelessProfilesParams,
    body: DevicesModel.updateDeviceCameraWirelessProfilesBody,
    response: { 200: DevicesModel.updateDeviceCameraWirelessProfilesResponse200 },
    detail: {
      tags: ['camera', 'configure', 'wirelessProfiles'],
      summary: 'Assign wireless profiles to the given camera',
      description:
        'Assign wireless profiles to the given camera. Incremental updates are not supported, all profile assignment need to be supplied at once.',
      operationId: 'updateDeviceCameraWirelessProfiles',
      security: [{ oauth2: ['camera:config:write'] }],
    },
  })
  .put('/devices/:serial/cellular/geolocations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCellularGeolocationsParams,
    body: DevicesModel.updateDeviceCellularGeolocationsBody,
    response: { 200: DevicesModel.updateDeviceCellularGeolocationsResponse200 },
    detail: {
      tags: ['devices', 'configure', 'cellular', 'geolocations'],
      summary: 'Update the enablement of the geolocation feature for a device',
      description: 'Update the enablement of the geolocation feature for a device',
      operationId: 'updateDeviceCellularGeolocations',
    },
  })
  .get('/devices/:serial/cellular/sims', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCellularSimsParams,
    response: { 200: DevicesModel.getDeviceCellularSimsResponse200 },
    detail: {
      tags: ['devices', 'configure', 'cellular', 'sims'],
      summary: 'Return the SIM and APN configurations for a cellular device.',
      description: 'Return the SIM and APN configurations for a cellular device.',
      operationId: 'getDeviceCellularSims',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/devices/:serial/cellular/sims', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCellularSimsParams,
    body: DevicesModel.updateDeviceCellularSimsBody,
    response: { 200: DevicesModel.updateDeviceCellularSimsResponse200 },
    detail: {
      tags: ['devices', 'configure', 'cellular', 'sims'],
      summary: 'Updates the SIM and APN configurations for a cellular device.',
      description: 'Updates the SIM and APN configurations for a cellular device.',
      operationId: 'updateDeviceCellularSims',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/devices/:serial/cellular/uplinks/bands/masks/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceCellularUplinksBandsMasksUpdateParams,
    body: DevicesModel.createDeviceCellularUplinksBandsMasksUpdateBody,
    response: { 200: DevicesModel.createDeviceCellularUplinksBandsMasksUpdateResponse200 },
    detail: {
      tags: ['devices', 'configure', 'cellular', 'uplinks', 'bands', 'masks', 'update'],
      summary: 'Update the cellular band masks for a device',
      description: 'Update the cellular band masks for a device',
      operationId: 'createDeviceCellularUplinksBandsMasksUpdate',
    },
  })
  .get('/devices/:serial/cellularGateway/lan', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCellularGatewayLanParams,
    response: { 200: DevicesModel.getDeviceCellularGatewayLanResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'lan'],
      summary: 'Show the LAN Settings of a MG',
      description: 'Show the LAN Settings of a MG',
      operationId: 'getDeviceCellularGatewayLan',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/devices/:serial/cellularGateway/lan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCellularGatewayLanParams,
    body: DevicesModel.updateDeviceCellularGatewayLanBody,
    response: { 200: DevicesModel.updateDeviceCellularGatewayLanResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'lan'],
      summary: 'Update the LAN Settings for a single MG.',
      description: 'Update the LAN Settings for a single MG.',
      operationId: 'updateDeviceCellularGatewayLan',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .get('/devices/:serial/cellularGateway/portForwardingRules', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceCellularGatewayPortForwardingRulesParams,
    response: { 200: DevicesModel.getDeviceCellularGatewayPortForwardingRulesResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'portForwardingRules'],
      summary: 'Returns the port forwarding rules for a single MG.',
      description: 'Returns the port forwarding rules for a single MG.',
      operationId: 'getDeviceCellularGatewayPortForwardingRules',
      security: [{ oauth2: ['sdwan:config:read'] }],
    },
  })
  .put('/devices/:serial/cellularGateway/portForwardingRules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceCellularGatewayPortForwardingRulesParams,
    body: DevicesModel.updateDeviceCellularGatewayPortForwardingRulesBody,
    response: { 200: DevicesModel.updateDeviceCellularGatewayPortForwardingRulesResponse200 },
    detail: {
      tags: ['cellularGateway', 'configure', 'portForwardingRules'],
      summary: 'Updates the port forwarding rules for a single MG.',
      description: 'Updates the port forwarding rules for a single MG.',
      operationId: 'updateDeviceCellularGatewayPortForwardingRules',
      security: [{ oauth2: ['sdwan:config:write'] }],
    },
  })
  .post('/devices/:serial/certificates/:certificateSerial/revoke', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.revokeDeviceCertificateParams,
    body: DevicesModel.revokeDeviceCertificateBody,
    response: { 200: DevicesModel.revokeDeviceCertificateResponse200 },
    detail: {
      tags: ['devices', 'configure', 'certificates'],
      summary: 'Revoke a device certificate',
      description:
        'Revoke a device certificate. The device and certificate are identified by the path parameters. You may supply a revocation reason in the request body; if omitted, a default reason is applied.',
      operationId: 'revokeDeviceCertificate',
      security: [{ oauth2: ['dashboard:iam:config:write'] }],
    },
  })
  .get('/devices/:serial/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceClientsParams,
    query: DevicesModel.getDeviceClientsQuery,
    response: { 200: DevicesModel.getDeviceClientsResponse200 },
    detail: {
      tags: ['devices', 'monitor', 'clients'],
      summary: 'List the clients of a device, up to a maximum of a month ago',
      description:
        'List the clients of a device, up to a maximum of a month ago. The usage of each client is returned in kilobytes. If the device is a switch, the switchport is returned; otherwise the switchport field is null. Wireless connection metadata reflects the latest available successful association event in the selected period.',
      operationId: 'getDeviceClients',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/arpTable', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsArpTableParams,
    body: DevicesModel.createDeviceLiveToolsArpTableBody,
    response: { 201: DevicesModel.createDeviceLiveToolsArpTableResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'arpTable'],
      summary: 'Enqueue a job to perform a ARP table request for the device',
      description:
        'Enqueue a job to perform a ARP table request for the device. This endpoint currently supports switches, wireless access points, and catalyst routers. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsArpTable',
      callbacks: {
        arpTable: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            arpTableId: {
                              type: 'string',
                              description:
                                'Id of the ARP table request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your ARP table request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                              },
                              description: 'ARP table request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the ARP table request.',
                            },
                            entries: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  ip: {
                                    type: 'string',
                                    description: 'The IP address of the ARP table entry',
                                  },
                                  mac: {
                                    type: 'string',
                                    description: 'The MAC address of the ARP table entry',
                                  },
                                  vlanId: {
                                    type: 'integer',
                                    description:
                                      'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
                                    nullable: true,
                                  },
                                  interface: {
                                    type: 'string',
                                    description:
                                      'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
                                    nullable: true,
                                  },
                                  lastUpdatedAt: {
                                    type: 'string',
                                    format: 'date-time',
                                    description:
                                      'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
                                    nullable: true,
                                  },
                                },
                              },
                              description: 'The ARP table entries',
                            },
                            error: {
                              type: 'string',
                              description: 'An error message for a failed execution',
                              nullable: true,
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/arpTable/:arpTableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsArpTableParams,
    response: { 200: DevicesModel.getDeviceLiveToolsArpTableResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'arpTable'],
      summary: 'Return an ARP table live tool job.',
      description: 'Return an ARP table live tool job.',
      operationId: 'getDeviceLiveToolsArpTable',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/cableTest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsCableTestParams,
    body: DevicesModel.createDeviceLiveToolsCableTestBody,
    response: { 201: DevicesModel.createDeviceLiveToolsCableTestResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'cableTest'],
      summary: 'Enqueue a job to perform a cable test for the device on the specified ports',
      description:
        'Enqueue a job to perform a cable test for the device on the specified ports. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsCableTest',
      callbacks: {
        cableTest: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            cableTestId: {
                              type: 'string',
                              description:
                                'Id of the cable test request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your cable test request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                ports: {
                                  type: 'array',
                                  items: { type: 'string' },
                                  description:
                                    'A list of ports for which to perform the cable test.',
                                },
                              },
                              description: 'Cable test request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the cable test request.',
                            },
                            results: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  port: {
                                    type: 'string',
                                    description: 'The port for which the test was performed.',
                                  },
                                  status: {
                                    type: 'string',
                                    enum: ['down', 'error', 'in-progress', 'up'],
                                    description:
                                      'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
                                  },
                                  speedMbps: {
                                    type: 'integer',
                                    description:
                                      'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
                                  },
                                  error: {
                                    type: 'string',
                                    description:
                                      'If an error occurred during the cable test, the error message will be populated here.',
                                  },
                                  pairs: {
                                    type: 'array',
                                    items: {
                                      type: 'object',
                                      properties: {
                                        index: {
                                          type: 'integer',
                                          enum: [0, 1, 2, 3],
                                          description: 'The index of the twisted pair tested.',
                                        },
                                        status: {
                                          type: 'string',
                                          enum: [
                                            'abnormal',
                                            'couplex',
                                            'fail',
                                            'forced',
                                            'in-progress',
                                            'invalid',
                                            'not-supported',
                                            'ok',
                                            'open',
                                            'open or short',
                                            'short',
                                            'short or abnormal',
                                            'short or couplex',
                                            'unknown',
                                          ],
                                          description:
                                            'The test result of the twisted pair tested.',
                                        },
                                        lengthMeters: {
                                          type: 'integer',
                                          description: 'The detected length of the twisted pair.',
                                        },
                                      },
                                    },
                                    description: 'Results for each twisted pair within the cable.',
                                  },
                                },
                              },
                              description:
                                'Results of the cable test request, one for each requested port.',
                            },
                            error: {
                              type: 'string',
                              description: 'An error message for a failed execution',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/cableTest/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsCableTestParams,
    response: { 200: DevicesModel.getDeviceLiveToolsCableTestResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'cableTest'],
      summary: 'Return a cable test live tool job.',
      description: 'Return a cable test live tool job.',
      operationId: 'getDeviceLiveToolsCableTest',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/leds/blink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsLedsBlinkParams,
    body: DevicesModel.createDeviceLiveToolsLedsBlinkBody,
    response: { 201: DevicesModel.createDeviceLiveToolsLedsBlinkResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'leds', 'blink'],
      summary: 'Enqueue a job to blink LEDs on a device',
      description:
        'Enqueue a job to blink LEDs on a device. This endpoint has a rate limit of one request every 10 seconds.',
      operationId: 'createDeviceLiveToolsLedsBlink',
      callbacks: {
        ledsBlink: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            ledsBlinkId: { type: 'string', description: 'ID of led blink job' },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your leds blink request',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the leds blink request',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                duration: {
                                  type: 'integer',
                                  description: 'The duration to blink leds in seconds',
                                },
                              },
                              description: 'The parameters of the leds blink request',
                            },
                            error: {
                              type: 'string',
                              description:
                                'An error message for a failed Blink LEDs execution, if present',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/leds/blink/:ledsBlinkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsLedsBlinkParams,
    response: { 200: DevicesModel.getDeviceLiveToolsLedsBlinkResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'leds', 'blink'],
      summary: 'Return a blink LEDs job',
      description: 'Return a blink LEDs job',
      operationId: 'getDeviceLiveToolsLedsBlink',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/macTable', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsMacTableParams,
    body: DevicesModel.createDeviceLiveToolsMacTableBody,
    response: { 201: DevicesModel.createDeviceLiveToolsMacTableResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'macTable'],
      summary: 'Enqueue a job to request the MAC table from the device',
      description:
        'Enqueue a job to request the MAC table from the device. Switches currently support this feature. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsMacTable',
      callbacks: {
        macTable: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            macTableId: {
                              type: 'string',
                              description:
                                'ID of the MAC table request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your MAC table request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                mac: {
                                  type: 'string',
                                  description:
                                    "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                                },
                              },
                              description: 'MAC table request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the MAC table request.',
                            },
                            entries: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  mac: {
                                    type: 'string',
                                    description: 'The MAC address of the MAC entry',
                                  },
                                  port: {
                                    type: 'string',
                                    description: 'The name of the interface of the MAC entry',
                                  },
                                  vlanId: {
                                    type: 'integer',
                                    description: 'The vlan id of the MAC entry',
                                  },
                                },
                              },
                              description: 'MAC address table entries',
                            },
                            error: {
                              type: 'string',
                              description: 'An error message for a failed execution',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/macTable/:macTableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsMacTableParams,
    response: { 200: DevicesModel.getDeviceLiveToolsMacTableResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'macTable'],
      summary: 'Return a MAC table live tool job.',
      description: 'Return a MAC table live tool job.',
      operationId: 'getDeviceLiveToolsMacTable',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/multicastRouting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsMulticastRoutingParams,
    body: DevicesModel.createDeviceLiveToolsMulticastRoutingBody,
    response: { 201: DevicesModel.createDeviceLiveToolsMulticastRoutingResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'multicastRouting'],
      summary: 'Enqueue a job to perform a Multicast routing request for the device',
      description:
        'Enqueue a job to perform a Multicast routing request for the device. This endpoint currently supports switches. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsMulticastRouting',
      callbacks: {
        multicastRouting: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            multicastRoutingId: {
                              type: 'string',
                              description:
                                'ID of the Multicast routing request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this URL to check the status of your Multicast routing request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                              },
                              description: 'Multicast routing request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the Multicast routing request.',
                            },
                            interfaces: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  ip: { type: 'string', description: 'Interface IP address' },
                                  name: { type: 'string', description: 'Interface name' },
                                  vrf: {
                                    type: 'string',
                                    description:
                                      'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
                                  },
                                  vrfType: {
                                    type: 'string',
                                    description:
                                      'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
                                  },
                                  ipVersion: {
                                    type: 'string',
                                    description:
                                      'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
                                  },
                                  subnet: {
                                    type: 'string',
                                    description: 'Subnet containing the interface',
                                  },
                                  flags: {
                                    type: 'array',
                                    items: {
                                      type: 'string',
                                      enum: ['DISABLED', 'DOWN', 'DR', 'DVMRP', 'NO-NBR', 'PIM'],
                                    },
                                    description: 'List of flags (unordered)',
                                  },
                                  neighbors: {
                                    type: 'array',
                                    items: { type: 'string' },
                                    description: 'Array of PIM Neighbor IP Addresses',
                                  },
                                },
                              },
                              description: 'The interfaces that have PIM enabled',
                            },
                            routes: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  source: { type: 'string', description: 'Source IP or "Any"' },
                                  group: { type: 'string', description: 'Group IP address' },
                                  vrf: {
                                    type: 'string',
                                    description:
                                      'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
                                  },
                                  ipVersion: {
                                    type: 'string',
                                    description:
                                      'IP version for the route. Included on networks with IOS XE 17.18 or higher',
                                  },
                                  rendezvousPoint: {
                                    type: 'string',
                                    description: 'IP address of the rendezvous point',
                                  },
                                  incomingInterfaceName: {
                                    type: 'string',
                                    description:
                                      'Name of the Virtual Interface traffic is arriving on',
                                  },
                                  outgoingInterfaceNames: {
                                    type: 'array',
                                    items: { type: 'string' },
                                    description: 'Array of outgoing Virtual Interface names',
                                  },
                                  flags: {
                                    type: 'array',
                                    items: {
                                      type: 'string',
                                      enum: [
                                        'ASSERTED',
                                        'CACHE',
                                        'IIF_REG',
                                        'NULL_OIF',
                                        'PMBR',
                                        'REG',
                                        'REG_SUPP',
                                        'RP',
                                        'SG',
                                        'SPT',
                                        'WC',
                                      ],
                                    },
                                    description: 'List of flags (unordered)',
                                  },
                                },
                              },
                              description: 'The multicast routes',
                            },
                            error: { type: 'string', description: 'Description of the error.' },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/multicastRouting/:multicastRoutingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsMulticastRoutingParams,
    response: { 200: DevicesModel.getDeviceLiveToolsMulticastRoutingResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'multicastRouting'],
      summary: 'Return a Multicast routing live tool job.',
      description: 'Return a Multicast routing live tool job.',
      operationId: 'getDeviceLiveToolsMulticastRouting',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/ping', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsPingParams,
    body: DevicesModel.createDeviceLiveToolsPingBody,
    response: { 201: DevicesModel.createDeviceLiveToolsPingResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'ping'],
      summary: 'Enqueue a job to ping a target host from the device',
      description:
        'Enqueue a job to ping a target host from the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPing',
      callbacks: {
        pingHost: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            pingId: {
                              type: 'string',
                              description: 'Id to check the status of your ping request.',
                            },
                            url: {
                              type: 'string',
                              description: 'GET this url to check the status of your ping request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                target: {
                                  type: 'string',
                                  description: 'IP address or FQDN to ping',
                                },
                                count: {
                                  type: 'integer',
                                  description: 'Number of pings to send. [1..5], default 5',
                                },
                              },
                              description: 'Ping request parameters',
                            },
                            status: { type: 'string', description: 'Status of the ping request.' },
                            results: {
                              type: 'object',
                              properties: {
                                sent: { type: 'integer', description: 'Number of packets sent' },
                                received: {
                                  type: 'integer',
                                  description: 'Number of packets received',
                                },
                                loss: {
                                  type: 'object',
                                  properties: {
                                    percentage: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Percentage of packets lost',
                                    },
                                  },
                                  description: 'Lost packets',
                                },
                                latencies: {
                                  type: 'object',
                                  properties: {
                                    minimum: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Minimum latency',
                                    },
                                    average: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Average latency',
                                    },
                                    maximum: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Maximum latency',
                                    },
                                  },
                                  description: 'Packet latency stats',
                                },
                                replies: {
                                  type: 'array',
                                  items: {
                                    type: 'object',
                                    properties: {
                                      sequenceId: {
                                        type: 'integer',
                                        description: 'Sequence ID of the packet',
                                      },
                                      size: {
                                        type: 'integer',
                                        description: 'Size of the packet in bytes',
                                      },
                                      latency: {
                                        type: 'number',
                                        format: 'float',
                                        description: 'Latency of the packet in milliseconds',
                                      },
                                    },
                                  },
                                  description: 'Received packets',
                                },
                              },
                              description: 'Results of the ping request.',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/ping/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsPingParams,
    response: { 200: DevicesModel.getDeviceLiveToolsPingResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'ping'],
      summary: 'Return a ping job',
      description:
        'Return a ping job. Latency unit in response is in milliseconds. Size is in bytes.',
      operationId: 'getDeviceLiveToolsPing',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/pingDevice', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsPingDeviceParams,
    body: DevicesModel.createDeviceLiveToolsPingDeviceBody,
    response: { 201: DevicesModel.createDeviceLiveToolsPingDeviceResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'pingDevice'],
      summary: 'Enqueue a job to check connectivity status to the device',
      description:
        'Enqueue a job to check connectivity status to the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPingDevice',
      callbacks: {
        pingDevice: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            pingId: {
                              type: 'string',
                              description: 'Id to check the status of your ping request.',
                            },
                            url: {
                              type: 'string',
                              description: 'GET this url to check the status of your ping request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                count: {
                                  type: 'integer',
                                  description: 'Number of pings to send. [1..5], default 5',
                                },
                              },
                              description: 'Ping request parameters',
                            },
                            status: { type: 'string', description: 'Status of the ping request.' },
                            results: {
                              type: 'object',
                              properties: {
                                sent: { type: 'integer', description: 'Number of packets sent' },
                                received: {
                                  type: 'integer',
                                  description: 'Number of packets received',
                                },
                                loss: {
                                  type: 'object',
                                  properties: {
                                    percentage: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Percentage of packets lost',
                                    },
                                  },
                                  description: 'Lost packets',
                                },
                                latencies: {
                                  type: 'object',
                                  properties: {
                                    minimum: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Minimum latency',
                                    },
                                    average: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Average latency',
                                    },
                                    maximum: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Maximum latency',
                                    },
                                  },
                                  description: 'Packet latency stats',
                                },
                                replies: {
                                  type: 'array',
                                  items: {
                                    type: 'object',
                                    properties: {
                                      sequenceId: {
                                        type: 'integer',
                                        description: 'Sequence ID of the packet',
                                      },
                                      size: {
                                        type: 'integer',
                                        description: 'Size of the packet in bytes',
                                      },
                                      latency: {
                                        type: 'number',
                                        format: 'float',
                                        description: 'Latency of the packet in milliseconds',
                                      },
                                    },
                                  },
                                  description: 'Received packets',
                                },
                              },
                              description: 'Results of the ping request.',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/pingDevice/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsPingDeviceParams,
    response: { 200: DevicesModel.getDeviceLiveToolsPingDeviceResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'pingDevice'],
      summary: 'Return a ping device job',
      description:
        'Return a ping device job. Latency unit in response is in milliseconds. Size is in bytes.',
      operationId: 'getDeviceLiveToolsPingDevice',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/ports/cycle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsPortsCycleParams,
    body: DevicesModel.createDeviceLiveToolsPortsCycleBody,
    response: { 201: DevicesModel.createDeviceLiveToolsPortsCycleResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'ports', 'cycle'],
      summary: 'Enqueue a job to perform a cycle port for the device on the specified ports',
      description:
        'Enqueue a job to perform a cycle port for the device on the specified ports. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPortsCycle',
      callbacks: {
        cyclePort: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            cyclePortId: {
                              type: 'string',
                              description: 'ID of the cycle port request',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this URL to check the status of your cycle port request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                ports: {
                                  type: 'array',
                                  items: { type: 'string' },
                                  description: 'A list of ports to cycle',
                                },
                              },
                              description: 'Cycle port request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the cycle port request',
                            },
                            error: {
                              type: 'string',
                              description:
                                'An error message for a failed cycle port execution, if present',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/ports/cycle/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsPortsCycleParams,
    response: { 200: DevicesModel.getDeviceLiveToolsPortsCycleResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'ports', 'cycle'],
      summary: 'Return a cycle port live tool job.',
      description: 'Return a cycle port live tool job.',
      operationId: 'getDeviceLiveToolsPortsCycle',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/ports/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsPortsStatusParams,
    body: DevicesModel.createDeviceLiveToolsPortsStatusBody,
    response: { 201: DevicesModel.createDeviceLiveToolsPortsStatusResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'ports', 'status'],
      summary: 'Enqueue a job to retrieve port status for a device',
      description:
        'Enqueue a job to retrieve port status for a device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsPortsStatus',
      callbacks: {
        portStatus: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            jobId: {
                              type: 'string',
                              description:
                                'Id of the port status request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your port status request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                              },
                              description: 'Port status request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the port status request.',
                            },
                            results: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  portId: {
                                    type: 'integer',
                                    description: 'The identifier for the port',
                                  },
                                  interface: {
                                    type: 'object',
                                    properties: {
                                      name: {
                                        type: 'string',
                                        description: 'The full interface identifier for this port',
                                      },
                                      slot: {
                                        type: 'integer',
                                        description: 'The slot for this port',
                                      },
                                      subslot: {
                                        type: 'integer',
                                        description: 'The subslot for this port',
                                      },
                                      number: {
                                        type: 'integer',
                                        description: 'The leaf interface number for this port',
                                      },
                                    },
                                    description:
                                      'The structured interface identifier for this port',
                                  },
                                  speed: {
                                    type: 'string',
                                    description: 'The negotiated port speed',
                                  },
                                  status: {
                                    type: 'string',
                                    enum: ['connected', 'disconnected'],
                                    description: 'The current link status of the port',
                                  },
                                  duplex: {
                                    type: 'boolean',
                                    description: 'Whether the port is in full-duplex mode',
                                  },
                                  enabled: {
                                    type: 'boolean',
                                    description: 'Whether the port is administratively enabled',
                                  },
                                  power: {
                                    type: 'object',
                                    properties: {
                                      isDrawing: {
                                        type: 'boolean',
                                        description: 'Whether the port is drawing power',
                                      },
                                    },
                                    description: 'Power state of the port',
                                  },
                                },
                              },
                              description: 'Port status results',
                            },
                            errors: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'Any errors encountered while retrieving port status',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/ports/status/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsPortsStatusParams,
    response: { 200: DevicesModel.getDeviceLiveToolsPortsStatusResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'ports', 'status'],
      summary: 'Return a port status live tool job.',
      description: 'Return a port status live tool job.',
      operationId: 'getDeviceLiveToolsPortsStatus',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/power/usage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsPowerUsageParams,
    body: DevicesModel.createDeviceLiveToolsPowerUsageBody,
    response: { 201: DevicesModel.createDeviceLiveToolsPowerUsageResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'power', 'usage'],
      summary:
        "Enqueues a live tool job that retrieves details about a device's overall power usage",
      description:
        "Enqueues a live tool job that retrieves details about a device's overall power usage. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.",
      operationId: 'createDeviceLiveToolsPowerUsage',
      callbacks: {
        powerUsage: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            jobId: {
                              type: 'string',
                              description:
                                'Id of the power usage request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your power usage request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                              },
                              description: 'Power usage request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the power usage request.',
                            },
                            results: {
                              type: 'object',
                              properties: {
                                instant: {
                                  type: 'number',
                                  format: 'float',
                                  description:
                                    'Instantaneous device power usage measured when this job result was generated.',
                                },
                                peak: {
                                  type: 'number',
                                  format: 'float',
                                  description:
                                    'Highest device power usage observed since the last reboot.',
                                },
                                budget: {
                                  type: 'number',
                                  format: 'float',
                                  description:
                                    'Total power reserved for the device, defined by hardware and system specifications.',
                                },
                              },
                              description:
                                'Power values, in watts, reported by the device for this job result.',
                            },
                            errors: {
                              type: 'array',
                              items: { type: 'string' },
                              description:
                                'Any errors encountered while retrieving power usage details',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/power/usage/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsPowerUsageParams,
    response: { 200: DevicesModel.getDeviceLiveToolsPowerUsageResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'power', 'usage'],
      summary:
        "Retrieve the status and results of a previously created live tool job fetching details about a device's overall power usage.",
      description:
        "Retrieve the status and results of a previously created live tool job fetching details about a device's overall power usage.",
      operationId: 'getDeviceLiveToolsPowerUsage',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/route/details', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsRouteDetailParams,
    body: DevicesModel.createDeviceLiveToolsRouteDetailBody,
    response: { 201: DevicesModel.createDeviceLiveToolsRouteDetailResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'route', 'details'],
      summary: 'Enqueue a live tool job to fetch route details from a device.',
      description: 'Enqueue a live tool job to fetch route details from a device.',
      operationId: 'createDeviceLiveToolsRouteDetail',
      callbacks: {
        routeDetails: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            jobId: {
                              type: 'string',
                              description:
                                'ID of the route details request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this URL to check the status of your route details request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number.' },
                                type: {
                                  type: 'string',
                                  enum: ['BGP'],
                                  description:
                                    "The route type to inspect. The only supported value is 'BGP'.",
                                },
                                vrf: {
                                  type: 'object',
                                  properties: {
                                    name: {
                                      type: 'string',
                                      description: 'The name of the route VRF.',
                                    },
                                  },
                                  description: 'The route VRF to inspect.',
                                },
                                destination: {
                                  type: 'object',
                                  properties: {
                                    subnet: {
                                      type: 'string',
                                      description: 'The destination subnet in CIDR format.',
                                    },
                                  },
                                  description: 'The route destination to inspect.',
                                },
                                nextHop: {
                                  type: 'object',
                                  properties: {
                                    address: {
                                      type: 'string',
                                      description: 'The IP address of the next hop.',
                                    },
                                  },
                                  description: 'The next hop to inspect.',
                                },
                              },
                              description: 'Route details request parameters.',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the route details request.',
                            },
                            results: {
                              type: 'object',
                              properties: {
                                isActive: {
                                  type: 'boolean',
                                  description: 'Whether the device reports the route as active.',
                                },
                                bgp: {
                                  type: 'object',
                                  properties: {
                                    type: {
                                      type: 'string',
                                      enum: ['EBGP', 'IBGP'],
                                      description: 'The BGP route type reported by the device.',
                                    },
                                    metrics: {
                                      type: 'object',
                                      properties: {
                                        localPreference: {
                                          type: 'integer',
                                          description:
                                            'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                                        },
                                        multiExitDiscriminator: {
                                          type: 'integer',
                                          description:
                                            'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                                        },
                                        weight: {
                                          type: 'integer',
                                          description:
                                            'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                                        },
                                      },
                                      description: 'BGP route metrics reported by the device.',
                                    },
                                    autonomousSystem: {
                                      type: 'object',
                                      properties: {
                                        path: {
                                          type: 'array',
                                          items: { type: 'integer' },
                                          description:
                                            'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                                        },
                                      },
                                      description:
                                        'BGP autonomous system details reported by the device.',
                                    },
                                    communities: {
                                      type: 'object',
                                      properties: {
                                        extended: {
                                          type: 'array',
                                          items: { type: 'string' },
                                          description:
                                            'Extended BGP community values reported by the device.',
                                        },
                                      },
                                      description: 'BGP community details reported by the device.',
                                    },
                                  },
                                  description: 'BGP route details returned by the device.',
                                },
                              },
                              description:
                                'Route details returned by the device for this job result.',
                            },
                            errors: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'Any errors encountered while retrieving route details.',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/route/details/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsRouteDetailParams,
    response: { 200: DevicesModel.getDeviceLiveToolsRouteDetailResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'route', 'details'],
      summary: 'Return a route details live tool job for a device.',
      description: 'Return a route details live tool job for a device.',
      operationId: 'getDeviceLiveToolsRouteDetail',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/routingTable/lookups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsRoutingTableLookupParams,
    body: DevicesModel.createDeviceLiveToolsRoutingTableLookupBody,
    response: { 201: DevicesModel.createDeviceLiveToolsRoutingTableLookupResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'routingTable', 'lookups'],
      summary: 'Enqueue a job to perform a routing table lookup request for a device',
      description:
        'Enqueue a job to perform a routing table lookup request for a device. The routing table lookup request fetches a specific set of routes based on filters. Any combination of search filters can be applied. Only Cisco Secure Routers are supported.',
      operationId: 'createDeviceLiveToolsRoutingTableLookup',
      callbacks: {
        routingTable: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            lookupId: {
                              type: 'string',
                              description:
                                'Id of the route table lookup request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your routing table lookup request.',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                type: {
                                  type: 'string',
                                  enum: [
                                    'BGP',
                                    'EIGRP',
                                    'HSRP',
                                    'IGRP',
                                    'ISIS',
                                    'LISP',
                                    'NAT',
                                    'ND',
                                    'NHRP',
                                    'OMP',
                                    'OSPF',
                                    'RIP',
                                    'default WAN',
                                    'direct',
                                    'static',
                                  ],
                                  description: 'The type of route defined',
                                },
                                destination: {
                                  type: 'object',
                                  properties: {
                                    address: {
                                      type: 'string',
                                      description:
                                        'The destination IP address to find a longest prefix match route',
                                    },
                                    subnet: {
                                      type: 'string',
                                      description:
                                        'The destination subnet in CIDR format to find matching routes',
                                    },
                                  },
                                  description: 'The destination details to lookup',
                                },
                                nextHop: {
                                  type: 'object',
                                  properties: {
                                    address: {
                                      type: 'string',
                                      description: 'The IP address of the next hop',
                                    },
                                  },
                                  description: 'The next hop to lookup',
                                },
                                vpn: {
                                  type: 'object',
                                  properties: {
                                    peer: {
                                      type: 'object',
                                      properties: {
                                        id: {
                                          type: 'string',
                                          description: 'The Network ID of the VPN peer',
                                        },
                                      },
                                      description: 'The VPN peer to lookup',
                                    },
                                  },
                                  description: 'VPN related search criteria',
                                },
                                vrf: {
                                  type: 'object',
                                  properties: {
                                    names: {
                                      type: 'array',
                                      items: { type: 'string' },
                                      description:
                                        'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                                    },
                                  },
                                  description:
                                    'Virtual routing and forwarding (VRF) search criteria',
                                },
                              },
                              description: 'Routing table lookup request parameters',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the routing table lookup request.',
                            },
                            entries: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  type: {
                                    type: 'string',
                                    enum: [
                                      'BGP',
                                      'EIGRP',
                                      'HSRP',
                                      'IGRP',
                                      'ISIS',
                                      'LISP',
                                      'NAT',
                                      'ND',
                                      'NHRP',
                                      'OMP',
                                      'OSPF',
                                      'RIP',
                                      'default WAN',
                                      'direct',
                                      'static',
                                    ],
                                    description: 'The type of route defined',
                                  },
                                  subnet: {
                                    type: 'string',
                                    description: 'The subnet of the route in CIDR format',
                                  },
                                  nextHops: {
                                    type: 'array',
                                    items: {
                                      type: 'object',
                                      properties: {
                                        number: {
                                          type: 'integer',
                                          description:
                                            'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                                        },
                                        address: {
                                          type: 'string',
                                          description: 'The IP address of the next hop',
                                        },
                                        vlan: {
                                          type: 'object',
                                          properties: {
                                            id: { type: 'string', description: 'VLAN ID' },
                                            name: { type: 'string', description: 'VLAN name' },
                                          },
                                          description: 'The VLAN associated with this next hop',
                                        },
                                        vpn: {
                                          type: 'object',
                                          properties: {
                                            peer: {
                                              type: 'object',
                                              properties: {
                                                id: {
                                                  type: 'string',
                                                  description: 'The Network ID of the VPN peer',
                                                },
                                                name: {
                                                  type: 'string',
                                                  description: 'The name of the VPN peer',
                                                },
                                              },
                                              description: 'The VPN peer details',
                                            },
                                          },
                                          description:
                                            'The VPN peer details, if the next hop is a VPN peer',
                                        },
                                      },
                                    },
                                    description:
                                      'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
                                  },
                                  ipVersion: {
                                    type: 'string',
                                    enum: ['ipv4', 'ipv6'],
                                    description: "The IP version of the route'",
                                  },
                                  vrf: {
                                    type: 'object',
                                    properties: {
                                      name: { type: 'string', description: 'VRF name' },
                                    },
                                    description: 'The VRF details for the route',
                                  },
                                },
                              },
                              description: 'Routing table entries that match the search criteria',
                            },
                            errors: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'An error message for a failed execution',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/routingTable/lookups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsRoutingTableLookupParams,
    response: { 200: DevicesModel.getDeviceLiveToolsRoutingTableLookupResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'routingTable', 'lookups'],
      summary: 'Return a routing table live tool lookup job for a device',
      description:
        'Return a routing table live tool lookup job for a device. The response contains the details of the job, including the filters used for the routing table lookup request and the results of the request if the job has completed. Only Cisco Secure Routers are supported.',
      operationId: 'getDeviceLiveToolsRoutingTableLookup',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/routingTable/summaries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsRoutingTableSummaryParams,
    body: DevicesModel.createDeviceLiveToolsRoutingTableSummaryBody,
    response: { 201: DevicesModel.createDeviceLiveToolsRoutingTableSummaryResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'routingTable', 'summaries'],
      summary: 'Enqueue a routing table summary job for a device',
      description:
        'Enqueue a routing table summary job for a device. The job fetches summary data such as route counts by VRF and protocol. Only Cisco Secure Routers are supported.',
      operationId: 'createDeviceLiveToolsRoutingTableSummary',
      callbacks: {
        routingTable: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            summaryId: {
                              type: 'string',
                              description:
                                'Id of the route table summary request. Used to check the status of the request.',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your routing table summary request.',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the routing table summary request.',
                            },
                            counts: {
                              type: 'object',
                              properties: {
                                total: {
                                  type: 'integer',
                                  description: 'Total number of routes in the routing table',
                                },
                                byVrf: {
                                  type: 'array',
                                  items: {
                                    type: 'object',
                                    properties: {
                                      name: { type: 'string', description: 'Name of the VRF' },
                                      byProtocol: {
                                        type: 'object',
                                        properties: {
                                          ipv4: {
                                            type: 'object',
                                            properties: {
                                              total: {
                                                type: 'integer',
                                                description:
                                                  'The total IPv4 route count in the VRF',
                                              },
                                            },
                                            description: 'The IPv4 counts in the VRF',
                                          },
                                          ipv6: {
                                            type: 'object',
                                            properties: {
                                              total: {
                                                type: 'integer',
                                                description:
                                                  'The total IPv6 route count in the VRF',
                                              },
                                            },
                                            description: 'The IPv6 counts in the VRF',
                                          },
                                        },
                                        description: 'Routing table counts by protocol',
                                      },
                                    },
                                  },
                                  description: 'Routing table counts by VRF',
                                },
                              },
                              description: 'Routing table summary counts',
                            },
                            errors: {
                              type: 'array',
                              items: { type: 'string' },
                              description: 'An error message for a failed execution',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['sdwan:telemetry:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/routingTable/summaries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsRoutingTableSummaryParams,
    response: { 200: DevicesModel.getDeviceLiveToolsRoutingTableSummaryResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'routingTable', 'summaries'],
      summary: 'Return the status and result of a routing table summary job',
      description:
        'Return the status and result of a routing table summary job. The result consists of summary data such as route counts by VRF and protocol. Only Cisco Secure Routers are supported.',
      operationId: 'getDeviceLiveToolsRoutingTableSummary',
      security: [{ oauth2: ['sdwan:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/throughputTest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsThroughputTestParams,
    body: DevicesModel.createDeviceLiveToolsThroughputTestBody,
    response: { 201: DevicesModel.createDeviceLiveToolsThroughputTestResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'throughputTest'],
      summary:
        'Enqueue a job to test a device throughput, the test will run for 10 secs to test throughput',
      description:
        'Enqueue a job to test a device throughput, the test will run for 10 secs to test throughput. This endpoint has a rate limit of one request every five seconds per device.',
      operationId: 'createDeviceLiveToolsThroughputTest',
      callbacks: {
        throughputTest: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            throughputTestId: {
                              type: 'string',
                              description: 'ID of throughput test job',
                            },
                            url: {
                              type: 'string',
                              description:
                                'GET this url to check the status of your throughput test request',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the throughput test request',
                            },
                            result: {
                              type: 'object',
                              properties: {
                                speeds: {
                                  type: 'object',
                                  properties: {
                                    downstream: {
                                      type: 'number',
                                      format: 'float',
                                      description: 'Shows the download speed from shard (Mbps)',
                                    },
                                  },
                                  description: 'Shows the speeds (Mbps)',
                                },
                              },
                              description: 'Result of the throughput test request',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                              },
                              description: 'The parameters of the throughput test request',
                            },
                            error: { type: 'string', description: 'Description of the error.' },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/throughputTest/:throughputTestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsThroughputTestParams,
    response: { 200: DevicesModel.getDeviceLiveToolsThroughputTestResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'throughputTest'],
      summary: 'Return a throughput test job',
      description: 'Return a throughput test job',
      operationId: 'getDeviceLiveToolsThroughputTest',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .post('/devices/:serial/liveTools/wakeOnLan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceLiveToolsWakeOnLanParams,
    body: DevicesModel.createDeviceLiveToolsWakeOnLanBody,
    response: { 201: DevicesModel.createDeviceLiveToolsWakeOnLanResponse201 },
    detail: {
      tags: ['devices', 'liveTools', 'wakeOnLan'],
      summary: 'Enqueue a job to send a Wake-on-LAN packet from the device',
      description:
        'Enqueue a job to send a Wake-on-LAN packet from the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
      operationId: 'createDeviceLiveToolsWakeOnLan',
      callbacks: {
        wakeOnLan: {
          '{$request.body#/callback/url}': {
            post: {
              requestBody: {
                required: true,
                description: 'Callback payload',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        organization: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        network: {
                          type: 'object',
                          properties: { id: { type: 'string' }, name: { type: 'string' } },
                        },
                        sentAt: { type: 'string' },
                        callbackId: { type: 'string' },
                        message: {
                          type: 'object',
                          properties: {
                            wakeOnLanId: {
                              type: 'string',
                              description: 'ID of the Wake-on-LAN job',
                            },
                            url: {
                              type: 'string',
                              description: 'GET this url to check the status of your ping request',
                            },
                            status: {
                              type: 'string',
                              enum: ['complete', 'failed', 'new', 'ready', 'running', 'scheduled'],
                              description: 'Status of the Wake-on-LAN request',
                            },
                            request: {
                              type: 'object',
                              properties: {
                                serial: { type: 'string', description: 'Device serial number' },
                                vlanId: {
                                  type: 'integer',
                                  description: "The target's VLAN (1 to 4094)",
                                },
                                mac: { type: 'string', description: "The target's MAC address" },
                              },
                              description: 'The parameters of the Wake-on-LAN request',
                            },
                            error: {
                              type: 'string',
                              description: 'An error message for a failed execution',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
              responses: {
                '2XX': { description: 'Your server return this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/liveTools/wakeOnLan/:wakeOnLanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLiveToolsWakeOnLanParams,
    response: { 200: DevicesModel.getDeviceLiveToolsWakeOnLanResponse200 },
    detail: {
      tags: ['devices', 'liveTools', 'wakeOnLan'],
      summary: 'Return a Wake-on-LAN job',
      description: 'Return a Wake-on-LAN job',
      operationId: 'getDeviceLiveToolsWakeOnLan',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .get('/devices/:serial/lldpCdp', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLldpCdpParams,
    response: { 200: DevicesModel.getDeviceLldpCdpResponse200 },
    detail: {
      tags: ['devices', 'monitor', 'lldpCdp'],
      summary: 'List LLDP and CDP information for a device',
      description: 'List LLDP and CDP information for a device',
      operationId: 'getDeviceLldpCdp',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/lossAndLatencyHistory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceLossAndLatencyHistoryParams,
    query: DevicesModel.getDeviceLossAndLatencyHistoryQuery,
    response: { 200: DevicesModel.getDeviceLossAndLatencyHistoryResponse200 },
    detail: {
      tags: ['devices', 'monitor', 'uplinks', 'lossAndLatencyHistory'],
      summary:
        'Get the uplink loss percentage and latency in milliseconds, and goodput in kilobits per second for MX, MG and Z devices.',
      description:
        'Get the uplink loss percentage and latency in milliseconds, and goodput in kilobits per second for MX, MG and Z devices.',
      operationId: 'getDeviceLossAndLatencyHistory',
      security: [{ oauth2: ['dashboard:general:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/managementInterface', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceManagementInterfaceParams,
    response: { 200: DevicesModel.getDeviceManagementInterfaceResponse200 },
    detail: {
      tags: ['devices', 'configure', 'managementInterface'],
      summary: 'Return the management interface settings for a device',
      description: 'Return the management interface settings for a device',
      operationId: 'getDeviceManagementInterface',
      security: [{ oauth2: ['dashboard:general:config:read'] }],
    },
  })
  .put('/devices/:serial/managementInterface', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceManagementInterfaceParams,
    body: DevicesModel.updateDeviceManagementInterfaceBody,
    response: { 200: DevicesModel.updateDeviceManagementInterfaceResponse200 },
    detail: {
      tags: ['devices', 'configure', 'managementInterface'],
      summary: 'Update the management interface settings for a device',
      description: 'Update the management interface settings for a device',
      operationId: 'updateDeviceManagementInterface',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .post('/devices/:serial/reboot', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.rebootDeviceParams,
    response: { 202: DevicesModel.rebootDeviceResponse202 },
    detail: {
      tags: ['devices', 'liveTools'],
      summary: 'Reboot a device',
      description:
        'Reboot a device. This endpoint has a sustained rate limit of one request every 60 seconds.',
      operationId: 'rebootDevice',
      security: [{ oauth2: ['dashboard:general:config:write'] }],
    },
  })
  .get('/devices/:serial/sensor/commands', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSensorCommandsParams,
    query: DevicesModel.getDeviceSensorCommandsQuery,
    response: { 200: DevicesModel.getDeviceSensorCommandsResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'commands'],
      summary: 'Returns a historical log of all commands',
      description: 'Returns a historical log of all commands',
      operationId: 'getDeviceSensorCommands',
      security: [{ oauth2: ['sensor:config:read'] }],
    },
  })
  .post('/devices/:serial/sensor/commands', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceSensorCommandParams,
    body: DevicesModel.createDeviceSensorCommandBody,
    response: { 201: DevicesModel.createDeviceSensorCommandResponse201 },
    detail: {
      tags: ['sensor', 'configure', 'commands'],
      summary: 'Sends a command to a sensor',
      description: 'Sends a command to a sensor',
      operationId: 'createDeviceSensorCommand',
      security: [{ oauth2: ['sensor:config:write'] }],
    },
  })
  .get('/devices/:serial/sensor/commands/:commandId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSensorCommandParams,
    response: { 200: DevicesModel.getDeviceSensorCommandResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'commands'],
      summary: "Returns information about the command's execution, including the status",
      description: "Returns information about the command's execution, including the status",
      operationId: 'getDeviceSensorCommand',
      security: [{ oauth2: ['sensor:config:read'] }],
    },
  })
  .get('/devices/:serial/sensor/relationships', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSensorRelationshipsParams,
    response: { 200: DevicesModel.getDeviceSensorRelationshipsResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'relationships'],
      summary: 'List the sensor roles for a given sensor or camera device.',
      description: 'List the sensor roles for a given sensor or camera device.',
      operationId: 'getDeviceSensorRelationships',
      security: [{ oauth2: ['sensor:config:read'] }],
    },
  })
  .put('/devices/:serial/sensor/relationships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceSensorRelationshipsParams,
    body: DevicesModel.updateDeviceSensorRelationshipsBody,
    response: { 200: DevicesModel.updateDeviceSensorRelationshipsResponse200 },
    detail: {
      tags: ['sensor', 'configure', 'relationships'],
      summary: 'Assign one or more sensor roles to a given sensor or camera device.',
      description: 'Assign one or more sensor roles to a given sensor or camera device.',
      operationId: 'updateDeviceSensorRelationships',
      security: [{ oauth2: ['sensor:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/ports', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchPortsParams,
    response: { 200: DevicesModel.getDeviceSwitchPortsResponse200 },
    detail: {
      tags: ['switch', 'configure', 'ports'],
      summary: 'List the switch ports for a switch',
      description: 'List the switch ports for a switch',
      operationId: 'getDeviceSwitchPorts',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/devices/:serial/switch/ports/cycle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.cycleDeviceSwitchPortsParams,
    body: DevicesModel.cycleDeviceSwitchPortsBody,
    response: { 200: DevicesModel.cycleDeviceSwitchPortsResponse200 },
    detail: {
      tags: ['switch', 'liveTools', 'ports'],
      summary: 'Cycle a set of switch ports on non-Catalyst MS devices',
      description:
        'Cycle a set of switch ports on non-Catalyst MS devices. For Catalyst support, use /devices/{serial}/liveTools/ports/cycle, which supports all switch product families.',
      operationId: 'cycleDeviceSwitchPorts',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/ports/statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchPortsStatusesParams,
    query: DevicesModel.getDeviceSwitchPortsStatusesQuery,
    response: { 200: DevicesModel.getDeviceSwitchPortsStatusesResponse200 },
    detail: {
      tags: ['switch', 'monitor', 'ports', 'statuses'],
      summary: 'Return the status for all the ports of a switch',
      description: 'Return the status for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatuses',
      security: [{ oauth2: ['switch:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/switch/ports/statuses/packets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchPortsStatusesPacketsParams,
    query: DevicesModel.getDeviceSwitchPortsStatusesPacketsQuery,
    response: { 200: DevicesModel.getDeviceSwitchPortsStatusesPacketsResponse200 },
    detail: {
      tags: ['switch', 'monitor', 'ports', 'statuses', 'packets'],
      summary: 'Return the packet counters for all the ports of a switch',
      description: 'Return the packet counters for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatusesPackets',
      security: [{ oauth2: ['switch:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/switch/ports/:portId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchPortParams,
    response: { 200: DevicesModel.getDeviceSwitchPortResponse200 },
    detail: {
      tags: ['switch', 'configure', 'ports'],
      summary: 'Return a switch port',
      description: 'Return a switch port',
      operationId: 'getDeviceSwitchPort',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/devices/:serial/switch/ports/:portId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceSwitchPortParams,
    body: DevicesModel.updateDeviceSwitchPortBody,
    response: { 200: DevicesModel.updateDeviceSwitchPortResponse200 },
    detail: {
      tags: ['switch', 'configure', 'ports'],
      summary: 'Update a switch port',
      description: 'Update a switch port',
      operationId: 'updateDeviceSwitchPort',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/routing/interfaces', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchRoutingInterfacesParams,
    query: DevicesModel.getDeviceSwitchRoutingInterfacesQuery,
    response: { 200: DevicesModel.getDeviceSwitchRoutingInterfacesResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'interfaces'],
      summary: 'List layer 3 interfaces for a switch',
      description:
        'List layer 3 interfaces for a switch. Those for a stack may be found under switch stack routing.',
      operationId: 'getDeviceSwitchRoutingInterfaces',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/devices/:serial/switch/routing/interfaces', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceSwitchRoutingInterfaceParams,
    body: DevicesModel.createDeviceSwitchRoutingInterfaceBody,
    response: { 201: DevicesModel.createDeviceSwitchRoutingInterfaceResponse201 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'interfaces'],
      summary: 'Create a layer 3 interface for a switch',
      description: 'Create a layer 3 interface for a switch',
      operationId: 'createDeviceSwitchRoutingInterface',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/routing/interfaces/:interfaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchRoutingInterfaceParams,
    response: { 200: DevicesModel.getDeviceSwitchRoutingInterfaceResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'interfaces'],
      summary: 'Return a layer 3 interface for a switch',
      description: 'Return a layer 3 interface for a switch',
      operationId: 'getDeviceSwitchRoutingInterface',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/devices/:serial/switch/routing/interfaces/:interfaceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceSwitchRoutingInterfaceParams,
    body: DevicesModel.updateDeviceSwitchRoutingInterfaceBody,
    response: { 200: DevicesModel.updateDeviceSwitchRoutingInterfaceResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'interfaces'],
      summary: 'Update a layer 3 interface for a switch',
      description: 'Update a layer 3 interface for a switch',
      operationId: 'updateDeviceSwitchRoutingInterface',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .delete('/devices/:serial/switch/routing/interfaces/:interfaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.deleteDeviceSwitchRoutingInterfaceParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['switch', 'configure', 'routing', 'interfaces'],
      summary: 'Delete a layer 3 interface from the switch',
      description: 'Delete a layer 3 interface from the switch',
      operationId: 'deleteDeviceSwitchRoutingInterface',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchRoutingInterfaceDhcpParams,
    response: { 200: DevicesModel.getDeviceSwitchRoutingInterfaceDhcpResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'interfaces', 'dhcp'],
      summary: 'Return a layer 3 interface DHCP configuration for a switch',
      description: 'Return a layer 3 interface DHCP configuration for a switch',
      operationId: 'getDeviceSwitchRoutingInterfaceDhcp',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/devices/:serial/switch/routing/interfaces/:interfaceId/dhcp', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceSwitchRoutingInterfaceDhcpParams,
    body: DevicesModel.updateDeviceSwitchRoutingInterfaceDhcpBody,
    response: { 200: DevicesModel.updateDeviceSwitchRoutingInterfaceDhcpResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'interfaces', 'dhcp'],
      summary: 'Update a layer 3 interface DHCP configuration for a switch',
      description: 'Update a layer 3 interface DHCP configuration for a switch',
      operationId: 'updateDeviceSwitchRoutingInterfaceDhcp',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/routing/staticRoutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchRoutingStaticRoutesParams,
    response: { 200: DevicesModel.getDeviceSwitchRoutingStaticRoutesResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
      summary: 'List layer 3 static routes for a switch',
      description: 'List layer 3 static routes for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoutes',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .post('/devices/:serial/switch/routing/staticRoutes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceSwitchRoutingStaticRouteParams,
    body: DevicesModel.createDeviceSwitchRoutingStaticRouteBody,
    response: { 200: DevicesModel.createDeviceSwitchRoutingStaticRouteResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
      summary: 'Create a layer 3 static route for a switch',
      description: 'Create a layer 3 static route for a switch',
      operationId: 'createDeviceSwitchRoutingStaticRoute',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/routing/staticRoutes/:staticRouteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchRoutingStaticRouteParams,
    response: { 200: DevicesModel.getDeviceSwitchRoutingStaticRouteResponse200 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
      summary: 'Return a layer 3 static route for a switch',
      description: 'Return a layer 3 static route for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoute',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/devices/:serial/switch/routing/staticRoutes/:staticRouteId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceSwitchRoutingStaticRouteParams,
    body: DevicesModel.updateDeviceSwitchRoutingStaticRouteBody,
    response: { 201: DevicesModel.updateDeviceSwitchRoutingStaticRouteResponse201 },
    detail: {
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
      summary: 'Update a layer 3 static route for a switch',
      description: 'Update a layer 3 static route for a switch',
      operationId: 'updateDeviceSwitchRoutingStaticRoute',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .delete('/devices/:serial/switch/routing/staticRoutes/:staticRouteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.deleteDeviceSwitchRoutingStaticRouteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
      summary: 'Delete a layer 3 static route for a switch',
      description: 'Delete a layer 3 static route for a switch',
      operationId: 'deleteDeviceSwitchRoutingStaticRoute',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .get('/devices/:serial/switch/warmSpare', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceSwitchWarmSpareParams,
    response: { 200: DevicesModel.getDeviceSwitchWarmSpareResponse200 },
    detail: {
      tags: ['switch', 'configure', 'warmSpare'],
      summary: 'Return warm spare configuration for a switch',
      description: 'Return warm spare configuration for a switch',
      operationId: 'getDeviceSwitchWarmSpare',
      security: [{ oauth2: ['switch:config:read'] }],
    },
  })
  .put('/devices/:serial/switch/warmSpare', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceSwitchWarmSpareParams,
    body: DevicesModel.updateDeviceSwitchWarmSpareBody,
    response: { 200: DevicesModel.updateDeviceSwitchWarmSpareResponse200 },
    detail: {
      tags: ['switch', 'configure', 'warmSpare'],
      summary: 'Update warm spare configuration for a switch',
      description:
        'Update warm spare configuration for a switch. The spare will use the same L3 configuration as the primary. Note that this will irreversibly destroy any existing L3 configuration on the spare.',
      operationId: 'updateDeviceSwitchWarmSpare',
      security: [{ oauth2: ['switch:config:write'] }],
    },
  })
  .put('/devices/:serial/wireless/alternateManagementInterface/ipv6', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceWirelessAlternateManagementInterfaceIpv6Params,
    body: DevicesModel.updateDeviceWirelessAlternateManagementInterfaceIpv6Body,
    response: { 200: DevicesModel.updateDeviceWirelessAlternateManagementInterfaceIpv6Response200 },
    detail: {
      tags: ['wireless', 'configure', 'alternateManagementInterface', 'ipv6'],
      summary: 'Update alternate management interface IPv6 address',
      description: 'Update alternate management interface IPv6 address',
      operationId: 'updateDeviceWirelessAlternateManagementInterfaceIpv6',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/devices/:serial/wireless/bluetooth/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessBluetoothSettingsParams,
    response: { 200: DevicesModel.getDeviceWirelessBluetoothSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'bluetooth', 'settings'],
      summary: 'Return the bluetooth settings for a wireless device',
      description: 'Return the bluetooth settings for a wireless device',
      operationId: 'getDeviceWirelessBluetoothSettings',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/devices/:serial/wireless/bluetooth/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceWirelessBluetoothSettingsParams,
    body: DevicesModel.updateDeviceWirelessBluetoothSettingsBody,
    response: { 200: DevicesModel.updateDeviceWirelessBluetoothSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'bluetooth', 'settings'],
      summary: 'Update the bluetooth settings for a wireless device',
      description: 'Update the bluetooth settings for a wireless device',
      operationId: 'updateDeviceWirelessBluetoothSettings',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/devices/:serial/wireless/connectionStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessConnectionStatsParams,
    query: DevicesModel.getDeviceWirelessConnectionStatsQuery,
    response: { 200: DevicesModel.getDeviceWirelessConnectionStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'connectionStats'],
      summary: 'Aggregated connectivity info for a given AP on this network',
      description: 'Aggregated connectivity info for a given AP on this network',
      operationId: 'getDeviceWirelessConnectionStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/wireless/electronicShelfLabel', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessElectronicShelfLabelParams,
    response: { 200: DevicesModel.getDeviceWirelessElectronicShelfLabelResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'electronicShelfLabel'],
      summary: 'Return the ESL settings of a device',
      description: 'Return the ESL settings of a device',
      operationId: 'getDeviceWirelessElectronicShelfLabel',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/devices/:serial/wireless/electronicShelfLabel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceWirelessElectronicShelfLabelParams,
    body: DevicesModel.updateDeviceWirelessElectronicShelfLabelBody,
    response: { 200: DevicesModel.updateDeviceWirelessElectronicShelfLabelResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'electronicShelfLabel'],
      summary: 'Update the ESL settings of a device',
      description: 'Update the ESL settings of a device',
      operationId: 'updateDeviceWirelessElectronicShelfLabel',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/devices/:serial/wireless/latencyStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessLatencyStatsParams,
    query: DevicesModel.getDeviceWirelessLatencyStatsQuery,
    response: { 200: DevicesModel.getDeviceWirelessLatencyStatsResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'latencyStats'],
      summary: 'Aggregated latency info for a given AP on this network',
      description: 'Aggregated latency info for a given AP on this network',
      operationId: 'getDeviceWirelessLatencyStats',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .get('/devices/:serial/wireless/radio/overrides', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessRadioOverridesParams,
    response: { 200: DevicesModel.getDeviceWirelessRadioOverridesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'radio', 'overrides'],
      summary: 'Return the radio overrides of a device',
      description: 'Return the radio overrides of a device',
      operationId: 'getDeviceWirelessRadioOverrides',
    },
  })
  .put('/devices/:serial/wireless/radio/overrides', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceWirelessRadioOverridesParams,
    body: DevicesModel.updateDeviceWirelessRadioOverridesBody,
    response: { 200: DevicesModel.updateDeviceWirelessRadioOverridesResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'radio', 'overrides'],
      summary:
        'Update 2.4 GHz, 5 GHz, and 6 GHz radio settings (channel, channel width, power, and enable/disable) that override RF profiles',
      description:
        "Update 2.4 GHz, 5 GHz, and 6 GHz radio settings (channel, channel width, power, and enable/disable) that override RF profiles. Read-only fields returned by this endpoint, such as 'serial', 'network', and 'radios[].band', may be included when sending a previously returned object back to this PUT endpoint and will be ignored.",
      operationId: 'updateDeviceWirelessRadioOverrides',
    },
  })
  .get('/devices/:serial/wireless/radio/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessRadioSettingsParams,
    response: { 200: DevicesModel.getDeviceWirelessRadioSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'radio', 'settings'],
      summary:
        'Return the manually configured radio settings overrides of a device, which take precedence over RF profiles.',
      description:
        'Return the manually configured radio settings overrides of a device, which take precedence over RF profiles.',
      operationId: 'getDeviceWirelessRadioSettings',
      security: [{ oauth2: ['wireless:config:read'] }],
    },
  })
  .put('/devices/:serial/wireless/radio/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.updateDeviceWirelessRadioSettingsParams,
    body: DevicesModel.updateDeviceWirelessRadioSettingsBody,
    response: { 200: DevicesModel.updateDeviceWirelessRadioSettingsResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'radio', 'settings'],
      summary:
        'Update 2.4 GHz and 5 GHz radio settings (channel, channel width, power) that override RF profiles',
      description:
        'Update 2.4 GHz and 5 GHz radio settings (channel, channel width, power) that override RF profiles. For 6 GHz support or radio enable/disable, use updateDeviceWirelessRadioOverrides instead.',
      operationId: 'updateDeviceWirelessRadioSettings',
      security: [{ oauth2: ['wireless:config:write'] }],
    },
  })
  .get('/devices/:serial/wireless/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessStatusParams,
    response: { 200: DevicesModel.getDeviceWirelessStatusResponse200 },
    detail: {
      tags: ['wireless', 'monitor', 'status'],
      summary: 'Return the SSID statuses of an access point',
      description: 'Return the SSID statuses of an access point',
      operationId: 'getDeviceWirelessStatus',
      security: [{ oauth2: ['wireless:telemetry:read'] }],
    },
  })
  .post('/devices/:serial/wireless/zigbee/enrollments', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.createDeviceWirelessZigbeeEnrollmentParams,
    response: { 201: DevicesModel.createDeviceWirelessZigbeeEnrollmentResponse201 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee', 'enrollments'],
      summary: 'Enqueue a job to start enrolling door locks on zigbee configured wireless devices',
      description:
        'Enqueue a job to start enrolling door locks on zigbee configured wireless devices',
      operationId: 'createDeviceWirelessZigbeeEnrollment',
    },
  })
  .get('/devices/:serial/wireless/zigbee/enrollments/:enrollmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DevicesModel.getDeviceWirelessZigbeeEnrollmentParams,
    response: { 200: DevicesModel.getDeviceWirelessZigbeeEnrollmentResponse200 },
    detail: {
      tags: ['wireless', 'configure', 'zigbee', 'enrollments'],
      summary: 'Return an enrollment',
      description: 'Return an enrollment',
      operationId: 'getDeviceWirelessZigbeeEnrollment',
    },
  })
