import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DeviceSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of Tailscale IP addresses for the device,\nincluding both IPv4 (formatted as 100.x.y.z)\nand IPv6 (formatted as fd7a:115c:a1e0:a:b:c:d:e) addresses.\n',
      jsonSchemaExamples: [['100.87.74.78', 'fd7a:115c:a1e0:ac82:4843:ca90:697d:c36e']],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The legacy identifier for a device; you\ncan supply this value wherever {deviceId} is indicated in the\nendpoint. Note that although "id" is still accepted, "nodeId" is\npreferred.\n',
      jsonSchemaExamples: ['92960230385'],
    }),
  ),
  nodeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The preferred identifier for a device;\nsupply this value wherever {deviceId} is indicated in the endpoint.\n',
      jsonSchemaExamples: ['n292kg92CNTRL'],
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user who registered the node. For untagged nodes,\n this user is the device owner.\n',
      jsonSchemaExamples: ['amelie@example.com'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
      jsonSchemaExamples: ['pangolin.tailfe8c.ts.net'],
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The machine name in the admin console.\nLearn more about machine names at https://tailscale.com/docs/concepts/machine-names.\n',
      jsonSchemaExamples: ['pangolin'],
    }),
  ),
  clientVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the Tailscale client\nsoftware; this is empty for external devices.\n',
      jsonSchemaExamples: ['v1.36.0'],
    }),
  ),
  updateAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "'true' if a Tailscale client version\nupgrade is available. This value is empty for external devices.\n",
      jsonSchemaExamples: [false],
    }),
  ),
  os: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The operating system that the device is running.\n',
      jsonSchemaExamples: ['linux'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date on which the device was added\nto the tailnet; this is empty for external devices.\n',
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
  connectedToControl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the device recently maintained a TCP connection to the Tailscale control server.\n',
      jsonSchemaExamples: [true],
    }),
  ),
  lastSeen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the device was last connected to the Tailscale control server. Omitted if the device has never been online or `connectedToControl` is true.\n',
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
  keyExpiryDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "'true' if the keys for the device will not expire.\nLearn more at https://tailscale.com/docs/features/access-control/key-expiry.\n",
      jsonSchemaExamples: [false],
    }),
  ),
  expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The expiration date of the device's auth key.\nLearn more about key expiry at https://tailscale.com/docs/features/access-control/key-expiry.\n",
      jsonSchemaExamples: ['2023-05-30T04:44:05Z'],
    }),
  ),
  authorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "'true' if the device has been authorized to join the tailnet; otherwise, 'false'.\nLearn more about device authorization at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
      jsonSchemaExamples: [false],
    }),
  ),
  isExternal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "'true', indicates that a device is not a member of the tailnet, but is shared in to the tailnet;\nif 'false', the device is a member of the tailnet.\nLearn more about node sharing at https://tailscale.com/docs/features/sharing.\n",
      jsonSchemaExamples: [false],
    }),
  ),
  multipleConnections: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "'true', indicates that multiple devices are currently connected using the same node key, which is usually a sign of node state being copied between machines.\nIf only one device is connected using this node's key, the field is omitted.\nIf the number of live connections goes back to 0 or 1, this field is also omitted, meaning it's not sticky. In case an attacker steals node state from a legitimate node, they can mask their activities by not connecting concurrently with the legitimate node.\n",
      jsonSchemaExamples: [true],
    }),
  ),
  machineKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For internal use and is not required for any API operations.\nThis value is empty for external devices.\n',
      jsonSchemaExamples: [''],
    }),
  ),
  nodeKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Mostly for internal use, required for select operations, such as adding a node to a locked tailnet.\nLearn about tailnet locks at https://tailscale.com/docs/features/tailnet-lock.\n',
      jsonSchemaExamples: ['nodekey:01234567890abcdef'],
    }),
  ),
  blocksIncomingConnections: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '\'true\' if the device is not allowed to accept any connections over Tailscale, including pings.\nLearn more in the "Allow incoming connections" section of https://tailscale.com/docs/features/client/manage-preferences.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  enabledRoutes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The subnet routes for this device that have been approved by a tailnet admin.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
      jsonSchemaExamples: [['10.0.0.0/16', '192.168.1.0/24']],
    }),
  ),
  advertisedRoutes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The subnets this device requests to expose.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
      jsonSchemaExamples: [['10.0.0.0/16', '192.168.1.0/24']],
    }),
  ),
  clientConnectivity: Schema.optionalKey(
    Schema.Struct({
      endpoints: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "Client's magicsock UDP IP:port endpoints (IPv4 or IPv6).\n",
          jsonSchemaExamples: [['199.9.14.201:59128', '192.68.0.21:59128']],
        }),
      ),
      mappingVariesByDestIP: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: "'true' if the host's NAT mappings vary based on the destination IP.\n",
          jsonSchemaExamples: [false],
        }),
      ),
      latency: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            preferred: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "'true' for the node's preferred DERP server for incoming traffic.\n",
              }),
            ),
            latencyMs: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Current latency to DERP server.\n' }),
            ),
          }),
        ).annotate({
          description: 'Map of DERP server locations and their current latency.',
          jsonSchemaExamples: [
            {
              Dallas: { latencyMs: 60.463043 },
              'New York City': { preferred: true, latencyMs: 31.323811 },
            },
          ],
        }),
      ),
      clientSupports: Schema.optionalKey(
        Schema.Struct({
          hairPinning: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'This information is no longer tracked and will always be null.\n',
              jsonSchemaExamples: [null],
            }),
          ),
          ipv6: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "'true' if the device OS supports IPv6,\nregardless of whether IPv6 internet connectivity is available.\n",
              jsonSchemaExamples: [false],
            }),
          ),
          pcp: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "'true' if PCP port-mapping service exists on your router.\n",
              jsonSchemaExamples: [false],
            }),
          ),
          pmp: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "'true' if NAT-PMP port-mapping service exists on your router.\n",
              jsonSchemaExamples: [false],
            }),
          ),
          udp: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "'true' if UDP traffic is enabled on the current network;\nif 'false', Tailscale may be unable to make direct connections, and will rely on our DERP servers.\n",
              jsonSchemaExamples: [false],
            }),
          ),
          upnp: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: "'true' if UPnP port-mapping service exists on your router.\n",
              jsonSchemaExamples: [false],
            }),
          ),
        }).annotate({ description: 'Identifies features supported by the client.\n' }),
      ),
    }).annotate({
      description:
        "clientConnectivity provides a report on the device's current physical network conditions.\n",
      jsonSchemaExamples: [
        {
          endpoints: ['199.9.14.201:59128', '192.68.0.21:59128'],
          latency: {
            Dallas: { latencyMs: 60.463043 },
            'New York City': { preferred: true, latencyMs: 31.323811 },
          },
          mappingVariesByDestIP: false,
          clientSupports: {
            hairPinning: null,
            ipv6: false,
            pcp: false,
            pmp: false,
            udp: false,
            upnp: false,
          },
        },
      ],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Lets you assign an identity to a device that is separate from human users, and use it as part of an ACL to restrict access.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\nThis value is empty for external devices.\nLearn more about tags at https://tailscale.com/docs/features/tags.\n',
      jsonSchemaExamples: [['tag:golink']],
    }),
  ),
  tailnetLockError: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates an issue with the tailnet lock node-key signature on this device.\nThis field is only populated when tailnet lock is enabled.\n',
      jsonSchemaExamples: [''],
    }),
  ),
  tailnetLockKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The node's tailnet lock key.\nEvery node generates a tailnet lock key (so the value will be present) even if tailnet lock is not enabled.\nLearn more about tailnet lock at https://tailscale.com/docs/features/tailnet-lock.\n",
      jsonSchemaExamples: [''],
    }),
  ),
  sshEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "'true' if Tailscale SSH is enabled on this device.\nLearn more about Tailscale SSH at https://tailscale.com/docs/features/tailscale-ssh.\n",
      jsonSchemaExamples: [false],
    }),
  ),
  postureIdentity: Schema.optionalKey(
    Schema.Struct({
      serialNumbers: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['CP74LFQJXM']] }),
      ),
      disabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      description:
        'Contains extra identifiers from the device when the tailnet it is connected to has device posture identification collection enabled.\nIf the device has not opted-in to posture identification collection, this will contain {"disabled": true}.\nLearn more about posture identity at https://tailscale.com/docs/features/access-control/device-management/how-to/manage-identity.\n',
      jsonSchemaExamples: [{ serialNumbers: ['CP74LFQJXM'] }],
    }),
  ),
  postureStatus: Schema.optionalKey(
    Schema.Struct({
      passing: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Reports whether the device is passing this posture.',
        }),
      ),
      impacting: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the status of this posture affects the connectivity of the device.',
        }),
      ),
      failingAssertions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'List of posture assertions the device is failing. Empty if the device is passing.',
        }),
      ),
    }).annotate({ description: 'Reports the status of a single posture for a device.\n' }),
  ),
  isEphemeral: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "'true' if the device is ephemeral.\nLearn more about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n",
      jsonSchemaExamples: [false],
    }),
  ),
  distro: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The operating system distribution that the device is running.\n',
          jsonSchemaExamples: ['ubuntu'],
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The operating system distribution version that the device is running.\n',
          jsonSchemaExamples: ['25.04'],
        }),
      ),
      codeName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The operating system distribution code name that the device is running.\n',
          jsonSchemaExamples: ['Plucky Puffin'],
        }),
      ),
    }).annotate({
      description: 'distro provides details of the operating system distribution, if available.\n',
      jsonSchemaExamples: [{ name: 'ubuntu', version: '25.04', codeName: 'Plucky Puffin' }],
    }),
  ),
}).annotate({
  description:
    'A Tailscale device (sometimes referred to as *node* or *machine*), is any computer or mobile device that joins a tailnet.\n\nEach device has a unique ID (`nodeId` in the schema below) that is used to identify the device in API calls.\nThis ID can be found by going to the [Machines](https://login.tailscale.com/admin/machines) page in the admin console,\nselecting the relevant device, then finding the ID in the Machine Details section.\nYou can also [list all devices](#tag/devices/get/tailnet/{tailnet}/devices) in the tailnet to get their `nodeId` values.\n',
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const ErrorSchema = Schema.Struct({ message: Schema.String })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const DeviceRoutesSchema = Schema.Struct({
  advertisedRoutes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The subnets this device requests to expose.\n',
      jsonSchemaExamples: [['10.0.0.0/16', '192.168.1.0/24']],
    }),
  ),
  enabledRoutes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The subnet routes for this device that have been approved by a tailnet admin.\n',
      jsonSchemaExamples: [['10.0.0.0/16', '192.168.1.0/24']],
    }),
  ),
})

export type DeviceRoutes = Schema.Schema.Type<typeof DeviceRoutesSchema>

export const DevicePostureAttributesSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
    ).annotate({
      description:
        'Contains all the posture attributes assigned to a node.\nAttribute values can be strings, numbers or booleans.\n',
    }),
  ),
  expiries: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Expiry time for a given posture attribute.',
        jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
      }),
    ).annotate({ description: 'Contains the expiry time for each posture attribute, if set.\n' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      attributes: {
        'custom:myScore': 80,
        'custom:diskEncryption': true,
        'custom:myAttribute': 'my_value',
        'node:os': 'linux',
        'node:osVersion': '5.19.0-42-generic',
        'node:tsReleaseTrack': 'stable',
        'node:tsVersion': '1.40.0',
        'node:tsAutoUpdate': false,
        'node:tsStateEncrypted': false,
      },
      expiries: { 'custom:myScore': '2024-04-23T18:25:43.511Z' },
    },
  ],
})

export type DevicePostureAttributes = Schema.Schema.Type<typeof DevicePostureAttributesSchema>

