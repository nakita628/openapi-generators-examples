import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns live state from camera of analytics zones',
      tags: ['MV Sense'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns an overview of aggregate analytics data for a timespan',
      tags: ['MV Sense'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns most recent record for analytics zones',
      tags: ['MV Sense'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])) }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns all configured analytic zones for this camera',
      tags: ['MV Sense'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, zoneId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          resolution: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns quality and retention settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update quality and retention settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audioRecordingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
            }),
          ),
          motionBasedRetentionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
            }),
          ),
          motionDetectorVersion: Schema.optionalKey(
            Schema.Literals([1, 2]).annotate({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            }),
          ),
          profileId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
            }),
          ),
          quality: Schema.optionalKey(
            Schema.Literals(['Enhanced', 'High', 'Standard']).annotate({
              description:
                "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
            }),
          ),
          resolution: Schema.optionalKey(
            Schema.Literals(['1080x1080', '1280x720', '1920x1080', '2058x2058']).annotate({
              description:
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
            }),
          ),
          restrictedBandwidthModeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns video settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update video settings for the given camera',
      tags: ['Cameras'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalRtspEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating if external rtsp stream is exposed',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ externalRtspEnabled: true }] }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Show the LAN Settings of a MG',
      tags: ['MG LAN settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update the LAN Settings for a single MG.',
      tags: ['MG LAN settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fixedIpAssignments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ip: Schema.String.annotate({
                  description: 'The IP address you want to assign to a specific server or device',
                }),
                mac: Schema.String.annotate({
                  description:
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name of the assignment' }),
                ),
              }),
            ).annotate({ description: 'list of all fixed IP assignments for a single MG' }),
          ),
          reservedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.String.annotate({
                  description: 'Comment explaining the reserved IP range',
                }),
                end: Schema.String.annotate({
                  description: 'Ending IP included in the reserved range of IPs',
                }),
                start: Schema.String.annotate({
                  description: 'Starting IP included in the reserved range of IPs',
                }),
              }),
            ).annotate({ description: 'list of all reserved IP ranges for a single MG' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Returns the port forwarding rules for a single MG.',
      tags: ['MG port forwarding rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Updates the port forwarding rules for a single MG.',
      tags: ['MG port forwarding rules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description:
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                }),
                allowedIps: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  }),
                ),
                lanIp: Schema.String.annotate({
                  description:
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                }),
                localPort: Schema.String.annotate({
                  description:
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'A descriptive name for the rule' }),
                ),
                protocol: Schema.String.annotate({ description: 'TCP or UDP' }),
                publicPort: Schema.String.annotate({
                  description:
                    'A port or port ranges that will be forwarded to the host on the LAN',
                }),
              }),
            ).annotate({ description: 'An array of port forwarding params' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'List the clients of a device, up to a maximum of a month ago',
      tags: ['Clients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Cycle a set of switch ports',
      tags: ['Devices'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.Array(Schema.String).annotate({
            description:
              'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
          ],
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the status for all the ports of a switch',
      tags: ['Switch ports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Return the packet counters for all the ports of a switch',
      tags: ['Switch ports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    major: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
                      }),
                    ),
                    minor: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
                      }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          major: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
          minor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
          uuid: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
