import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'objectType?': "'person' | 'vehicle'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    sValidator('param', type({ serial: 'string' })),
    sValidator('query', type({ 'objectType?': "'person' | 'vehicle'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator('param', type({ serial: 'string', zoneId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'objectType?': "'person' | 'vehicle'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'audioRecordingEnabled?': type('boolean').describe(
          'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
        ),
        'motionBasedRetentionEnabled?': type('boolean').describe(
          'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
        ),
        'motionDetectorVersion?': type('1 | 2').describe(
          'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        ),
        'profileId?': type('string').describe(
          "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
        ),
        'quality?': type("'Enhanced' | 'High' | 'Standard'").describe(
          "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
        ),
        'resolution?': type("'1080x1080' | '1280x720' | '1920x1080' | '2058x2058'").describe(
          "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
        ),
        'restrictedBandwidthModeEnabled?': type('boolean').describe(
          'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'externalRtspEnabled?': type('boolean').describe(
          'Boolean indicating if external rtsp stream is exposed',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'fixedIpAssignments?': type(
          type({
            ip: type('string').describe(
              'The IP address you want to assign to a specific server or device',
            ),
            mac: type('string').describe(
              'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
            ),
            'name?': type('string').describe('A descriptive name of the assignment'),
          }),
        )
          .array()
          .describe('list of all fixed IP assignments for a single MG'),
        'reservedIpRanges?': type(
          type({
            comment: type('string').describe('Comment explaining the reserved IP range'),
            end: type('string').describe('Ending IP included in the reserved range of IPs'),
            start: type('string').describe('Starting IP included in the reserved range of IPs'),
          }),
        )
          .array()
          .describe('list of all reserved IP ranges for a single MG'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    sValidator('param', type({ serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            access: type('string').describe(
              '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
            ),
            'allowedIps?': type('string[]').describe(
              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
            ),
            lanIp: type('string').describe(
              'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
            ),
            localPort: type('string').describe(
              'A port or port ranges that will receive the forwarded traffic from the WAN',
            ),
            'name?': type('string').describe('A descriptive name for the rule'),
            protocol: type('string').describe('TCP or UDP'),
            publicPort: type('string').describe(
              'A port or port ranges that will be forwarded to the host on the LAN',
            ),
          }),
        )
          .array()
          .describe('An array of port forwarding params'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        ports: type('string[]').describe(
          'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses/packets',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', type({ serial: 'string' })),
    sValidator(
      'json',
      type({
        'major?': type('number.integer').describe(
          "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        ),
        'minor?': type('number.integer').describe(
          "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        ),
        'uuid?': type('string').describe(
          "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