export const DeviceInviteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the invite.\nSupply this value wherever {deviceInviteId} is indicated in the endpoint.\n',
      jsonSchemaExamples: ['12346'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The creation time of the invite.\n',
      jsonSchemaExamples: ['2024-04-03T21:38:49.333829261Z'],
    }),
  ),
  tailnetId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the tailnet to which the shared device belongs.\n',
        jsonSchemaExamples: [59954],
      }),
  ),
  deviceId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the device being shared.\n',
        jsonSchemaExamples: [11055],
      }),
  ),
  sharerId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the user who created the share invite.\n',
        jsonSchemaExamples: [22012],
      }),
  ),
  multiUse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies whether this device invite can be accepted\nmore than once.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  allowExitNode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  lastEmailSentAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
      jsonSchemaExamples: ['2024-04-03T21:38:49.333829261Z'],
    }),
  ),
  inviteUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link to accept the invite.\nAnyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n',
      jsonSchemaExamples: ['https://login.tailscale.com/admin/invite/<code>'],
    }),
  ),
  accepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` when the share invite has been accepted.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  acceptedBy: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'The ID of the user who accepted the share invite.\n',
            jsonSchemaExamples: [33223],
          }),
      ),
      loginName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The login name of the user who accepted the share invite.\n',
          jsonSchemaExamples: ['someone@example.com'],
        }),
      ),
      profilePicUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The profile pic URL for the user who accepted the share invite.\n',
          jsonSchemaExamples: [''],
        }),
      ),
    }).annotate({
      description:
        'Set when the invite has been accepted.\nIt holds information about the user who accepted the share invite.\n',
    }),
  ),
}).annotate({
  description:
    "A device invite is an invitation that shares a device with an external\nuser (a user not in the device's tailnet).\n\nEach device invite has a unique ID that is used to identify the invite\nin API calls. You can find all device invite IDs for a particular device\nby [listing all device invites](#tag/deviceinvites/POST/device/{deviceId}/device-invites)\nfor a device.\n",
})

export type DeviceInvite = Schema.Schema.Type<typeof DeviceInviteSchema>

export const UserInviteSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier for the invite.\nSupply this value wherever `userInviteId` is indicated in the endpoint.\n',
    jsonSchemaExamples: ['12346'],
  }),
  role: Schema.Literals([
    'member',
    'admin',
    'it-admin',
    'network-admin',
    'billing-admin',
    'auditor',
  ]).annotate({
    description: 'The tailnet user role to assign to the invited user upon accepting the invite.\n',
    jsonSchemaExamples: ['admin'],
  }),
  tailnetId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The ID of the tailnet to which the user was invited.\n',
      jsonSchemaExamples: [59954],
    }),
  inviterId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The ID of the user who created the invite.\n',
      jsonSchemaExamples: [22012],
    }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  lastEmailSentAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
      jsonSchemaExamples: ['2024-04-03T21:38:49.333829261Z'],
    }),
  ),
  inviteUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Included when `email` is not part of the tailnet's domain,\nor when `email` is empty. It is the link to accept the invite.\n\nWhen included, anyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n\nWhen `email` is part of the tailnet's domain (has the same @domain.com\nsuffix as the tailnet), the user can join the tailnet automatically by\nlogging in with their domain email at https://login.tailscale.com/start.\nThey'll be assigned the specified `role` upon signing in for the first\ntime.\n",
      jsonSchemaExamples: ['https://login.tailscale.com/admin/invite/<code>'],
    }),
  ),
}).annotate({
  description:
    'A user invite is an active invitation that lets a user join a tailnet\nwith a preassigned [user role](https://tailscale.com/docs/reference/user-roles).\n\nEach user invite has a unique ID that is used to identify the invite\nin API calls. You can find all user invite IDs for a particular tailnet\nby [listing user invites](#tag/userinvites/get/tailnet/{tailnet}/user-invites).\n',
})

export type UserInvite = Schema.Schema.Type<typeof UserInviteSchema>

export const ConfigurationAuditLogSchema = Schema.Struct({
  eventTime: Schema.String.annotate({
    description: 'Timestamp of the audit log event, in RFC 3339 format.',
    jsonSchemaExamples: ['2024-06-06T15:25:26.583893Z'],
  }),
  type: Schema.Literal('CONFIG').annotate({ description: 'The type of log (always "CONFIG").' }),
  deferredAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp recording the time that the audit log rate limiter enqueued the record to be logged at a future time, in RFC 3339 format.',
      jsonSchemaExamples: ['0001-01-01T00:00:00Z'],
    }),
  ),
  eventGroupID: Schema.String.annotate({
    description:
      'Identifier assigned to one or more audit log events, all of which are the result of a single operation.',
    jsonSchemaExamples: ['0378d8f57300d172ef7ae3826e097ef0'],
  }),
  origin: Schema.Literals([
    'ADMIN_CONSOLE',
    'CONFIG_API',
    'CONTROL',
    'IDENTITY_PROVIDER',
    'NODE',
    'SUPPORT_REQUEST',
    'STRIPE',
    'SECURITY_NOTIFICATION',
    'LEGAL_NOTIFICATION',
    'BORDER0_API',
  ]).annotate({
    description:
      'The initiator of the action that generated the event, typically an API or user interface, like the Tailscale admin panel.',
    jsonSchemaExamples: ['ADMIN_CONSOLE'],
  }),
  actor: Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID (user ID or node ID) of the actor.',
        jsonSchemaExamples: ['uZKk3KSfrH11DEVEL'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'USER',
        'NODE',
        'AUTOMATED_WORKER',
        'OAUTH_CLIENT',
        'SCIM',
        'MULLVAD',
        'LOGSTREAM',
        'SECRET_SCANNER',
        'PAM_CONNECTOR',
        'PAM_SERVICE_ACCOUNT',
      ]).annotate({ description: 'The entity type of the actor.', jsonSchemaExamples: ['USER'] }),
    ),
    loginName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The login name of the actor at time of the action.',
        jsonSchemaExamples: ['lion.dahlia.armadillo@example.com'],
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The display name of the actor at time of the action.',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Indicates the tags owning a node. Its value is only set if `type` is `NODE`.',
        jsonSchemaExamples: [['server', 'datacenter1']],
      }),
    ),
  }).annotate({ description: 'The person who caused the action related to this event.' }),
  target: Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique ID (user id, tailnet SID, or node id) of the target.',
        jsonSchemaExamples: ['nBLYviWLGB21DEVEL'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the entity at time of the action.',
        jsonSchemaExamples: ['silver-robin-horse-albatross-armadillo.taile18a.ts.net'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'TAILNET',
        'USER',
        'GROUP',
        'NODE',
        'API_KEY',
        'INVITE',
        'SHARE',
        'BILLING',
        'ADMIN_CONSOLE',
        'WEB_INTERFACE',
        'WEBHOOK_ENDPOINT',
        'FAILED_REQUEST',
      ]).annotate({ description: 'The entity type of Target.', jsonSchemaExamples: ['NODE'] }),
    ),
    isEphemeral: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the target is ephemeral. Its value should only be set if `type` is `NODE``.',
        jsonSchemaExamples: [true],
      }),
    ),
    property: Schema.optionalKey(
      Schema.Literals([
        'ACL',
        'ACL_TAGS',
        'ACCOUNT_EMAIL',
        'ADDRESS',
        'ALLOWED_IPS',
        'AUTO_APPROVED_ROUTES',
        'ATTRIBUTES',
        'BILLING_OWNER',
        'COLLECT_SERVICES',
        'COLLECT_POSTURE_IDENTITY',
        'MULLVAD_VPN',
        'DNS_CONFIG',
        'EMAIL',
        'EXIT_NODE',
        'FEATURE',
        'FILE_SHARING',
        'HTTPS',
        'KEY_EXPIRY_TIME',
        'KEY_EXPIRY',
        'LOG_EXIT_FLOWS',
        'LOGSTREAM_ENDPOINT',
        'MAGIC_DNS',
        'MACHINE_AUTH_NEEDED',
        'MACHINE_APPROVAL_NEEDED',
        'USER_APPROVAL_REQUIRED',
        'MACHINE_NAME',
        'MAX_KEY_DURATION',
        'NETWORK_FLOW_LOGGING',
        'GEOSTEERING',
        'NODE_SHARE',
        'TAILNET_INVITE',
        'PAYMENT_INFO',
        'POSTURE_IDENTITY',
        'POSTURE_INTEGRATION',
        'USER_ROLE',
        'SCIM',
        'SECURITY_EMAIL',
        'STRIPE_CUSTOMER_ID',
        'SUBSCRIPTION',
        'SUBSCRIBED_EVENTS',
        'SUPPORT_EMAIL',
        'SECRET',
        'TCD',
        'TKA',
        'AUTH_PROVIDER',
        'ROUTE_SELECTION',
      ]).annotate({
        description:
          "The property name on this target which was updated by the event. When empty, the event didn't update any fields on this target.",
        jsonSchemaExamples: ['ALLOWED_IPS'],
      }),
    ),
  }).annotate({ description: "The object of this event's action." }),
  action: Schema.Literals([
    'LOGIN',
    'LOGOUT',
    'CREATE',
    'UPDATE',
    'DELETE',
    'CANCEL',
    'REVOKE',
    'APPROVE',
    'SUSPEND',
    'RESTORE',
    'ENABLE',
    'DISABLE',
    'ACCEPT',
    'EXPIRED',
    'PUSH_USER',
    'PUSH_GROUP',
    'VERIFY',
    'JOIN_WAITLIST',
    'INVITE',
    'JOIN',
    'LEAVE',
    'RESEND',
    'MIGRATE_AUTH_PROVIDER',
  ]).annotate({
    description: 'The type of change attempted against the `target`.',
    jsonSchemaExamples: ['CREATE'],
  }),
  old: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Number,
      Schema.Number.check(Schema.isInt()),
      Schema.Boolean,
      Schema.Array(Schema.Unknown),
      Schema.Struct({}),
    ]).annotate({ description: 'The value of `target.property`` prior to the event.' }),
  ),
  new: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Number,
      Schema.Number.check(Schema.isInt()),
      Schema.Boolean,
      Schema.Array(Schema.Unknown),
      Schema.Struct({}),
    ]).annotate({ description: 'The value of `target.property` after the event.' }),
  ),
  actionDetails: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about the event, such as a client-provided reason, if it exists.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provided when the configuration change failed to be completed. It is a user-presentable reason for the failure.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      action: 'CREATE',
      actor: {
        displayName: 'Lion Dahlia Armadillo',
        id: 'uZKk3KSfrH11DEVEL',
        loginName: 'lion.dahlia.armadillo@example.com',
        type: 'USER',
      },
      deferredAt: '0001-01-01T00:00:00Z',
      eventGroupID: '0378d8f57300d172ef7ae3826e097ef0',
      eventTime: '2024-06-06T15:25:26.583893Z',
      origin: 'ADMIN_CONSOLE',
      target: {
        id: 'nBLYviWLGB21DEVEL',
        isEphemeral: true,
        name: 'silver-robin-horse-albatross-armadillo.taile18a.ts.net',
        type: 'NODE',
      },
      type: 'CONFIG',
    },
  ],
})

export type ConfigurationAuditLog = Schema.Schema.Type<typeof ConfigurationAuditLogSchema>

export const ConnectionCountsSchema = Schema.Struct({
  proto: Schema.optionalKey(
    Schema.Literals([
      'ah',
      'dccp',
      'egp',
      'esp',
      'gre',
      'icmp',
      'igmp',
      'igp',
      'ipv4',
      'ipv6-icmp',
      'sctp',
      'tcp',
      'udp',
    ]).annotate({
      description: 'IP protocol name (or number if no name used).',
      jsonSchemaExamples: ['ipv4'],
    }),
  ),
  src: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source addr:port.',
      jsonSchemaExamples: ['108.86.185.125:52343'],
    }),
  ),
  dst: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Destination addr:port.',
      jsonSchemaExamples: ['108.86.185.126:443'],
    }),
  ),
  txPkts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of packets sent.',
      jsonSchemaExamples: [10],
    }),
  ),
  txBytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of bytes sent.',
      jsonSchemaExamples: [1000],
    }),
  ),
  rxPkts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of packets received.',
      jsonSchemaExamples: [10],
    }),
  ),
  rxBytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of bytes received.',
      jsonSchemaExamples: [1000],
    }),
  ),
})

export type ConnectionCounts = Schema.Schema.Type<typeof ConnectionCountsSchema>

