import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial/camera/analytics/live',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        objectType: Type.Optional(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    tbValidator('param', Type.Object({ serial: Type.String(), zoneId: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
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
            Type.Union([Type.Literal('Enhanced'), Type.Literal('High'), Type.Literal('Standard')], {
              description:
                "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
            }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          externalRtspEnabled: Type.Optional(
            Type.Boolean({ description: 'Boolean indicating if external rtsp stream is exposed' }),
          ),
        },
        { examples: [{ externalRtspEnabled: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses/packets',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    tbValidator('param', Type.Object({ serial: Type.String() })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
