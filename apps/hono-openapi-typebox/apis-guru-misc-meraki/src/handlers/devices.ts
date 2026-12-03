import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial/camera/analytics/live',
    describeRoute({
      description: 'Returns live state from camera of analytics zones',
      operationId: 'getDeviceCameraAnalyticsLive',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { ts: '2018-08-15T18:32:38.123Z', zones: { '0': { person: 0 } } },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns live state from camera of analytics zones',
      tags: ['MV Sense'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    describeRoute({
      description: 'Returns an overview of aggregate analytics data for a timespan',
      operationId: 'getDeviceCameraAnalyticsOverview',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      averageCount: 5,
                      endTs: '2018-08-15T18:33:38.123Z',
                      entrances: 254,
                      startTs: '2018-08-15T18:32:38.123Z',
                      zoneId: 0,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns an overview of aggregate analytics data for a timespan',
      tags: ['MV Sense'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          t1: Type.Optional(Type.String()),
          timespan: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    describeRoute({
      description: 'Returns most recent record for analytics zones',
      operationId: 'getDeviceCameraAnalyticsRecent',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      averageCount: 2.54,
                      endTs: '2018-08-15T18:33:38.123Z',
                      entrances: 10,
                      startTs: '2018-08-15T18:32:38.123Z',
                      zoneId: 0,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns most recent record for analytics zones',
      tags: ['MV Sense'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    describeRoute({
      description: 'Returns all configured analytic zones for this camera',
      operationId: 'getDeviceCameraAnalyticsZones',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      id: '0',
                      label: 'Full Frame',
                      regionOfInterest: { x0: '0.00', x1: '1.00', y0: '0.00', y1: '1.00' },
                      type: 'occupancy',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns all configured analytic zones for this camera',
      tags: ['MV Sense'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    describeRoute({
      description: 'Return historical records for analytic zones',
      operationId: 'getDeviceCameraAnalyticsZoneHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      averageCount: 1.5,
                      endTs: '2018-08-15T18:33:38.123Z',
                      entrances: 5,
                      startTs: '2018-08-15T18:32:38.123Z',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return historical records for analytic zones',
      tags: ['MV Sense'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serial: Type.String(), zoneId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          t1: Type.Optional(Type.String()),
          timespan: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resolution: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    describeRoute({
      description: 'Returns quality and retention settings for the given camera',
      operationId: 'getDeviceCameraQualityAndRetentionSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audioRecordingEnabled: false,
                    motionBasedRetentionEnabled: false,
                    motionDetectorVersion: 2,
                    profileId: '1234',
                    quality: 'Standard',
                    resolution: '1280x720',
                    restrictedBandwidthModeEnabled: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns quality and retention settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    describeRoute({
      description: 'Update quality and retention settings for the given camera',
      operationId: 'updateDeviceCameraQualityAndRetentionSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audioRecordingEnabled: false,
                    motionBasedRetentionEnabled: false,
                    motionDetectorVersion: 2,
                    profileId: '1234',
                    quality: 'Standard',
                    resolution: '1280x720',
                    restrictedBandwidthModeEnabled: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update quality and retention settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            audioRecordingEnabled: Type.Optional(
              Type.Boolean({
                description:
                  'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
              }),
            ),
            motionBasedRetentionEnabled: Type.Optional(
              Type.Boolean({
                description:
                  'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
              }),
            ),
            motionDetectorVersion: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2)], {
                description:
                  'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
              }),
            ),
            profileId: Type.Optional(
              Type.String({
                description:
                  "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
              }),
            ),
            quality: Type.Optional(
              Type.Union(
                [Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')],
                {
                  description:
                    "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
                },
              ),
            ),
            resolution: Type.Optional(
              Type.Union(
                [
                  Type.Literal('1080x1080'),
                  Type.Literal('1280x720'),
                  Type.Literal('1920x1080'),
                  Type.Literal('2058x2058'),
                ],
                {
                  description:
                    "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
                },
              ),
            ),
            restrictedBandwidthModeEnabled: Type.Optional(
              Type.Boolean({
                description:
                  'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
              }),
            ),
          },
          {
            examples: [
              {
                audioRecordingEnabled: false,
                motionBasedRetentionEnabled: false,
                motionDetectorVersion: 2,
                profileId: '1234',
                quality: 'Standard',
                resolution: '1280x720',
                restrictedBandwidthModeEnabled: false,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    describeRoute({
      description: 'Returns video settings for the given camera',
      operationId: 'getDeviceCameraVideoSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { externalRtspEnabled: true, rtspUrl: 'rtsp://10.0.0.1:9000/live' },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns video settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    describeRoute({
      description: 'Update video settings for the given camera',
      operationId: 'updateDeviceCameraVideoSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { externalRtspEnabled: true, rtspUrl: 'rtsp://10.0.0.1:9000/live' },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update video settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            externalRtspEnabled: Type.Optional(
              Type.Boolean({
                description: 'Boolean indicating if external rtsp stream is exposed',
              }),
            ),
          },
          { examples: [{ externalRtspEnabled: true }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings',
    describeRoute({
      description: 'Show the LAN Settings of a MG',
      operationId: 'getDeviceCellularGatewaySettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Show the LAN Settings of a MG',
      tags: ['MG LAN settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings',
    describeRoute({
      description: 'Update the LAN Settings for a single MG.',
      operationId: 'updateDeviceCellularGatewaySettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the LAN Settings for a single MG.',
      tags: ['MG LAN settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            fixedIpAssignments: Type.Optional(
              Type.Array(
                Type.Object({
                  ip: Type.String({
                    description: 'The IP address you want to assign to a specific server or device',
                  }),
                  mac: Type.String({
                    description:
                      'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                  }),
                  name: Type.Optional(
                    Type.String({ description: 'A descriptive name of the assignment' }),
                  ),
                }),
                { description: 'list of all fixed IP assignments for a single MG' },
              ),
            ),
            reservedIpRanges: Type.Optional(
              Type.Array(
                Type.Object({
                  comment: Type.String({ description: 'Comment explaining the reserved IP range' }),
                  end: Type.String({
                    description: 'Ending IP included in the reserved range of IPs',
                  }),
                  start: Type.String({
                    description: 'Starting IP included in the reserved range of IPs',
                  }),
                }),
                { description: 'list of all reserved IP ranges for a single MG' },
              ),
            ),
          },
          {
            examples: [
              {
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
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    describeRoute({
      description: 'Returns the port forwarding rules for a single MG.',
      operationId: 'getDeviceCellularGatewaySettingsPortForwardingRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns the port forwarding rules for a single MG.',
      tags: ['MG port forwarding rules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    describeRoute({
      description: 'Updates the port forwarding rules for a single MG.',
      operationId: 'updateDeviceCellularGatewaySettingsPortForwardingRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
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
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Updates the port forwarding rules for a single MG.',
      tags: ['MG port forwarding rules'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            rules: Type.Optional(
              Type.Array(
                Type.Object({
                  access: Type.String({
                    description:
                      '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                  }),
                  allowedIps: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                    }),
                  ),
                  lanIp: Type.String({
                    description:
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  }),
                  localPort: Type.String({
                    description:
                      'A port or port ranges that will receive the forwarded traffic from the WAN',
                  }),
                  name: Type.Optional(
                    Type.String({ description: 'A descriptive name for the rule' }),
                  ),
                  protocol: Type.String({ description: 'TCP or UDP' }),
                  publicPort: Type.String({
                    description:
                      'A port or port ranges that will be forwarded to the host on the LAN',
                  }),
                }),
                { description: 'An array of port forwarding params' },
              ),
            ),
          },
          {
            examples: [
              {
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
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    describeRoute({
      description:
        'List the clients of a device, up to a maximum of a month ago. The usage of each client is returned in kilobytes. If the device is a switch, the switchport is returned; otherwise the switchport field is null.',
      operationId: 'getDeviceClients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      description: "Miles's phone",
                      dhcpHostname: 'MilesPhone',
                      id: 'k74272e',
                      ip: '1.2.3.4',
                      mac: '22:33:44:55:66:77',
                      mdnsName: "Miles's phone",
                      switchport: null,
                      usage: { recv: 61, sent: 138 },
                      user: 'milesmeraki',
                      vlan: 255,
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the clients of a device, up to a maximum of a month ago',
      tags: ['Clients'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          timespan: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    describeRoute({
      description: 'Cycle a set of switch ports',
      operationId: 'cycleDeviceSwitchPorts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Cycle a set of switch ports',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            ports: Type.Array(Type.String(), {
              description:
                'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
            }),
          },
          {
            examples: [
              { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses',
    describeRoute({
      description: 'Return the status for all the ports of a switch',
      operationId: 'getDeviceSwitchPortStatuses',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      cdp: {
                        address: '10.0,0.1',
                        capabilities: 'Switch',
                        deviceId: '0c8ddbddee:ff',
                        managementAddress: '10.0.0.100',
                        nativeVlan: 1,
                        platform: 'MS350-24X',
                        portId: 'Port 20',
                        systemName: '',
                        version: '1',
                        vtpManagementDomain: '',
                      },
                      clientCount: 10,
                      duplex: 'full',
                      enabled: true,
                      errors: ['PoE overload', 'Very high proportion of CRC errors'],
                      isUplink: false,
                      lldp: {
                        chassisId: '0c:8d:db:dd:ee:ff',
                        managementAddress: '10.0.0.100',
                        managementVlan: 1,
                        portDescription: 'Port 20',
                        portId: '20',
                        portVlan: 1,
                        systemCapabilities: 'switch',
                        systemDescription: 'MS350-24X Cloud Managed PoE Switch',
                        systemName: 'MS350-24X - Test',
                      },
                      portId: '1',
                      powerUsageInWh: 55.9,
                      securePort: {
                        active: true,
                        authenticationStatus: 'Authentication in progress',
                        configOverrides: {
                          allowedVlans: 'all',
                          type: 'trunk',
                          vlan: 12,
                          voiceVlan: 34,
                        },
                        enabled: true,
                      },
                      speed: '10 Gbps',
                      status: 'Connected',
                      trafficInKbps: { recv: 1, sent: 1.2, total: 2.2 },
                      usageInKb: { recv: 17859, sent: 23008, total: 40867 },
                      warnings: [
                        'SecureConnect authentication in progress',
                        'PoE port was denied power',
                        'High proportion of CRC errors',
                      ],
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the status for all the ports of a switch',
      tags: ['Switch ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          timespan: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses/packets',
    describeRoute({
      description: 'Return the packet counters for all the ports of a switch',
      operationId: 'getDeviceSwitchPortStatusesPackets',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      packets: [
                        {
                          desc: 'Total',
                          ratePerSec: { recv: 0, sent: 1, total: 1 },
                          recv: 7946,
                          sent: 104135,
                          total: 112081,
                        },
                        {
                          desc: 'Broadcast',
                          ratePerSec: { recv: 0, sent: 0, total: 0 },
                          recv: 514,
                          sent: 30370,
                          total: 30884,
                        },
                        {
                          desc: 'Multicast',
                          ratePerSec: { recv: 0, sent: 0, total: 0 },
                          recv: 771,
                          sent: 66849,
                          total: 67620,
                        },
                        {
                          desc: 'CRC align errors',
                          ratePerSec: { recv: 0, sent: 0, total: 0 },
                          recv: 0,
                          sent: 0,
                          total: 0,
                        },
                      ],
                      portId: '1',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the packet counters for all the ports of a switch',
      tags: ['Switch ports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          t0: Type.Optional(Type.String()),
          timespan: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    describeRoute({
      description: 'Update the bluetooth settings for a wireless device',
      operationId: 'updateDeviceWirelessBluetoothSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    major: Type.Optional(
                      Type.Integer({
                        description:
                          "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
                      }),
                    ),
                    minor: Type.Optional(
                      Type.Integer({
                        description:
                          "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
                      }),
                    ),
                    uuid: Type.Optional(
                      Type.String({
                        description:
                          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the bluetooth settings for a wireless device',
      tags: ['Bluetooth settings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serial: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            major: Type.Optional(
              Type.Integer({
                description:
                  "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
              }),
            ),
            minor: Type.Optional(
              Type.Integer({
                description:
                  "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
              }),
            ),
            uuid: Type.Optional(
              Type.String({
                description:
                  "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
              }),
            ),
          },
          { examples: [{ major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