export const NetworkFlowLogSchema = Schema.Struct({
  logged: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the flow log, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-06-06T15:27:26.583893Z'],
    }),
  ),
  nodeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the node.',
      jsonSchemaExamples: ['nBLYviWLGB21DEVEL'],
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which flow started, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-06-06T15:25:26.583893Z'],
    }),
  ),
  end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which flow ended, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-06-06T15:26:26.583893Z'],
    }),
  ),
  virtualTraffic: Schema.optionalKey(Schema.Array(ConnectionCountsSchema)),
  subnetTraffic: Schema.optionalKey(Schema.Array(ConnectionCountsSchema)),
  exitTraffic: Schema.optionalKey(Schema.Array(ConnectionCountsSchema)),
  physicalTraffic: Schema.optionalKey(Schema.Array(ConnectionCountsSchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      logged: '2024-06-06T15:27:26.583893Z',
      nodeId: 'nBLYviWLGB21DEVEL',
      start: '2024-06-06T15:25:26.583893Z',
      end: '2024-06-06T15:26:26.583893Z',
      virtualTraffic: [
        {
          proto: 'ipv4',
          src: '108.86.185.125:52343',
          dst: '108.86.185.126:443',
          txPkts: 10,
          txBytes: 10000,
          rxPkts: 10,
          rxBytes: 10000,
        },
      ],
      subnetTraffic: [
        {
          proto: 'ipv4',
          src: '108.86.185.125:52343',
          dst: '108.86.185.126:443',
          txPkts: 10,
          txBytes: 10000,
          rxPkts: 10,
          rxBytes: 10000,
        },
      ],
      exitTraffic: [
        {
          proto: 'ipv4',
          src: '108.86.185.125:52343',
          dst: '108.86.185.126:443',
          txPkts: 10,
          txBytes: 10000,
          rxPkts: 10,
          rxBytes: 10000,
        },
      ],
      physicalTraffic: [
        {
          proto: 'ipv4',
          src: '108.86.185.125:52343',
          dst: '108.86.185.126:443',
          txPkts: 10,
          txBytes: 10000,
          rxPkts: 10,
          rxBytes: 10000,
        },
      ],
    },
  ],
})

export type NetworkFlowLog = Schema.Schema.Type<typeof NetworkFlowLogSchema>

export const LogTypeSchema = Schema.Literals(['configuration', 'network']).annotate({
  description: 'The type of log for logging endpoints.\n',
  jsonSchemaExamples: ['configuration'],
})

export type LogType = Schema.Schema.Type<typeof LogTypeSchema>

export const LogstreamEndpointPublishingStatusSchema = Schema.Struct({
  lastActivity: Schema.String.annotate({
    description: 'Timestamp of the most recent publishing activity, in RFC 3339 format.',
    jsonSchemaExamples: ['2024-06-10T15:42:13.984555636Z'],
  }),
  lastError: Schema.String.annotate({
    description: 'The most recent error (if any).',
    jsonSchemaExamples: ['Something went wrong.'],
  }),
  maxBodySize: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The size of the largest single request body.',
    jsonSchemaExamples: [524288],
  }),
  numBytesSent: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total bytes published across all requests.',
    jsonSchemaExamples: [17238983],
  }),
  numEntriesSent: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of entries published.',
    jsonSchemaExamples: [8363],
  }),
  numSpoofedEntries: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The number of spoofed entries published. A spoofed entry is one that failed to validate because we did not see receive a matching flow log from the other side of the connection.',
    jsonSchemaExamples: [0],
  }),
  numTotalRequests: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of requests made to the streaming endpoint.',
    jsonSchemaExamples: [10610],
  }),
  numFailedRequests: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of requests to the streaming endpoint that have failed.',
    jsonSchemaExamples: [5434],
  }),
  rateBytesSent: Schema.Number.annotate({
    description:
      'The exponentially weighted moving average rate at which data is being streamed to the endpoint, in bytes per second.',
    jsonSchemaExamples: [3.524073767296142],
  }),
  rateEntriesSent: Schema.Number.annotate({
    description:
      'The exponentially weighted moving average rate at which entries are being sent to the endpoint, in entries per second.',
    jsonSchemaExamples: [0.008564949767446907],
  }),
  rateTotalRequests: Schema.Number.annotate({
    description:
      'The exponentially weighted moving average rate at which requests are being made to the endpoint, in requests per second.',
    jsonSchemaExamples: [0.0037038341100629453],
  }),
  rateFailedRequests: Schema.Number.annotate({
    description:
      'The exponentially weighted moving average rate at which requests are failing, in requests per second.',
    jsonSchemaExamples: [4.1431119220540763e-157],
  }),
}).annotate({
  description: 'Latest status of log stream publishing for a specific type of log.',
  jsonSchemaExamples: [
    {
      lastActivity: '2024-06-10T15:42:13.984555636Z',
      lastError: '',
      maxBodySize: 524288,
      numBytesSent: 17238983,
      numEntriesSent: 8363,
      numFailedRequests: 5434,
      numSpoofedEntries: 0,
      numTotalRequests: 10610,
      rateBytesSent: 3.524073767296142,
      rateEntriesSent: 0.008564949767446907,
      rateFailedRequests: 4.1431119220540763e-157,
      rateTotalRequests: 0.0037038341100629453,
    },
  ],
})

export type LogstreamEndpointPublishingStatus = Schema.Schema.Type<
  typeof LogstreamEndpointPublishingStatusSchema
>

export const LogstreamEndpointConfigurationSchema = Schema.Struct({
  logType: Schema.optionalKey(
    LogTypeSchema.annotate({
      description: 'The type of log that is streamed to this endpoint.',
      readOnly: true,
    }),
  ),
  destinationType: Schema.optionalKey(
    Schema.Literals([
      'splunk',
      'elastic',
      'panther',
      'cribl',
      'crowdstrike',
      'datadog',
      'axiom',
      's3',
    ]).annotate({
      description: 'The type of system to which logs are being streamed.',
      jsonSchemaExamples: ['elastic'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
      jsonSchemaExamples: ['http://100.71.134.73:80/config-log-datastream'],
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username with which log streams to this endpoint are authenticated.',
      jsonSchemaExamples: ['myusername'],
    }),
  ),
  uploadPeriodMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1440)).annotate({
      description:
        'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
      jsonSchemaExamples: [5],
    }),
  ),
  compressionFormat: Schema.optionalKey(
    Schema.Literals(['zstd', 'gzip', 'none']).annotate({
      description:
        'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
      jsonSchemaExamples: ['zstd'],
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token/password with which log streams to this endpoint should be authenticated.',
      jsonSchemaExamples: ['mytoken'],
      writeOnly: true,
    }),
  ),
  s3Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The S3 bucket name. Required if the destinationType is `s3`.',
      jsonSchemaExamples: ['mycompany-mybucket'],
    }),
  ),
  s3Region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  s3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
    }),
  ),
  s3AuthenticationType: Schema.optionalKey(
    Schema.Literals(['accesskey', 'rolearn']).annotate({
      description:
        'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
    }),
  ),
  s3AccessKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
    }),
  ),
  s3SecretAccessKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
      writeOnly: true,
    }),
  ),
  s3RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
    }),
  ),
  s3ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
      readOnly: true,
    }),
  ),
  gcsBucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The GCS bucket name. Required if the destinationType is `gcs`.',
    }),
  ),
  gcsKeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional GCS key prefix to append to the GCS bucket name.',
    }),
  ),
  gcsScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The GCS scopes needed to be able to write to the GCS bucket.',
    }),
  ),
  gcsCredentials: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
    }),
  ),
}).annotate({
  description: 'The current configuration of a log streaming endpoint.',
  jsonSchemaExamples: [
    {
      logType: 'configuration',
      destinationType: 'elastic',
      url: 'http://100.71.134.73:80/config-log-datastream',
      user: 'myusername',
    },
  ],
})

export type LogstreamEndpointConfiguration = Schema.Schema.Type<
  typeof LogstreamEndpointConfigurationSchema
>

export const AwsExternalIdSchema = Schema.Struct({
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The external id that Tailscale will supply to AWS when authenticating using role-based authentication.',
      jsonSchemaExamples: ['60fe9ce7-7791-4ab3-ab34-4294f5972725'],
    }),
  ),
  tailscaleAwsAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The AWS account id that Tailscale will supply to AWS when authenticating using role-based authentication.',
      jsonSchemaExamples: ['001234567890'],
    }),
  ),
}).annotate({
  description: 'An external ID for use in authenticating to AWS using role-based authentication.',
  jsonSchemaExamples: [
    { externalId: '60fe9ce7-7791-4ab3-ab34-4294f5972725', tailscaleAwsAccountId: '001234567890' },
  ],
})

export type AwsExternalId = Schema.Schema.Type<typeof AwsExternalIdSchema>

export const DnsPreferencesSchema = Schema.Struct({
  magicDNS: Schema.Boolean.annotate({
    description: 'Whether MagicDNS is active for this tailnet.\n',
    jsonSchemaExamples: [true],
  }),
})

export type DnsPreferences = Schema.Schema.Type<typeof DnsPreferencesSchema>

export const DnsSearchPathsSchema = Schema.Struct({
  searchPaths: Schema.Array(Schema.String).annotate({
    description: 'The search domains for the given tailnet.\n',
    jsonSchemaExamples: [['user1.example.com', 'user2.example.com']],
  }),
})

export type DnsSearchPaths = Schema.Schema.Type<typeof DnsSearchPathsSchema>

export const SplitDnsSchema = Schema.Record(
  Schema.String,
  Schema.NullOr(Schema.Array(Schema.String)),
).annotate({
  description: 'Map of domain names to lists of nameservers or to `null`.\n',
  jsonSchemaExamples: [{ 'example.com': ['1.1.1.1', '1.2.3.4'], 'other.com': ['2.2.2.2'] }],
})

export type SplitDns = Schema.Schema.Type<typeof SplitDnsSchema>

export const DnsConfigurationResolverSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IPv4 or IPv6 address of the DNS resolver.\n',
      jsonSchemaExamples: ['1.1.1.1'],
    }),
  ),
  useWithExitNode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this resolver should still be used when a device is configured to use a Tailscale exit node. Requires Tailscale v1.88.1 or later.\n',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DnsConfigurationResolver = Schema.Schema.Type<typeof DnsConfigurationResolverSchema>

export const DnsConfigurationPreferencesSchema = Schema.Struct({
  overrideLocalDNS: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, resolvers in `nameservers` override the local OS DNS configuration; if false, local resolvers are used.\n',
      jsonSchemaExamples: [true],
    }),
  ),
  magicDNS: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether MagicDNS is enabled for this tailnet.\n',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type DnsConfigurationPreferences = Schema.Schema.Type<
  typeof DnsConfigurationPreferencesSchema
>

export const DnsConfigurationSchema = Schema.Struct({
  nameservers: Schema.optionalKey(
    Schema.Array(DnsConfigurationResolverSchema).annotate({
      description:
        'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
      jsonSchemaExamples: [
        [
          { address: '8.8.8.8', useWithExitNode: true },
          { address: '1.1.1.1', useWithExitNode: false },
        ],
      ],
    }),
  ),
  splitDNS: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.NullOr(Schema.Array(DnsConfigurationResolverSchema)),
    ).annotate({
      description:
        'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
      jsonSchemaExamples: [
        {
          'corp.example.com': [
            { address: '10.0.0.53', useWithExitNode: true },
            { address: '10.0.1.53', useWithExitNode: true },
          ],
          'other.internal': [{ address: '10.0.2.53', useWithExitNode: false }],
        },
      ],
    }),
  ),
  searchPaths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Search domain paths to apply.\n',
      jsonSchemaExamples: [['user1.example.com', 'user2.example.com']],
    }),
  ),
  preferences: Schema.optionalKey(DnsConfigurationPreferencesSchema),
})

export type DnsConfiguration = Schema.Schema.Type<typeof DnsConfigurationSchema>

