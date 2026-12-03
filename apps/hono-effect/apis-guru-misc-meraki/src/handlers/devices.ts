import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.optionalKey(Schema.Literals(['person', 'vehicle'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String, zoneId: Schema.String })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serial: Schema.String }))),
    sValidator(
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
