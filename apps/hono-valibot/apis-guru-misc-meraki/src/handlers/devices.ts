import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial/camera/analytics/live',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          objectType: v.picklist(['person', 'vehicle']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator('query', v.partial(v.object({ objectType: v.picklist(['person', 'vehicle']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    sValidator('param', v.object({ serial: v.string(), zoneId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          resolution: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          objectType: v.picklist(['person', 'vehicle']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            audioRecordingEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
              ),
            ),
            motionBasedRetentionEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera',
              ),
            ),
            motionDetectorVersion: v.pipe(
              v.union([v.literal(1), v.literal(2)]),
              v.description(
                'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
              ),
            ),
            profileId: v.pipe(
              v.string(),
              v.description(
                "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
              ),
            ),
            quality: v.pipe(
              v.picklist(['Enhanced', 'High', 'Standard']),
              v.description(
                "Quality of the camera. Can be one of 'Standard', 'High' or 'Enhanced'. Not all qualities are supported by every camera model.",
              ),
            ),
            resolution: v.pipe(
              v.picklist(['1080x1080', '1280x720', '1920x1080', '2058x2058']),
              v.description(
                "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080' or '2058x2058'. Not all resolutions are supported by every camera model.",
              ),
            ),
            restrictedBandwidthModeEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/camera/video/settings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/camera/video/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            externalRtspEnabled: v.pipe(
              v.boolean(),
              v.description('Boolean indicating if external rtsp stream is exposed'),
            ),
          }),
        ),
        v.metadata({ examples: [{ externalRtspEnabled: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            fixedIpAssignments: v.pipe(
              v.array(
                v.object({
                  ip: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address you want to assign to a specific server or device',
                    ),
                  ),
                  mac: v.pipe(
                    v.string(),
                    v.description(
                      'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                    ),
                  ),
                  name: v.optional(
                    v.pipe(v.string(), v.description('A descriptive name of the assignment')),
                  ),
                }),
              ),
              v.description('list of all fixed IP assignments for a single MG'),
            ),
            reservedIpRanges: v.pipe(
              v.array(
                v.object({
                  comment: v.pipe(
                    v.string(),
                    v.description('Comment explaining the reserved IP range'),
                  ),
                  end: v.pipe(
                    v.string(),
                    v.description('Ending IP included in the reserved range of IPs'),
                  ),
                  start: v.pipe(
                    v.string(),
                    v.description('Starting IP included in the reserved range of IPs'),
                  ),
                }),
              ),
              v.description('list of all reserved IP ranges for a single MG'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    sValidator('param', v.object({ serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rules: v.pipe(
              v.array(
                v.object({
                  access: v.pipe(
                    v.string(),
                    v.description(
                      '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                    ),
                  ),
                  allowedIps: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                      ),
                    ),
                  ),
                  lanIp: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                    ),
                  ),
                  localPort: v.pipe(
                    v.string(),
                    v.description(
                      'A port or port ranges that will receive the forwarded traffic from the WAN',
                    ),
                  ),
                  name: v.optional(
                    v.pipe(v.string(), v.description('A descriptive name for the rule')),
                  ),
                  protocol: v.pipe(v.string(), v.description('TCP or UDP')),
                  publicPort: v.pipe(
                    v.string(),
                    v.description(
                      'A port or port ranges that will be forwarded to the host on the LAN',
                    ),
                  ),
                }),
              ),
              v.description('An array of port forwarding params'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/clients',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ports: v.pipe(
            v.array(v.string()),
            v.description(
              'List of switch ports. Example: [1, 2-5, 1_MA-MOD-8X10G_1, 1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8]',
            ),
          ),
        }),
        v.metadata({
          examples: [
            { ports: ['1', '2-5', '1_MA-MOD-8X10G_1', '1_MA-MOD-8X10G_2-1_MA-MOD-8X10G_8'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:serial/switchPortStatuses/packets',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    sValidator('param', v.object({ serial: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            major: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Desired major value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
              ),
            ),
            minor: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Desired minor value of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
              ),
            ),
            uuid: v.pipe(
              v.string(),
              v.description(
                "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's automatically generated value.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [{ major: 13, minor: 125, uuid: '00000000-0000-0000-000-000000000000' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
