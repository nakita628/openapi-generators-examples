import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        objectType: z.enum(['person', 'vehicle']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator('query', z.object({ objectType: z.enum(['person', 'vehicle']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator('param', z.object({ serial: z.string(), zoneId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        objectType: z.enum(['person', 'vehicle']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          audioRecordingEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
            })
            .exactOptional(),
          motionBasedRetentionEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
            })
            .exactOptional(),
          motionDetectorVersion: z
            .union([z.literal(1), z.literal(2)])
            .meta({
              description:
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
            })
            .exactOptional(),
          profileId: z
            .string()
            .meta({
              description:
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
            })
            .exactOptional(),
          quality: z
            .enum(['Enhanced', 'High', 'Standard'])
            .meta({
              description:
                "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
            })
            .exactOptional(),
          resolution: z
            .enum(['1080x1080', '1280x720', '1920x1080', '2058x2058'])
            .meta({
              description:
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
            })
            .exactOptional(),
          restrictedBandwidthModeEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          externalRtspEnabled: z
            .boolean()
            .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
            .exactOptional(),
        })
        .meta({ examples: [{ externalRtspEnabled: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          fixedIpAssignments: z
            .array(
              z.object({
                ip: z
                  .string()
                  .meta({
                    description: 'The IP address you want to assign to a specific server or device',
                  }),
                mac: z
                  .string()
                  .meta({
                    description:
                      'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                  }),
                name: z
                  .string()
                  .meta({ description: 'A descriptive name of the assignment' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'list of all fixed IP assignments for a single MG' })
            .exactOptional(),
          reservedIpRanges: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Comment explaining the reserved IP range' }),
                end: z
                  .string()
                  .meta({ description: 'Ending IP included in the reserved range of IPs' }),
                start: z
                  .string()
                  .meta({ description: 'Starting IP included in the reserved range of IPs' }),
              }),
            )
            .meta({ description: 'list of all reserved IP ranges for a single MG' })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    sValidator('param', z.object({ serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({
                    description:
                      '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                  }),
                allowedIps: z
                  .array(z.string())
                  .meta({
                    description:
                      'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  })
                  .exactOptional(),
                lanIp: z
                  .string()
                  .meta({
                    description:
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  }),
                localPort: z
                  .string()
                  .meta({
                    description:
                      'A port or port ranges that will receive the forwarded traffic from the WAN',
                  }),
                name: z
                  .string()
                  .meta({ description: 'A descriptive name for the rule' })
                  .exactOptional(),
                protocol: z.string().meta({ description: 'TCP or UDP' }),
                publicPort: z
                  .string()
                  .meta({
                    description:
                      'A port or port ranges that will be forwarded to the host on the LAN',
                  }),
              }),
            )
            .meta({ description: 'An array of port forwarding params' })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ports: z
            .array(z.string())
            .meta({
              description:
                'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
            }),
        })
        .meta({
          examples: [
            { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses/packets',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', z.object({ serial: z.string() })),
    sValidator(
      'json',
      z
        .object({
          major: z
            .int()
            .meta({
              description:
                "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            })
            .exactOptional(),
          minor: z
            .int()
            .meta({
              description:
                "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            })
            .exactOptional(),
          uuid: z
            .string()
            .meta({
              description:
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