export const KeyCapabilitiesSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Struct({
      create: Schema.optionalKey(
        Schema.Struct({
          reusable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'reusable for auth keys only; reusable auth keys can be used multiple times to register different devices.\nLearn more about reusable auth keys at https://tailscale.com/docs/features/access-control/auth-keys#types-of-auth-keys.\n',
              jsonSchemaExamples: [true],
            }),
          ),
          ephemeral: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'ephemeral for auth keys only; ephemeral keys are used to connect and then clean up short-lived devices.\nLearn about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n',
              jsonSchemaExamples: [false],
            }),
          ),
          preauthorized: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "preauthorized for auth keys only; these are also referred to as \"pre-approved\" keys. 'true' means that devices\nregistered with this key won't require additional approval from a tailnet admin.\nLearn about device approval at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
              jsonSchemaExamples: [true],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "tags are the tags that will be set on devices registered with this key.\nLearn about tags at https://tailscale.com/docs/features/tags.\n\nWhether tags are required or optional depends on the owner of the auth key:\n- When creating an auth key owned by the tailnet (using OAuth), it must have tags. The auth tags specified for that new auth key must exactly match the tags that are on the OAuth client used to create that auth key (or they must be tags that are owned by the tags that are on the OAuth client used to create the auth key).\n- When creating an auth key owned by a user (using a user's access token), tags are optional.\n",
              jsonSchemaExamples: [['tag:example']],
            }),
          ),
          nodeAttributes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Boolean]),
            ).annotate({
              description:
                'nodeAttributes are custom device posture attributes that will be set on devices registered with this key.\nAttribute keys must be in the `custom:` namespace, and values must be strings, integers, or booleans.\nAt most 100 attributes may be set.\nLearn about device posture attributes at https://tailscale.com/docs/features/device-posture.\n\nCreating an auth key with node attributes requires permission to write device posture attributes.\n',
              jsonSchemaExamples: [{ 'custom:environment': 'production', 'custom:rack': 12 }],
            }),
          ),
        }).annotate({
          description: "`create` specifies the key's permissions when creating devices.\n",
        }),
      ),
    }).annotate({
      description:
        "`devices` specifies the key's permissions over devices.\nThis field is only populated for auth keys.\n",
    }),
  ),
}).annotate({ description: '`capabilities` is a mapping of resources to permissible actions.\n' })

export type KeyCapabilities = Schema.Schema.Type<typeof KeyCapabilitiesSchema>

export const KeySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] })),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secret key material (only populated at creation time).',
      jsonSchemaExamples: ['tskey-auth-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'],
    }),
  ),
  keyType: Schema.optionalKey(
    Schema.Literals(['auth', 'client', 'api', 'federated']).annotate({
      description:
        'The type of key. Can be one of "auth", "client", "federated", or "api".\n- "auth" refers to machine auth keys.\n- "client" refers to OAuth clients.\n- "federated" refers to federated identities.\n- "api" refers to personal API access tokens or tokens generated using an OAuth client or federated identity.\n',
      jsonSchemaExamples: ['auth'],
    }),
  ),
  expirySeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Duration in seconds until the key expires.\nOnly applies to auth keys.\n',
        jsonSchemaExamples: [7776000],
      }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-12-09T23:22:39Z'] }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-12-09T23:22:39Z'] }),
  ),
  expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-03-09T23:22:39Z'] }),
  ),
  revoked: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2022-03-12T23:22:39Z'] }),
  ),
  capabilities: Schema.optionalKey(KeyCapabilitiesSchema),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of scopes granted to the key.\n\nOnly applies to OAuth clients, API access tokens, and federated identities.\n',
      jsonSchemaExamples: [['all:read']],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of tags associated to the trust credential. \nAuth keys created with this client must have these exact tags, or tags owned by the client\'s tags. \nMandatory if the scopes include "devices:core" or "auth_keys". \n\nOnly applies to OAuth clients and federated identities.\n',
      jsonSchemaExamples: [['tag:example']],
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['dev access'] })),
  invalid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Response for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the user who created this key, empty for keys created by trust credentials.\n',
      jsonSchemaExamples: ['uscwcTtzzo11DEVEL'],
    }),
  ),
  audience: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
      jsonSchemaExamples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pattern used when matching against the `sub` claim from an OIDC identity token.\nThis pattern can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      jsonSchemaExamples: ['my-example-subject-*'],
    }),
  ),
  customClaimRules: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      jsonSchemaExamples: [
        { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
      ],
    }),
  ),
}).annotate({ description: 'An API access token or Auth Key.\n' })

export type Key = Schema.Schema.Type<typeof KeySchema>

export const PostureIntegrationSchema = Schema.Struct({
  provider: Schema.optionalKey(
    Schema.Literals(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone']).annotate({
      description:
        'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
      jsonSchemaExamples: ['falcon'],
    }),
  ),
  cloudId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
      jsonSchemaExamples: ['us-1'],
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
      jsonSchemaExamples: ['us-1'],
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
      jsonSchemaExamples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'],
    }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
      jsonSchemaExamples: ['as32598d#@%asdf'],
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the integration (generated by the system).',
      jsonSchemaExamples: ['pcBEPQVMpki7DEVEL'],
      readOnly: true,
    }),
  ),
  configUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-06-18T13:43:43.239839Z'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      lastSync: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
          jsonSchemaExamples: ['2024-06-18T08:44:33.872282-05:00'],
        }),
      ),
      error: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
          jsonSchemaExamples: [
            "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
          ],
        }),
      ),
      providerHostCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of devices known to the provider.',
          jsonSchemaExamples: [98],
        }),
      ),
      matchedCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of Tailscale nodes that were matched with provider.',
          jsonSchemaExamples: [11],
        }),
      ),
      possibleMatchedCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of Tailscale nodes with identifiers for matching.',
          jsonSchemaExamples: [16],
        }),
      ),
    }).annotate({ description: 'Most recent status for this integration.', readOnly: true }),
  ),
}).annotate({
  description: 'A configured PostureIntegration.',
  jsonSchemaExamples: [
    {
      id: 'p56wQiqrn7mfDEVEL',
      provider: 'intune',
      cloudId: 'global',
      clientId: '93013672-b00c-4344-80ca-7ecf74f9dce1',
      tenantId: 'd1ae389b-5207-43a2-afca-2de6b03ac7e3',
      configUpdated: '2024-06-18T13:44:28.250168Z',
      status: {
        error:
          "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
        lastSync: '2024-06-18T08:44:33.872282-05:00',
        matchedCount: 0,
        possibleMatchedCount: 0,
        providerHostCount: 0,
      },
    },
  ],
})

