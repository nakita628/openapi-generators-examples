import { t, type UnwrapSchema } from 'elysia'

export const DevicesModel = {
  getDeviceCameraAnalyticsLiveParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsLiveResponse200: t.Object({}),
  getDeviceCameraAnalyticsOverviewParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsOverviewQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    objectType: t.Optional(t.UnionEnum(['person', 'vehicle'], { default: undefined })),
  }),
  getDeviceCameraAnalyticsOverviewResponse200: t.Array(t.Object({})),
  getDeviceCameraAnalyticsRecentParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsRecentQuery: t.Object({
    objectType: t.Optional(t.UnionEnum(['person', 'vehicle'], { default: undefined })),
  }),
  getDeviceCameraAnalyticsRecentResponse200: t.Array(t.Object({})),
  getDeviceCameraAnalyticsZonesParams: t.Object({ serial: t.String() }),
  getDeviceCameraAnalyticsZonesResponse200: t.Array(t.Object({})),
  getDeviceCameraAnalyticsZoneHistoryParams: t.Object({ serial: t.String(), zoneId: t.String() }),
  getDeviceCameraAnalyticsZoneHistoryQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    resolution: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    objectType: t.Optional(t.UnionEnum(['person', 'vehicle'], { default: undefined })),
  }),
  getDeviceCameraAnalyticsZoneHistoryResponse200: t.Array(t.Object({})),
  getDeviceCameraQualityAndRetentionSettingsParams: t.Object({ serial: t.String() }),
  getDeviceCameraQualityAndRetentionSettingsResponse200: t.Object({}),
  updateDeviceCameraQualityAndRetentionSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceCameraQualityAndRetentionSettingsBody: t.Object(
    {
      audioRecordingEnabled: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
        }),
      ),
      motionBasedRetentionEnabled: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
        }),
      ),
      motionDetectorVersion: t.Optional(
        t.UnionEnum([1, 2], {
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          default: undefined,
        }),
      ),
      profileId: t.Optional(
        t.String({
          description:
            "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
        }),
      ),
      quality: t.Optional(
        t.UnionEnum(['Enhanced', 'High', 'Standard'], {
          description:
            "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
          default: undefined,
        }),
      ),
      resolution: t.Optional(
        t.UnionEnum(['1080x1080', '1280x720', '1920x1080', '2058x2058'], {
          description:
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
          default: undefined,
        }),
      ),
      restrictedBandwidthModeEnabled: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
        }),
      ),
    },
    {
      example: {
        audioRecordingEnabled: false,
        motionBasedRetentionEnabled: false,
        motionDetectorVersion: 2,
        profileId: '1234',
        quality: 'Standard',
        resolution: '1280x720',
        restrictedBandwidthModeEnabled: false,
      },
    },
  ),
  updateDeviceCameraQualityAndRetentionSettingsResponse200: t.Object({}),
  getDeviceCameraVideoSettingsParams: t.Object({ serial: t.String() }),
  getDeviceCameraVideoSettingsResponse200: t.Object({}),
  updateDeviceCameraVideoSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceCameraVideoSettingsBody: t.Object(
    {
      externalRtspEnabled: t.Optional(
        t.Boolean({ description: 'Boolean indicating if external rtsp stream is exposed' }),
      ),
    },
    { example: { externalRtspEnabled: true } },
  ),
  updateDeviceCameraVideoSettingsResponse200: t.Object({}),
  getDeviceCellularGatewaySettingsParams: t.Object({ serial: t.String() }),
  getDeviceCellularGatewaySettingsResponse200: t.Object({}),
  updateDeviceCellularGatewaySettingsParams: t.Object({ serial: t.String() }),
  updateDeviceCellularGatewaySettingsBody: t.Object(
    {
      fixedIpAssignments: t.Optional(
        t.Array(
          t.Object({
            ip: t.String({
              description: 'The IP address you want to assign to a specific server or device',
            }),
            mac: t.String({
              description:
                'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            }),
            name: t.Optional(t.String({ description: 'A descriptive name of the assignment' })),
          }),
          { description: 'list of all fixed IP assignments for a single MG' },
        ),
      ),
      reservedIpRanges: t.Optional(
        t.Array(
          t.Object({
            comment: t.String({ description: 'Comment explaining the reserved IP range' }),
            end: t.String({ description: 'Ending IP included in the reserved range of IPs' }),
            start: t.String({ description: 'Starting IP included in the reserved range of IPs' }),
          }),
          { description: 'list of all reserved IP ranges for a single MG' },
        ),
      ),
    },
    {
      example: {
        deviceLanIp: '192.168.0.33',
        deviceName: 'name of the MG',
        deviceSubnet: '192.168.0.32/27',
        fixedIpAssignments: [
          { ip: '192.168.0.10', mac: '0b:00:00:00:00:ac', name: 'server 1' },
          { ip: '192.168.0.20', mac: '0b:00:00:00:00:ab', name: 'server 2' },
        ],
        reservedIpRanges: [
          { comment: 'A reserved IP range', end: '192.168.1.1', start: '192.168.1.0' },
        ],
      },
    },
  ),
  updateDeviceCellularGatewaySettingsResponse200: t.Object({}),
  getDeviceCellularGatewaySettingsPortForwardingRulesParams: t.Object({ serial: t.String() }),
  getDeviceCellularGatewaySettingsPortForwardingRulesResponse200: t.Object({}),
  updateDeviceCellularGatewaySettingsPortForwardingRulesParams: t.Object({ serial: t.String() }),
  updateDeviceCellularGatewaySettingsPortForwardingRulesBody: t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            access: t.String({
              description:
                '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            }),
            allowedIps: t.Optional(
              t.Array(t.String(), {
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
              }),
            ),
            lanIp: t.String({
              description:
                'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            }),
            localPort: t.String({
              description:
                'A port or port ranges that will receive the forwarded traffic from the WAN',
            }),
            name: t.Optional(t.String({ description: 'A descriptive name for the rule' })),
            protocol: t.String({ description: 'TCP or UDP' }),
            publicPort: t.String({
              description: 'A port or port ranges that will be forwarded to the host on the LAN',
            }),
          }),
          { description: 'An array of port forwarding params' },
        ),
      ),
    },
    {
      example: {
        rules: [
          {
            access: 'any',
            lanIp: '172.31.128.5',
            localPort: '4',
            name: 'test',
            protocol: 'tcp',
            publicPort: '11-12',
            uplink: 'both',
          },
          {
            access: 'restricted',
            allowedIps: ['10.10.10.10', '10.10.10.11'],
            lanIp: '172.31.128.5',
            localPort: '5',
            name: 'test 2',
            protocol: 'tcp',
            publicPort: '99',
            uplink: 'both',
          },
        ],
      },
    },
  ),
  updateDeviceCellularGatewaySettingsPortForwardingRulesResponse200: t.Object({}),
  getDeviceClientsParams: t.Object({ serial: t.String() }),
  getDeviceClientsQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
  }),
  getDeviceClientsResponse200: t.Array(t.Object({})),
  cycleDeviceSwitchPortsParams: t.Object({ serial: t.String() }),
  cycleDeviceSwitchPortsBody: t.Object(
    {
      ports: t.Array(t.String(), {
        description:
          'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
      }),
    },
    { example: { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] } },
  ),
  cycleDeviceSwitchPortsResponse200: t.Object({}),
  getDeviceSwitchPortStatusesParams: t.Object({ serial: t.String() }),
  getDeviceSwitchPortStatusesQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
  }),
  getDeviceSwitchPortStatusesResponse200: t.Array(t.Object({})),
  getDeviceSwitchPortStatusesPacketsParams: t.Object({ serial: t.String() }),
  getDeviceSwitchPortStatusesPacketsQuery: t.Object({
    t0: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
  }),
  getDeviceSwitchPortStatusesPacketsResponse200: t.Array(t.Object({})),
  updateDeviceWirelessBluetoothSettingsParams: t.Object({ serial: t.String() }),
  updateDeviceWirelessBluetoothSettingsBody: t.Object(
    {
      major: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
      minor: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
      uuid: t.Optional(
        t.String({
          description:
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        }),
      ),
    },
    { example: { major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' } },
  ),
  updateDeviceWirelessBluetoothSettingsResponse200: t.Object({
    major: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      }),
    ),
    minor: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      }),
    ),
    uuid: t.Optional(
      t.String({
        description:
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
      }),
    ),
  }),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