export type PostureIntegration = Schema.Schema.Type<typeof PostureIntegrationSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the user.\nSupply this value wherever {userId} is indicated in an endpoint.\n',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user.\n',
      jsonSchemaExamples: ['Some User'],
    }),
  ),
  loginName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The emailish login name of the user.\n',
      jsonSchemaExamples: ['someuser@example.com'],
    }),
  ),
  profilePicUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The profile pic URL for the user.\n',
      jsonSchemaExamples: [''],
    }),
  ),
  tailnetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tailnet that owns the user.\n',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the user joined their tailnet.\n',
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['member', 'shared']).annotate({
      description:
        'The type of relation this user has to the tailnet associated with the request.\n',
      jsonSchemaExamples: ['member'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'owner',
      'member',
      'admin',
      'it-admin',
      'network-admin',
      'billing-admin',
      'auditor',
    ]).annotate({
      description:
        'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\n',
      jsonSchemaExamples: ['member'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'active',
      'idle',
      'suspended',
      'needs-approval',
      'over-billing-limit',
    ]).annotate({ description: 'The status of the user.\n', jsonSchemaExamples: ['active'] }),
  ),
  deviceCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of devices the user owns.\n',
      jsonSchemaExamples: [4],
    }),
  ),
  lastSeen: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The later of either:\n- The last time any of the user's nodes were connected to the network.\n- The last time the user authenticated to any tailscale service, including the admin panel.\n",
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
  currentlyConnected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` when the user has a node currently connected to the control server.\n',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Representation of a user within a tailnet.\n' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ContactSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The contact's email address.",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  fallbackEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: "The email address used when contact's email address has not been verified.",
      jsonSchemaExamples: ['otheruser@example.com'],
    }),
  ),
  needsVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the contact's email address still needs to be verified.",
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description: 'A tailnet contact.',
  jsonSchemaExamples: [
    { email: 'user@example.com', fallbackEmail: 'otheruser@example.com"', needsVerification: true },
  ],
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const WebhookSchema = Schema.Struct({
  endpointId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the webhook endpoint.\n',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  endpointUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
      jsonSchemaExamples: ['https://example.com/endpoint'],
    }),
  ),
  providerType: Schema.optionalKey(
    Schema.Literals(['slack', 'mattermost', 'googlechat', 'discord']).annotate({
      description:
        'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
      jsonSchemaExamples: ['slack'],
    }),
  ),
  creatorLoginName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The login name for the creator of the webhook endpoint.\nIn some cases, such as webhooks created with an OAuth client, this can be blank.\n',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the webhook endpoint was created.\n',
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
  lastModified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the webhook endpoint was last modified.\n',
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'nodeCreated',
        'nodeNeedsApproval',
        'nodeApproved',
        'nodeKeyExpiringInOneDay',
        'nodeKeyExpired',
        'nodeDeleted',
        'nodeSigned',
        'nodeNeedsSignature',
        'policyUpdate',
        'userCreated',
        'userNeedsApproval',
        'userSuspended',
        'userRestored',
        'userDeleted',
        'userApproved',
        'userRoleUpdated',
        'subnetIPForwardingNotEnabled',
        'exitNodeIPForwardingNotEnabled',
      ]),
    ).annotate({
      description:
        'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
      jsonSchemaExamples: [['nodeCreated', 'userDeleted']],
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The webhook secret associated with the endpoint.\nOnly populated on creation or when the secret is rotated.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n',
      jsonSchemaExamples: ['xxxxx'],
    }),
  ),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ProviderTypeSchema = Schema.Literals([
  'slack',
  'mattermost',
  'googlechat',
  'discord',
]).annotate({
  description:
    'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
  jsonSchemaExamples: ['slack'],
})

export type ProviderType = Schema.Schema.Type<typeof ProviderTypeSchema>

export const SubscriptionsSchema = Schema.Array(
  Schema.Literals([
    'nodeCreated',
    'nodeNeedsApproval',
    'nodeApproved',
    'nodeKeyExpiringInOneDay',
    'nodeKeyExpired',
    'nodeDeleted',
    'nodeSigned',
    'nodeNeedsSignature',
    'policyUpdate',
    'userCreated',
    'userNeedsApproval',
    'userSuspended',
    'userRestored',
    'userDeleted',
    'userApproved',
    'userRoleUpdated',
    'subnetIPForwardingNotEnabled',
    'exitNodeIPForwardingNotEnabled',
  ]),
).annotate({
  description:
    'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
  jsonSchemaExamples: [['nodeCreated', 'userDeleted']],
})

export type Subscriptions = Schema.Schema.Type<typeof SubscriptionsSchema>

export const TailnetSettingsSchema = Schema.Struct({
  aclsExternallyManagedOn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  aclsExternalLink: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'Link to the external tailnet policy definition or management solution for this tailnet.\n',
      jsonSchemaExamples: ['https://github.com/example/tailnet-policy'],
    }),
  ),
  adminConsoleSessionTimeoutMinutes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(43200),
    ).annotate({
      description:
        'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
      jsonSchemaExamples: [180],
    }),
  ),
  devicesApprovalOn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  devicesAutoUpdatesOn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  devicesKeyDurationDays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(180),
    ).annotate({
      description:
        'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
      jsonSchemaExamples: [180],
    }),
  ),
  usersApprovalOn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
      jsonSchemaExamples: [true],
    }),
  ),
  usersRoleAllowedToJoinExternalTailnets: Schema.optionalKey(
    Schema.Literals(['none', 'admin', 'member']).annotate({
      description:
        'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
      jsonSchemaExamples: ['admin'],
    }),
  ),
  networkFlowLoggingOn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  regionalRoutingOn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  routeSelection: Schema.optionalKey(
    Schema.Literals([
      'active-passive-failover',
      'regional-routing',
      'regional-routing-failover',
      'magicroute',
    ]).annotate({
      description:
        'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
      jsonSchemaExamples: ['active-passive-failover'],
    }),
  ),
  postureIdentityCollectionOn: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  httpsEnabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'Settings for a tailnet.\n' })

export type TailnetSettings = Schema.Schema.Type<typeof TailnetSettingsSchema>

export const VIPServiceInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique name of the Service.',
      jsonSchemaExamples: ['svc:example'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'An optional human-readable label for the Service, shown in the Tailscale admin console\nand to clients with access to the Service.\nMust be 64 characters or fewer.\n',
      jsonSchemaExamples: ['Example Service'],
    }),
  ),
  addrs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IP addresses assigned to the Service: the IPv4 followed by the IPv6.\n',
      jsonSchemaExamples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']],
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional comment for the Service.',
      jsonSchemaExamples: ['Example Service'],
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of protocol:port pairs to be exposed by the Service.\n\nThe only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.\n',
      jsonSchemaExamples: [['tcp:80', 'tcp:443']],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of optional tags associated with the Service.',
      jsonSchemaExamples: [['tag:example']],
    }),
  ),
}).annotate({
  description:
    'An information summary for a Service.\n\nEach Service has a unique name within the tailnet, one IPv4 and one IPv6 address, optional comment, list of ports, \nand optional tags.\n',
})

export type VIPServiceInfo = Schema.Schema.Type<typeof VIPServiceInfoSchema>

export const VIPServiceInfoPutSchema = (() => {
  const M0 = Schema.Struct({
    addrs: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The IP addresses assigned to the Service.\n\n- For new Services: either unset or a single IPv4 to assign the Service.\n- For existing Services: an IPv4 and an IPv6. The IPv4 can be updated, but not the IPv6.\n',
        jsonSchemaExamples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']],
      }),
    ),
  })
  const M1 = VIPServiceInfoSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type VIPServiceInfoPut = Schema.Schema.Type<typeof VIPServiceInfoPutSchema>

export const ServiceHostInfoSchema = Schema.Struct({
  stableNodeID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The preferred identifier for a device.\n',
      jsonSchemaExamples: ['n292kg92CNTRL'],
    }),
  ),
  approvalLevel: Schema.optionalKey(
    Schema.Literals(['not-approved', 'approved:auto', 'approved:manual']).annotate({
      description: 'The approval level of the device hosting the Service.\n',
    }),
  ),
  configured: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The configuration status of the device hosting the Service.',
      jsonSchemaExamples: ['ready'],
    }),
  ),
}).annotate({ description: 'An information summary for a device hosting a Service.\n' })

export type ServiceHostInfo = Schema.Schema.Type<typeof ServiceHostInfoSchema>

export const VIPServiceApprovalSchema = Schema.Struct({
  approved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the Service is approved on the device.\n',
    }),
  ),
  autoApproved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the Service was auto-approved by an auto-approver.\n',
    }),
  ),
}).annotate({ description: 'The approval status of a Service on a specific device.\n' })

export type VIPServiceApproval = Schema.Schema.Type<typeof VIPServiceApprovalSchema>

export const OAuthAppSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the OAuth app.\n',
      jsonSchemaExamples: ['a123456CNTRL'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._-]+$/),
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
      jsonSchemaExamples: ['my-oauth-app'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
      jsonSchemaExamples: ['An OAuth app used to provision devices.'],
    }),
  ),
  redirectURIs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
      jsonSchemaExamples: [['https://example.com/oauth/callback']],
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
      jsonSchemaExamples: [['auth_keys:create']],
    }),
  ),
  allowedNodeAttributes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
      jsonSchemaExamples: [['custom:myattribute']],
    }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client secret for the OAuth app.\nOnly populated when the app is created and cannot be retrieved afterwards.\n',
      jsonSchemaExamples: ['xxxxx'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the OAuth app was created.\n',
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the OAuth app was last updated.\n',
      jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
    }),
  ),
})

export type OAuthApp = Schema.Schema.Type<typeof OAuthAppSchema>

export const NameSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._-]+$/),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 50, {
    expected: 'a string of at most 50 characters',
  }),
).annotate({
  description:
    'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
  jsonSchemaExamples: ['my-oauth-app'],
})

export type Name = Schema.Schema.Type<typeof NameSchema>

export const DescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 300, {
    expected: 'a string of at most 300 characters',
  }),
).annotate({
  description: 'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
  jsonSchemaExamples: ['An OAuth app used to provision devices.'],
})

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const RedirectURIsSchema = Schema.Array(Schema.String).annotate({
  description:
    'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
  jsonSchemaExamples: [['https://example.com/oauth/callback']],
})

export type RedirectURIs = Schema.Schema.Type<typeof RedirectURIsSchema>

export const ScopesSchema = Schema.Array(Schema.String).annotate({
  description:
    'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
  jsonSchemaExamples: [['auth_keys:create']],
})

export type Scopes = Schema.Schema.Type<typeof ScopesSchema>

export const AllowedNodeAttributesSchema = Schema.Array(Schema.String).annotate({
  description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
  jsonSchemaExamples: [['custom:myattribute']],
})

export type AllowedNodeAttributes = Schema.Schema.Type<typeof AllowedNodeAttributesSchema>

export const OrganizationTailnetSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A stable, globally unique identifier for the tailnet.',
      jsonSchemaExamples: ['T123456CNTRL'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tailnet's display name.",
      jsonSchemaExamples: ['Production staging'],
    }),
  ),
  orgId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A stable, globally unique identifier for the organization.',
      jsonSchemaExamples: ['o123456CNTRL'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'RFC3339 timestamp of when the tailnet was created.',
      jsonSchemaExamples: ['2025-01-01T12:00:00Z'],
    }),
  ),
})

export type OrganizationTailnet = Schema.Schema.Type<typeof OrganizationTailnetSchema>

export const ListOrganizationTailnetsResponseSchema = Schema.Struct({
  tailnets: Schema.optionalKey(
    Schema.Array(OrganizationTailnetSchema).annotate({
      description: 'Tailnets in the organization.',
    }),
  ),
  cursor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Opaque pagination cursor for the next page.',
      jsonSchemaExamples: ['eyJhZnRlciI6IlQxMjM0NTZDTlRSTCJ9'],
    }),
  ),
  totalCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of tailnets in the organization.',
      jsonSchemaExamples: [50],
    }),
  ),
})

export type ListOrganizationTailnetsResponse = Schema.Schema.Type<
  typeof ListOrganizationTailnetsResponseSchema
>

export const CreateOrganizationTailnetRequestSchema = Schema.Struct({
  displayName: Schema.String.annotate({
    description:
      'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
    jsonSchemaExamples: ['Production staging'],
  }),
})

export type CreateOrganizationTailnetRequest = Schema.Schema.Type<
  typeof CreateOrganizationTailnetRequestSchema
>

export const TailnetOAuthClientSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A stable, globally unique identifier for the OAuth client.',
      jsonSchemaExamples: ['k123456CNTRL'],
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The OAuth client secret.',
      jsonSchemaExamples: ['tskey-client-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'],
    }),
  ),
}).annotate({
  description:
    'OAuth client credentials with the `all` scope for the newly created tailnet. The secret is returned only once.\n',
})

export type TailnetOAuthClient = Schema.Schema.Type<typeof TailnetOAuthClientSchema>

export const CreateOrganizationTailnetResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A stable, globally unique identifier for the tailnet.',
      jsonSchemaExamples: ['T123456CNTRL'],
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tailnet name provided in the request.',
      jsonSchemaExamples: ['Production staging'],
    }),
  ),
  orgId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A stable, globally unique identifier for the organization.',
      jsonSchemaExamples: ['o123456CNTRL'],
    }),
  ),
  dnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The DNS suffix used to construct fully qualified domain names for devices in this tailnet.',
      jsonSchemaExamples: ['tail1234.ts.net'],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'RFC3339 timestamp of when the tailnet was created.',
      jsonSchemaExamples: ['2025-01-01T12:00:00Z'],
    }),
  ),
  oauthClient: Schema.optionalKey(TailnetOAuthClientSchema),
  alreadyExists: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the requested tailnet already exists.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type CreateOrganizationTailnetResponse = Schema.Schema.Type<
  typeof CreateOrganizationTailnetResponseSchema
>

export const TailnetParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['example.com'] })
export const FieldsParamsSchema = Schema.Literals(['all', 'default']).annotate({
  jsonSchemaExamples: ['all'],
})
export const DeviceIdParamsSchema = Schema.String
export const AttributeKeyParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
export const UserInviteIdParamsSchema = Schema.String
export const DeviceInviteIdParamsSchema = Schema.String
export const StartParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['2023-12-19T16:39:57-08:00'],
})
export const EndParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['2023-12-22T02:15:23-08:00'],
})
export const ActorParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['uc4p8fRHvJ11DEVEL', '~bob']] })
export const TargetParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
).annotate({ jsonSchemaExamples: [['mytarget1', 'sometarget2']] })
export const EventParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.Literals([
        'ADMIN_CONSOLE.LOGIN',
        'ADMIN_CONSOLE.LOGOUT',
        'API_KEY.CREATE',
        'API_KEY.EXPIRED',
        'API_KEY.REVOKE',
        'BILLING.CANCEL.SUBSCRIPTION',
        'BILLING.CREATE.SUBSCRIPTION',
        'BILLING.UPDATE.ADDRESS',
        'BILLING.UPDATE.BILLING_OWNER',
        'BILLING.UPDATE.EMAIL',
        'BILLING.UPDATE.PAYMENT_INFO',
        'BILLING.UPDATE.STRIPE_CUSTOMER_ID',
        'BILLING.UPDATE.SUBSCRIPTION',
        'FAILED_REQUEST.UPDATE',
        'GROUP.PUSH_GROUP.ATTRIBUTES',
        'GROUP.UPDATE.USER_ROLE',
        'INVITE.ACCEPT.FEATURE',
        'INVITE.ACCEPT.NODE_SHARE',
        'INVITE.ACCEPT.TAILNET_INVITE',
        'INVITE.CREATE.FEATURE',
        'INVITE.CREATE.NODE_SHARE',
        'INVITE.CREATE.TAILNET_INVITE',
        'INVITE.DELETE.NODE_SHARE',
        'INVITE.DELETE.TAILNET_INVITE',
        'INVITE.RESEND.NODE_SHARE',
        'INVITE.RESEND.TAILNET_INVITE',
        'NODE.APPROVE',
        'NODE.CREATE',
        'NODE.CREATE.ATTRIBUTES',
        'NODE.DELETE',
        'NODE.DELETE.ATTRIBUTES',
        'NODE.DISABLE.KEY_EXPIRY',
        'NODE.DISCONNECT_NODE.CLIENT_LOG',
        'NODE.ENABLE.KEY_EXPIRY',
        'NODE.EXPIRED.KEY_EXPIRY_TIME',
        'NODE.LOGIN',
        'NODE.LOGOUT',
        'NODE.REVOKE',
        'NODE.UPDATE.ACL_TAGS',
        'NODE.UPDATE.ALLOWED_IPS',
        'NODE.UPDATE.ATTRIBUTES',
        'NODE.UPDATE.AUTO_APPROVED_ROUTES',
        'NODE.UPDATE.EXIT_NODE',
        'NODE.UPDATE.KEY_EXPIRY_TIME',
        'NODE.UPDATE.MACHINE_NAME',
        'NODE.UPDATE.POSTURE_IDENTITY',
        'NODE.UPDATE.TKA',
        'SHARE.CREATE',
        'SHARE.DELETE',
        'SHARE.UPDATE',
        'TAILNET.ACCEPT.FEATURE',
        'TAILNET.CREATE',
        'TAILNET.CREATE.LOGSTREAM_ENDPOINT',
        'TAILNET.CREATE.POSTURE_INTEGRATION',
        'TAILNET.CREATE.TKA',
        'TAILNET.DELETE.LOGSTREAM_ENDPOINT',
        'TAILNET.DELETE.POSTURE_INTEGRATION',
        'TAILNET.DELETE.TKA',
        'TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY',
        'TAILNET.DISABLE.COLLECT_SERVICES',
        'TAILNET.DISABLE.FILE_SHARING',
        'TAILNET.DISABLE.GEOSTEERING',
        'TAILNET.DISABLE.HTTPS',
        'TAILNET.DISABLE.LOG_EXIT_FLOWS',
        'TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED',
        'TAILNET.DISABLE.MAGIC_DNS',
        'TAILNET.DISABLE.MULLVAD_VPN',
        'TAILNET.DISABLE.NETWORK_FLOW_LOGGING',
        'TAILNET.DISABLE.SCIM',
        'TAILNET.DISABLE.TKA',
        'TAILNET.DISABLE.USER_APPROVAL_REQUIRED',
        'TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY',
        'TAILNET.ENABLE.COLLECT_SERVICES',
        'TAILNET.ENABLE.FILE_SHARING',
        'TAILNET.ENABLE.GEOSTEERING',
        'TAILNET.ENABLE.HTTPS',
        'TAILNET.ENABLE.LOG_EXIT_FLOWS',
        'TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED',
        'TAILNET.ENABLE.MAGIC_DNS',
        'TAILNET.ENABLE.MULLVAD_VPN',
        'TAILNET.ENABLE.NETWORK_FLOW_LOGGING',
        'TAILNET.ENABLE.SCIM',
        'TAILNET.ENABLE.TKA',
        'TAILNET.ENABLE.USER_APPROVAL_REQUIRED',
        'TAILNET.JOIN',
        'TAILNET.JOIN_WAITLIST.FEATURE',
        'TAILNET.LEAVE',
        'TAILNET.UPDATE.ACCOUNT_EMAIL',
        'TAILNET.UPDATE.ACL',
        'TAILNET.UPDATE.DNS_CONFIG',
        'TAILNET.UPDATE.LOGSTREAM_ENDPOINT',
        'TAILNET.UPDATE.MAX_KEY_DURATION',
        'TAILNET.UPDATE.POSTURE_INTEGRATION',
        'TAILNET.UPDATE.ROUTE_SELECTION',
        'TAILNET.UPDATE.SECURITY_EMAIL',
        'TAILNET.UPDATE.SUPPORT_EMAIL',
        'TAILNET.UPDATE.TCD',
        'TAILNET.UPDATE.TKA',
        'TAILNET.VERIFY.ACCOUNT_EMAIL',
        'TAILNET.VERIFY.SECURITY_EMAIL',
        'TAILNET.VERIFY.SUPPORT_EMAIL',
        'USER.APPROVE',
        'USER.CREATE',
        'USER.DELETE',
        'USER.INVITE',
        'USER.PUSH_USER.ATTRIBUTES',
        'USER.RESEND.TAILNET_INVITE',
        'USER.RESTORE',
        'USER.RESTORE_GLOBAL',
        'USER.SUSPEND',
        'USER.SUSPEND_GLOBAL',
        'USER.UPDATE.USER_ROLE',
        'WEBHOOK_ENDPOINT.CREATE',
        'WEBHOOK_ENDPOINT.DELETE',
        'WEBHOOK_ENDPOINT.UPDATE.SECRET',
        'WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS',
        'WEB_INTERFACE.LOGIN',
        'WEB_INTERFACE.LOGOUT',
        'PAM_CONNECTOR.CREATE',
        'PAM_CONNECTOR.CREATE.ACCESS_TOKEN',
        'PAM_CONNECTOR.DELETE',
        'PAM_CONNECTOR.DISABLE.ACCESS_TOKEN',
        'PAM_CONNECTOR.UPDATE',
        'PAM_SERVICE.CREATE',
        'PAM_SERVICE.DELETE',
        'PAM_SERVICE.UPDATE',
        'PAM_SERVICE_ACCOUNT.CREATE',
        'PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN',
        'PAM_SERVICE_ACCOUNT.DELETE',
        'PAM_SERVICE_ACCOUNT.UPDATE',
        'PAM_SETTINGS.CREATE.CUSTOM_DOMAIN',
        'PAM_SETTINGS.CREATE.NOTIFICATION',
        'PAM_SETTINGS.CREATE.RECORDING_STORAGE',
        'PAM_SETTINGS.DELETE.CUSTOM_DOMAIN',
        'PAM_SETTINGS.DELETE.NOTIFICATION',
        'PAM_SETTINGS.DELETE.RECORDING_STORAGE',
        'PAM_SETTINGS.UPDATE',
        'PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN',
        'PAM_SETTINGS.UPDATE.NOTIFICATION',
        'PAM_SETTINGS.UPDATE.SETUP_WIZARD',
      ]),
    ),
  ),
).annotate({ jsonSchemaExamples: [['USER.CREATE', 'NODE.CREATE']] })
export const LogTypeParamsSchema = LogTypeSchema
export const AllParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .annotate({ jsonSchemaExamples: [true] })
export const KeyIdParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] })
export const AcceptHeaderParamParamsSchema = Schema.String
export const IdParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] })
export const UserIdParamsSchema = Schema.String
export const ContactTypeParamsSchema = Schema.Literals(['account', 'support', 'security']).annotate(
  { jsonSchemaExamples: ['account'] },
)
export const EndpointIdParamsSchema = Schema.String
export const ServiceNameParamsSchema = Schema.String
export const AppIdParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] })
export const OrganizationParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['-'] })

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _400Response = {
  description: 'Bad request.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _402Response = {
  description:
    "Payment required. The tailnet's plan or billing state does not allow the\noperation, and resolving it requires a billing change rather than a\ndifferent request. The `message` field says which change.\n",
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _403Response = {
  description: 'Forbidden.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _404Response = {
  description: 'Not found.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _409Response = {
  description: 'Conflict.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _429Response = {
  description: 'Too Many Requests.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _500Response = {
  description: 'Internal server error.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _501Response = {
  description: 'Not implemented.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _502Response = {
  description: 'Bad gateway.',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const _504Response = {
  description: 'Gateway timeout.',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const ExampleJSONPolicyFileExample = {
  summary: 'JSON policy file',
  value: {
    acls: [{ action: 'accept', ports: ['*:*'], users: ['*'] }],
    groups: { 'group:example': ['user1@example.com', 'user2@example.com'] },
    hosts: { 'example-host-1': '100.100.100.100' },
  },
}
export const ExampleHuJSONPolicyFileExample = {
  summary: 'HuJSON policy file',
  value:
    '// Example/default ACLs for unrestricted connections.\n{\n  // Declare static groups of users beyond those in the identity service.\n  "groups": {\n    "group:example": ["user1@example.com", "user2@example.com"],\n  },\n\n  // Declare convenient hostname aliases to use in place of IP addresses.\n  "hosts": {\n    "example-host-1": "100.100.100.100",\n  },\n\n  // Access control lists.\n  "acls": [\n    // Match absolutely everything.\n      // Comment this section out if you want to define specific restrictions.\n    {"action": "accept", "src": ["*"], "dst": ["*:*"]},\n  ],\n}\n',
}

export const getTailnetTailnetDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Literals(['all', 'default']).annotate({ jsonSchemaExamples: ['all'] }),
      ),
      '<field>=<value> filters': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ devices: Schema.optionalKey(Schema.Array(DeviceSchema)) }),
  ),
})

export const deleteTailnetTailnetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
})

export const patchTailnetTailnetDeviceAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodes: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.Struct({
                value: Schema.Union([Schema.String, Schema.Number, Schema.Boolean]).annotate({
                  description: 'Attribute value.\n',
                }),
                expiry: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                  }),
                ),
              }),
              Schema.Null,
            ]).annotate({
              description:
                'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
            }),
          ).annotate({
            description: 'A mapping of attribute name → attribute configuration for this device.\n',
          }),
        ).annotate({ description: 'A mapping of deviceId → posture attributes.\n' }),
      ),
      comment: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          nodes: {
            nPM2KNuedB21DEVEL: { 'custom:myattr': { value: 'my_value' } },
            nPpz3VEKzX11DEVEL: { 'custom:flag': { value: true, expiry: '2025-09-19T15:00:00Z' } },
          },
          comment: 'bulk posture attribute update',
        },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Null),
})

export const getTailnetTailnetUserInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(UserInviteSchema).annotate({
      jsonSchemaExamples: [
        [
          {
            id: '29214',
            role: 'admin',
            tailnetId: 12345,
            inviterId: 34567,
            email: 'user@example.com',
            lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
            inviteUrl: 'https://login.tailscale.com/uinv/<code>',
          },
          {
            id: '29215',
            role: 'admin',
            tailnetId: 12345,
            inviterId: 34567,
            email: 'someoneelse@example.com',
            lastEmailSentAt: '2024-05-09T17:23:30.91778771Z',
            inviteUrl: 'https://login.tailscale.com/uinv/<code>',
          },
        ],
      ],
    }),
  ),
})

export const postTailnetTailnetUserInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        role: Schema.Literals([
          'member',
          'admin',
          'it-admin',
          'network-admin',
          'billing-admin',
          'auditor',
        ])
          .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
          .annotate({
            description: 'Optionally specifies a user role to assign the invited user.\n',
            jsonSchemaExamples: ['admin'],
          }),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
            jsonSchemaExamples: ['user@example.com'],
          }),
        ),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(UserInviteSchema).annotate({
      jsonSchemaExamples: [
        [
          {
            id: '29214',
            role: 'admin',
            tailnetId: 12345,
            inviterId: 34567,
            email: 'user@example.com',
            lastEmailSentAt: '2024-05-09T16:23:26.91778771Z',
            inviteUrl: 'https://login.tailscale.com/uinv/<code>',
          },
        ],
      ],
    }),
  ),
})

export const getTailnetTailnetLoggingConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-19T16:39:57-08:00'] }),
      end: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-22T02:15:23-08:00'] }),
      actor: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['uc4p8fRHvJ11DEVEL', '~bob']] }),
      ),
      target: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({ jsonSchemaExamples: [['mytarget1', 'sometarget2']] }),
      ),
      event: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'ADMIN_CONSOLE.LOGIN',
                'ADMIN_CONSOLE.LOGOUT',
                'API_KEY.CREATE',
                'API_KEY.EXPIRED',
                'API_KEY.REVOKE',
                'BILLING.CANCEL.SUBSCRIPTION',
                'BILLING.CREATE.SUBSCRIPTION',
                'BILLING.UPDATE.ADDRESS',
                'BILLING.UPDATE.BILLING_OWNER',
                'BILLING.UPDATE.EMAIL',
                'BILLING.UPDATE.PAYMENT_INFO',
                'BILLING.UPDATE.STRIPE_CUSTOMER_ID',
                'BILLING.UPDATE.SUBSCRIPTION',
                'FAILED_REQUEST.UPDATE',
                'GROUP.PUSH_GROUP.ATTRIBUTES',
                'GROUP.UPDATE.USER_ROLE',
                'INVITE.ACCEPT.FEATURE',
                'INVITE.ACCEPT.NODE_SHARE',
                'INVITE.ACCEPT.TAILNET_INVITE',
                'INVITE.CREATE.FEATURE',
                'INVITE.CREATE.NODE_SHARE',
                'INVITE.CREATE.TAILNET_INVITE',
                'INVITE.DELETE.NODE_SHARE',
                'INVITE.DELETE.TAILNET_INVITE',
                'INVITE.RESEND.NODE_SHARE',
                'INVITE.RESEND.TAILNET_INVITE',
                'NODE.APPROVE',
                'NODE.CREATE',
                'NODE.CREATE.ATTRIBUTES',
                'NODE.DELETE',
                'NODE.DELETE.ATTRIBUTES',
                'NODE.DISABLE.KEY_EXPIRY',
                'NODE.DISCONNECT_NODE.CLIENT_LOG',
                'NODE.ENABLE.KEY_EXPIRY',
                'NODE.EXPIRED.KEY_EXPIRY_TIME',
                'NODE.LOGIN',
                'NODE.LOGOUT',
                'NODE.REVOKE',
                'NODE.UPDATE.ACL_TAGS',
                'NODE.UPDATE.ALLOWED_IPS',
                'NODE.UPDATE.ATTRIBUTES',
                'NODE.UPDATE.AUTO_APPROVED_ROUTES',
                'NODE.UPDATE.EXIT_NODE',
                'NODE.UPDATE.KEY_EXPIRY_TIME',
                'NODE.UPDATE.MACHINE_NAME',
                'NODE.UPDATE.POSTURE_IDENTITY',
                'NODE.UPDATE.TKA',
                'SHARE.CREATE',
                'SHARE.DELETE',
                'SHARE.UPDATE',
                'TAILNET.ACCEPT.FEATURE',
                'TAILNET.CREATE',
                'TAILNET.CREATE.LOGSTREAM_ENDPOINT',
                'TAILNET.CREATE.POSTURE_INTEGRATION',
                'TAILNET.CREATE.TKA',
                'TAILNET.DELETE.LOGSTREAM_ENDPOINT',
                'TAILNET.DELETE.POSTURE_INTEGRATION',
                'TAILNET.DELETE.TKA',
                'TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY',
                'TAILNET.DISABLE.COLLECT_SERVICES',
                'TAILNET.DISABLE.FILE_SHARING',
                'TAILNET.DISABLE.GEOSTEERING',
                'TAILNET.DISABLE.HTTPS',
                'TAILNET.DISABLE.LOG_EXIT_FLOWS',
                'TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED',
                'TAILNET.DISABLE.MAGIC_DNS',
                'TAILNET.DISABLE.MULLVAD_VPN',
                'TAILNET.DISABLE.NETWORK_FLOW_LOGGING',
                'TAILNET.DISABLE.SCIM',
                'TAILNET.DISABLE.TKA',
                'TAILNET.DISABLE.USER_APPROVAL_REQUIRED',
                'TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY',
                'TAILNET.ENABLE.COLLECT_SERVICES',
                'TAILNET.ENABLE.FILE_SHARING',
                'TAILNET.ENABLE.GEOSTEERING',
                'TAILNET.ENABLE.HTTPS',
                'TAILNET.ENABLE.LOG_EXIT_FLOWS',
                'TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED',
                'TAILNET.ENABLE.MAGIC_DNS',
                'TAILNET.ENABLE.MULLVAD_VPN',
                'TAILNET.ENABLE.NETWORK_FLOW_LOGGING',
                'TAILNET.ENABLE.SCIM',
                'TAILNET.ENABLE.TKA',
                'TAILNET.ENABLE.USER_APPROVAL_REQUIRED',
                'TAILNET.JOIN',
                'TAILNET.JOIN_WAITLIST.FEATURE',
                'TAILNET.LEAVE',
                'TAILNET.UPDATE.ACCOUNT_EMAIL',
                'TAILNET.UPDATE.ACL',
                'TAILNET.UPDATE.DNS_CONFIG',
                'TAILNET.UPDATE.LOGSTREAM_ENDPOINT',
                'TAILNET.UPDATE.MAX_KEY_DURATION',
                'TAILNET.UPDATE.POSTURE_INTEGRATION',
                'TAILNET.UPDATE.ROUTE_SELECTION',
                'TAILNET.UPDATE.SECURITY_EMAIL',
                'TAILNET.UPDATE.SUPPORT_EMAIL',
                'TAILNET.UPDATE.TCD',
                'TAILNET.UPDATE.TKA',
                'TAILNET.VERIFY.ACCOUNT_EMAIL',
                'TAILNET.VERIFY.SECURITY_EMAIL',
                'TAILNET.VERIFY.SUPPORT_EMAIL',
                'USER.APPROVE',
                'USER.CREATE',
                'USER.DELETE',
                'USER.INVITE',
                'USER.PUSH_USER.ATTRIBUTES',
                'USER.RESEND.TAILNET_INVITE',
                'USER.RESTORE',
                'USER.RESTORE_GLOBAL',
                'USER.SUSPEND',
                'USER.SUSPEND_GLOBAL',
                'USER.UPDATE.USER_ROLE',
                'WEBHOOK_ENDPOINT.CREATE',
                'WEBHOOK_ENDPOINT.DELETE',
                'WEBHOOK_ENDPOINT.UPDATE.SECRET',
                'WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS',
                'WEB_INTERFACE.LOGIN',
                'WEB_INTERFACE.LOGOUT',
                'PAM_CONNECTOR.CREATE',
                'PAM_CONNECTOR.CREATE.ACCESS_TOKEN',
                'PAM_CONNECTOR.DELETE',
                'PAM_CONNECTOR.DISABLE.ACCESS_TOKEN',
                'PAM_CONNECTOR.UPDATE',
                'PAM_SERVICE.CREATE',
                'PAM_SERVICE.DELETE',
                'PAM_SERVICE.UPDATE',
                'PAM_SERVICE_ACCOUNT.CREATE',
                'PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN',
                'PAM_SERVICE_ACCOUNT.DELETE',
                'PAM_SERVICE_ACCOUNT.UPDATE',
                'PAM_SETTINGS.CREATE.CUSTOM_DOMAIN',
                'PAM_SETTINGS.CREATE.NOTIFICATION',
                'PAM_SETTINGS.CREATE.RECORDING_STORAGE',
                'PAM_SETTINGS.DELETE.CUSTOM_DOMAIN',
                'PAM_SETTINGS.DELETE.NOTIFICATION',
                'PAM_SETTINGS.DELETE.RECORDING_STORAGE',
                'PAM_SETTINGS.UPDATE',
                'PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN',
                'PAM_SETTINGS.UPDATE.NOTIFICATION',
                'PAM_SETTINGS.UPDATE.SETUP_WIZARD',
              ]),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [['USER.CREATE', 'NODE.CREATE']] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Version of audit logs response.',
          jsonSchemaExamples: ['1.1'],
        }),
      ),
      tailnet: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The tailnet on which the logged configuration changes were made.',
          jsonSchemaExamples: ['example.com'],
        }),
      ),
      logs: Schema.optionalKey(
        Schema.Array(ConfigurationAuditLogSchema).annotate({
          description: 'Matching log entries, ordered chronologically.',
        }),
      ),
    }).annotate({
      description: "A structured response for all of a Tailnet's audit logs over a period of time.",
    }),
  ),
})

export const getTailnetTailnetLoggingNetworkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-19T16:39:57-08:00'] }),
      end: Schema.String.annotate({ jsonSchemaExamples: ['2023-12-22T02:15:23-08:00'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      logs: Schema.optionalKey(
        Schema.Array(NetworkFlowLogSchema).annotate({
          description: 'Matching log entries, ordered chronologically.',
        }),
      ),
    }).annotate({
      description:
        "A structured response for all of a Tailnet's network flow logs over a period of time.",
    }),
  ),
})

export const getTailnetTailnetLoggingLogTypeStreamStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      logType: LogTypeSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(LogstreamEndpointPublishingStatusSchema),
})

export const getTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      logType: LogTypeSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(LogstreamEndpointConfigurationSchema),
})

export const putTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      logType: LogTypeSchema,
    }),
  ),
  json: Schema.toStandardSchemaV1(LogstreamEndpointConfigurationSchema),
})

export const deleteTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      logType: LogTypeSchema,
    }),
  ),
})

export const postTailnetTailnetAwsExternalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reusable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AwsExternalIdSchema),
})

export const postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      roleArn: Schema.optionalKey(
        Schema.String.annotate({
          description: 'ARN of the AWS IAM role to validate with this external ID.',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ roleArn: 'arn:aws:iam::000000000000:role/tailscale-log-writer' }],
    }),
  ),
})

export const getTailnetTailnetDnsNameserversHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dns: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'DNS nameservers.\n',
          jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
        }),
      ),
    }),
  ),
})

export const postTailnetTailnetDnsNameserversHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      dns: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'DNS nameservers.\n',
          jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dns: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'DNS nameservers.\n',
          jsonSchemaExamples: [['8.8.8.8', '1.2.3.4']],
        }),
      ),
      magicDNS: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether MagicDNS is active for this tailnet.\n',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
})

export const getTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(DnsPreferencesSchema),
})

export const postTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(DnsPreferencesSchema),
  response: Schema.toStandardSchemaV1(DnsPreferencesSchema),
})

export const getTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(DnsSearchPathsSchema),
})

export const postTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(DnsSearchPathsSchema),
  response: Schema.toStandardSchemaV1(DnsSearchPathsSchema),
})

export const getTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(SplitDnsSchema),
})

export const putTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(SplitDnsSchema),
  response: Schema.toStandardSchemaV1(SplitDnsSchema),
})

export const patchTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(SplitDnsSchema),
  response: Schema.toStandardSchemaV1(SplitDnsSchema),
})

export const getTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(DnsConfigurationSchema),
})

export const postTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(DnsConfigurationSchema),
  response: Schema.toStandardSchemaV1(DnsConfigurationSchema),
})

export const getTailnetTailnetKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [true] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      keys: Schema.optionalKey(
        Schema.Array(KeySchema).annotate({
          description: 'A list of the active keys.',
          jsonSchemaExamples: [
            [
              {
                id: 'XXXX14CNTRL',
                keyType: 'client',
                created: '2021-12-09T23:22:39Z',
                scopes: ['all'],
                description: 'test key',
                userId: 'uscwcTtzzo11DEVEL',
              },
              {
                id: 'XXXXZ3CNTRL',
                keyType: 'api',
                expirySeconds: 7776000,
                created: '2021-12-09T23:22:39Z',
                expires: '2022-03-09T23:22:39Z',
                scopes: ['all'],
                description: 'production key',
                userId: 'uscwcTtzzo11DEVEL',
              },
              {
                id: 'XXXX43CNTRL',
                keyType: 'auth',
                expirySeconds: 7776000,
                created: '2021-12-09T23:22:39Z',
                expires: '2022-03-09T23:22:39Z',
                capabilities: {
                  devices: {
                    create: {
                      reusable: true,
                      ephemeral: false,
                      preauthorized: true,
                      tags: ['tag:example'],
                    },
                  },
                },
                description: 'dev access',
                userId: 'uscwcTtzzo11DEVEL',
              },
            ],
          ],
        }),
      ),
    }),
  ),
})

export const postTailnetTailnetKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyType: Schema.optionalKey(
        Schema.Literals(['auth', 'client', 'federated']).annotate({
          description: 'The type of key to create. Defaults to "auth" if omitted.\n',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
          jsonSchemaExamples: ['dev access'],
        }),
      ),
      capabilities: Schema.optionalKey(KeyCapabilitiesSchema),
      expirySeconds: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
            jsonSchemaExamples: [86400],
          }),
      ),
      scopes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
          jsonSchemaExamples: [['all:read']],
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
          jsonSchemaExamples: [['tag:example']],
        }),
      ),
      issuer: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      subject: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: ['my-example-subject-*'],
        }),
      ),
      audience: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
        }),
      ),
      customClaimRules: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: [
            { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const getTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const putTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyType: Schema.optionalKey(
        Schema.Literals(['client', 'federated']).annotate({
          description: 'The type of the key being updated.\n',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
          jsonSchemaExamples: ['dev access'],
        }),
      ),
      scopes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
          jsonSchemaExamples: [['all:read']],
        }),
      ),
      tags: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
          jsonSchemaExamples: [['tag:example']],
        }),
      ),
      issuer: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      subject: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: ['my-example-subject-*'],
        }),
      ),
      audience: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
        }),
      ),
      customClaimRules: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
          jsonSchemaExamples: [
            { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const deleteTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      keyId: Schema.String.annotate({ jsonSchemaExamples: ['k123456CNTRL'] }),
    }),
  ),
})

export const getTailnetTailnetAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      details: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postTailnetTailnetAclHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(Schema.String),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postTailnetTailnetAclPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['user', 'ipport']).annotate({ jsonSchemaExamples: ['user'] }),
      previewFor: Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.1:80'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      matches: Schema.Array(
        Schema.Struct({
          users: Schema.Array(Schema.String).annotate({
            description: 'Source entities affected by the rule.\n',
            jsonSchemaExamples: [['*']],
          }),
          ports: Schema.Array(Schema.String).annotate({
            description: 'Destinations that can be accessed.\n',
            jsonSchemaExamples: [['*.*']],
          }),
          lineNumber: Schema.Number.check(Schema.isInt()).annotate({
            description: "The rule's location in the policy file.\n",
            jsonSchemaExamples: [19],
          }),
        }),
      ),
      type: Schema.String.annotate({
        description: 'Echoes the `type` provided in the request.\n',
        jsonSchemaExamples: ['user'],
      }),
      previewFor: Schema.String.annotate({
        description: 'Echoes the `previewFor` provided in the request.\n',
        jsonSchemaExamples: ['user1@example.com'],
      }),
    }),
  ),
})

export const postTailnetTailnetAclValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Array(
        Schema.Struct({
          src: Schema.String.annotate({
            description:
              "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
            jsonSchemaExamples: ['dave@example.com'],
          }),
          srcPostureAttrs: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
            ).annotate({
              description:
                'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
              jsonSchemaExamples: [{ 'node:os': 'windows' }],
            }),
          ),
          proto: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
              jsonSchemaExamples: ['tcp'],
            }),
          ),
          accept: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
            }),
          ),
          deny: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
            }),
          ),
        }),
      ).annotate({ description: 'Array of ACL tests.\n' }),
      Schema.String.annotate({ description: 'The JSON representation of the policy file.\n' }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test(s) failed'] }),
      ),
      data: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          jsonSchemaExamples: [
            [
              {
                user: 'user1@example.com',
                errors: ['address "2.2.2.2:22": want: Drop, got: Accept'],
              },
            ],
          ],
        }),
      ),
    }),
  ),
})

export const getTailnetTailnetPostureIntegrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrations: Schema.optionalKey(
        Schema.Array(PostureIntegrationSchema).annotate({
          description: 'List of PostureIntegrations.',
        }),
      ),
    }),
  ),
})

export const postTailnetTailnetPostureIntegrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(PostureIntegrationSchema),
  response: Schema.toStandardSchemaV1(PostureIntegrationSchema),
})

export const getTailnetTailnetUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['member', 'shared', 'all'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('member')))
        .annotate({ jsonSchemaExamples: ['member'] }),
      role: Schema.Literals([
        'owner',
        'member',
        'admin',
        'it-admin',
        'network-admin',
        'billing-admin',
        'auditor',
        'all',
      ])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
        .annotate({ jsonSchemaExamples: ['all'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
  ),
})

export const getTailnetTailnetContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.optionalKey(ContactSchema),
      support: Schema.optionalKey(ContactSchema),
      security: Schema.optionalKey(ContactSchema),
    }),
  ),
})

export const patchTailnetTailnetContactsContactTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      contactType: Schema.Literals(['account', 'support', 'security']).annotate({
        jsonSchemaExamples: ['account'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.annotate({
        description: "The contact's email address.",
        jsonSchemaExamples: ['newuser@example.com'],
      }),
    }),
  ),
})

export const postTailnetTailnetContactsContactTypeResendVerificationEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      contactType: Schema.Literals(['account', 'support', 'security']).annotate({
        jsonSchemaExamples: ['account'],
      }),
    }),
  ),
})

export const getTailnetTailnetWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ webhooks: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
  ),
})

export const postTailnetTailnetWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpointUrl: Schema.String.annotate({
        description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
        jsonSchemaExamples: ['https://example.com/endpoint'],
      }),
      providerType: Schema.optionalKey(ProviderTypeSchema),
      subscriptions: SubscriptionsSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getTailnetTailnetSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(TailnetSettingsSchema),
})

export const patchTailnetTailnetSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(TailnetSettingsSchema),
  response: Schema.toStandardSchemaV1(TailnetSettingsSchema),
})

export const getTailnetTailnetServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ vipServices: Schema.optionalKey(Schema.Array(VIPServiceInfoSchema)) }),
  ),
})

export const getTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      serviceName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(VIPServiceInfoSchema),
})

export const putTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      serviceName: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(VIPServiceInfoPutSchema),
  response: Schema.toStandardSchemaV1(VIPServiceInfoSchema),
})

export const deleteTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      serviceName: Schema.String,
    }),
  ),
})

export const getTailnetTailnetServicesServiceNameDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      serviceName: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ hosts: Schema.optionalKey(Schema.Array(ServiceHostInfoSchema)) }),
  ),
})

export const getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      serviceName: Schema.String,
      deviceId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(VIPServiceApprovalSchema),
})

export const postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      serviceName: Schema.String,
      deviceId: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      approved: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether to approve or revoke approval for the Service on the device.\n',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VIPServiceApprovalSchema),
})

export const getTailnetTailnetOauthAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ oauthApps: Schema.optionalKey(Schema.Array(OAuthAppSchema)) }),
  ),
})

export const postTailnetTailnetOauthAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: NameSchema,
      description: Schema.optionalKey(DescriptionSchema),
      redirectURIs: RedirectURIsSchema,
      scopes: ScopesSchema,
      allowedNodeAttributes: Schema.optionalKey(AllowedNodeAttributesSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthAppSchema),
})

export const getTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthAppSchema),
})

export const putTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: NameSchema,
      description: Schema.optionalKey(DescriptionSchema),
      redirectURIs: RedirectURIsSchema,
      scopes: ScopesSchema,
      allowedNodeAttributes: Schema.optionalKey(AllowedNodeAttributesSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuthAppSchema),
})

export const deleteTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tailnet: Schema.String.annotate({ jsonSchemaExamples: ['example.com'] }),
      appId: Schema.String.annotate({ jsonSchemaExamples: ['a123456CNTRL'] }),
    }),
  ),
})

export const getDeviceDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Literals(['all', 'default']).annotate({ jsonSchemaExamples: ['all'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceSchema),
})

export const deleteDeviceDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
})

export const postDeviceDeviceIdExpireHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
})

export const getDeviceDeviceIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeviceRoutesSchema),
})

export const postDeviceDeviceIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      routes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The new list of enabled subnet routes.\n',
          jsonSchemaExamples: [['10.0.0.0/16', '192.168.1.0/24']],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceRoutesSchema),
})

export const postDeviceDeviceIdAuthorizedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorized: Schema.Boolean.annotate({
        description:
          '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
      }),
    }),
  ),
})

export const postDeviceDeviceIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
        jsonSchemaExamples: ['dev-server'],
      }),
    }),
  ),
})

export const postDeviceDeviceIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The new list of tags for the device.\n',
          jsonSchemaExamples: [['tag:foo', 'tag:bar']],
        }),
      ),
    }),
  ),
})

export const postDeviceDeviceIdKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyExpiryDisabled: Schema.Boolean.annotate({
        description:
          "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
        jsonSchemaExamples: [true],
      }),
    }),
  ),
})

export const postDeviceDeviceIdIpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ipv4: Schema.String.annotate({
        description: 'The new IPv4 address for the device.\n',
        jsonSchemaExamples: ['100.80.0.1'],
      }),
    }),
  ),
})

export const getDeviceDeviceIdAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(DevicePostureAttributesSchema),
})

export const postDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String,
      attributeKey: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Number, Schema.Boolean]).annotate({
          description:
            'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
          jsonSchemaExamples: ['my_value'],
        }),
      ),
      expiry: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
          jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
        }),
      ),
      comment: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({
          description:
            'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DevicePostureAttributesSchema),
})

export const deleteDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      deviceId: Schema.String,
      attributeKey: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    }),
  ),
})

export const getDeviceDeviceIdDeviceInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(DeviceInviteSchema).annotate({
      jsonSchemaExamples: [
        [
          {
            id: '12345',
            created: '2024-05-08T20:19:51.777861756Z',
            tailnetId: 59954,
            deviceId: 11055,
            sharerId: 22011,
            allowExitNode: true,
            email: 'user@example.com',
            lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
            inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
            accepted: false,
          },
          {
            id: '12346',
            created: '2024-04-03T21:38:49.333829261Z',
            tailnetId: 59954,
            deviceId: 11055,
            sharerId: 22012,
            inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
            accepted: true,
            acceptedBy: { id: 33223, loginName: 'someone@example.com', profilePicUrl: '' },
          },
        ],
      ],
    }),
  ),
})

export const postDeviceDeviceIdDeviceInvitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        multiUse: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
            jsonSchemaExamples: [false],
          }),
        ),
        allowExitNode: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the invited user can use the device as an exit node when it advertises as one.\n',
            jsonSchemaExamples: [false],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
            jsonSchemaExamples: ['user@example.com'],
          }),
        ),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(DeviceInviteSchema).annotate({
      jsonSchemaExamples: [
        [
          {
            id: '12345',
            created: '2024-05-08T20:19:51.777861756Z',
            tailnetId: 59954,
            deviceId: 11055,
            sharerId: 22011,
            allowExitNode: true,
            email: 'user@example.com',
            lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
            inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
            accepted: false,
          },
          {
            id: '12346',
            created: '2024-04-03T21:38:49.333829261Z',
            tailnetId: 59954,
            deviceId: 11055,
            sharerId: 22012,
            inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
            accepted: false,
          },
        ],
      ],
    }),
  ),
})

export const getUserInvitesUserInviteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserInviteSchema),
})

export const deleteUserInvitesUserInviteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String })),
})

export const postUserInvitesUserInviteIdResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userInviteId: Schema.String })),
})

export const getDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })),
  response: Schema.toStandardSchemaV1(DeviceInviteSchema),
})

export const deleteDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })),
})

export const postDeviceInvitesDeviceInviteIdResendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })),
})

export const postDeviceInvitesAcceptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      invite: Schema.String.annotate({
        description:
          'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
        jsonSchemaExamples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      device: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The `nodeId` for the device.\n',
              jsonSchemaExamples: ['12346'],
            }),
          ),
          os: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The operating system that the device is running.\n',
              jsonSchemaExamples: ['iOS'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the device.\n',
              jsonSchemaExamples: ['my-phone'],
            }),
          ),
          fqdn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
              jsonSchemaExamples: ['my-phone.something.ts.net'],
            }),
          ),
          ipv4: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IPv4 address of the device.\n',
              jsonSchemaExamples: ['100.x.y.z'],
            }),
          ),
          ipv6: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IPv6 address of the device.\n',
              jsonSchemaExamples: ['fd7a:115c:x::y:z'],
            }),
          ),
          includeExitNode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
              jsonSchemaExamples: [false],
            }),
          ),
        }).annotate({ description: 'Information about the device being shared.\n' }),
      ),
      sharer: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user who created the share invite.\n',
              jsonSchemaExamples: ['22012'],
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name of the user who created the share invite.\n',
              jsonSchemaExamples: ['Some User'],
            }),
          ),
          loginName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address of the user who created the share invite.\n',
              jsonSchemaExamples: ['someuser@example.com'],
            }),
          ),
          profilePicURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The profile pic URL for the user who created the share invite.\n',
              jsonSchemaExamples: [''],
            }),
          ),
        }).annotate({ description: 'The user who create the device share invite.\n' }),
      ),
      acceptedBy: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the user who accepted the share invite.\n',
              jsonSchemaExamples: ['33233'],
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name of the user who accepted the share invite.\n',
              jsonSchemaExamples: ['Another User'],
            }),
          ),
          loginName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address of the user who accepted the share invite.\n',
              jsonSchemaExamples: ['anotheruser@example2.com'],
            }),
          ),
          profilePicURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The profile pic URL for the user who accepted the share invite.\n',
              jsonSchemaExamples: [''],
            }),
          ),
        }).annotate({ description: 'The user accepting the device share invite.\n' }),
      ),
    }),
  ),
})

export const getPostureIntegrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }) }),
  ),
  response: Schema.toStandardSchemaV1(PostureIntegrationSchema),
})

export const deletePostureIntegrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }) }),
  ),
})

export const patchPostureIntegrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }) }),
  ),
  json: Schema.toStandardSchemaV1(PostureIntegrationSchema),
  response: Schema.toStandardSchemaV1(PostureIntegrationSchema),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postUsersUserIdRoleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(
        Schema.Literals([
          'owner',
          'member',
          'admin',
          'it-admin',
          'network-admin',
          'billing-admin',
          'auditor',
        ]).annotate({
          description:
            'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
          jsonSchemaExamples: ['member'],
        }),
      ),
    }),
  ),
})

export const postUsersUserIdApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postUsersUserIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postUsersUserIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const postUsersUserIdDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
})

export const getWebhooksEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })),
})

export const patchWebhooksEndpointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ subscriptions: Schema.optionalKey(SubscriptionsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const postWebhooksEndpointIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })),
})

export const postWebhooksEndpointIdRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization: Schema.String.annotate({ jsonSchemaExamples: ['-'] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOrganizationTailnetsResponseSchema),
})

export const postOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organization: Schema.String.annotate({ jsonSchemaExamples: ['-'] }) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrganizationTailnetRequestSchema),
  response: Schema.toStandardSchemaV1(CreateOrganizationTailnetResponseSchema),
})
