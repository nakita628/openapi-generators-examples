import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeviceSchema = v.pipe(
  v.partial(
    v.object({
      addresses: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of Tailscale IP addresses for the device,\nincluding both IPv4 (formatted as 100.x.y.z)\nand IPv6 (formatted as fd7a:115c:a1e0:a:b:c:d:e) addresses.\n',
        ),
        v.metadata({ examples: [['100.87.74.78', 'fd7a:115c:a1e0:ac82:4843:ca90:697d:c36e']] }),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The legacy identifier for a device; you\ncan supply this value wherever {deviceId} is indicated in the\nendpoint. Note that although "id" is still accepted, "nodeId" is\npreferred.\n',
        ),
        v.metadata({ examples: ['92960230385'] }),
      ),
      nodeId: v.pipe(
        v.string(),
        v.description(
          'The preferred identifier for a device;\nsupply this value wherever {deviceId} is indicated in the endpoint.\n',
        ),
        v.metadata({ examples: ['n292kg92CNTRL'] }),
      ),
      user: v.pipe(
        v.string(),
        v.description(
          'The user who registered the node. For untagged nodes,\n this user is the device owner.\n',
        ),
        v.metadata({ examples: ['amelie@example.com'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
        ),
        v.metadata({ examples: ['pangolin.tailfe8c.ts.net'] }),
      ),
      hostname: v.pipe(
        v.string(),
        v.description(
          'The machine name in the admin console.\nLearn more about machine names at https://tailscale.com/docs/concepts/machine-names.\n',
        ),
        v.metadata({ examples: ['pangolin'] }),
      ),
      clientVersion: v.pipe(
        v.string(),
        v.description(
          'The version of the Tailscale client\nsoftware; this is empty for external devices.\n',
        ),
        v.metadata({ examples: ['v1.36.0'] }),
      ),
      updateAvailable: v.pipe(
        v.boolean(),
        v.description(
          "'true' if a Tailscale client version\nupgrade is available. This value is empty for external devices.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
      os: v.pipe(
        v.string(),
        v.description('The operating system that the device is running.\n'),
        v.metadata({ examples: ['linux'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date on which the device was added\nto the tailnet; this is empty for external devices.\n',
        ),
        v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
      ),
      connectedToControl: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if the device recently maintained a TCP connection to the Tailscale control server.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      lastSeen: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the device was last connected to the Tailscale control server. Omitted if the device has never been online or `connectedToControl` is true.\n',
        ),
        v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
      ),
      keyExpiryDisabled: v.pipe(
        v.boolean(),
        v.description(
          "'true' if the keys for the device will not expire.\nLearn more at https://tailscale.com/docs/features/access-control/key-expiry.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
      expires: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The expiration date of the device's auth key.\nLearn more about key expiry at https://tailscale.com/docs/features/access-control/key-expiry.\n",
        ),
        v.metadata({ examples: ['2023-05-30T04:44:05Z'] }),
      ),
      authorized: v.pipe(
        v.boolean(),
        v.description(
          "'true' if the device has been authorized to join the tailnet; otherwise, 'false'.\nLearn more about device authorization at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
      isExternal: v.pipe(
        v.boolean(),
        v.description(
          "'true', indicates that a device is not a member of the tailnet, but is shared in to the tailnet;\nif 'false', the device is a member of the tailnet.\nLearn more about node sharing at https://tailscale.com/docs/features/sharing.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
      multipleConnections: v.pipe(
        v.boolean(),
        v.description(
          "'true', indicates that multiple devices are currently connected using the same node key, which is usually a sign of node state being copied between machines.\nIf only one device is connected using this node's key, the field is omitted.\nIf the number of live connections goes back to 0 or 1, this field is also omitted, meaning it's not sticky. In case an attacker steals node state from a legitimate node, they can mask their activities by not connecting concurrently with the legitimate node.\n",
        ),
        v.metadata({ examples: [true] }),
      ),
      machineKey: v.pipe(
        v.string(),
        v.description(
          'For internal use and is not required for any API operations.\nThis value is empty for external devices.\n',
        ),
        v.metadata({ examples: [''] }),
      ),
      nodeKey: v.pipe(
        v.string(),
        v.description(
          'Mostly for internal use, required for select operations, such as adding a node to a locked tailnet.\nLearn about tailnet locks at https://tailscale.com/docs/features/tailnet-lock.\n',
        ),
        v.metadata({ examples: ['nodekey:01234567890abcdef'] }),
      ),
      blocksIncomingConnections: v.pipe(
        v.boolean(),
        v.description(
          '\'true\' if the device is not allowed to accept any connections over Tailscale, including pings.\nLearn more in the "Allow incoming connections" section of https://tailscale.com/docs/features/client/manage-preferences.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      enabledRoutes: v.pipe(
        v.array(v.string()),
        v.description(
          'The subnet routes for this device that have been approved by a tailnet admin.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
        ),
        v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
      ),
      advertisedRoutes: v.pipe(
        v.array(v.string()),
        v.description(
          'The subnets this device requests to expose.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
        ),
        v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
      ),
      clientConnectivity: v.pipe(
        v.partial(
          v.object({
            endpoints: v.pipe(
              v.array(v.string()),
              v.description("Client's magicsock UDP IP:port endpoints (IPv4 or IPv6).\n"),
              v.metadata({ examples: [['199.9.14.201:59128', '192.68.0.21:59128']] }),
            ),
            mappingVariesByDestIP: v.pipe(
              v.boolean(),
              v.description(
                "'true' if the host's NAT mappings vary based on the destination IP.\n",
              ),
              v.metadata({ examples: [false] }),
            ),
            latency: v.pipe(
              v.record(
                v.string(),
                v.partial(
                  v.object({
                    preferred: v.pipe(
                      v.boolean(),
                      v.description(
                        "'true' for the node's preferred DERP server for incoming traffic.\n",
                      ),
                    ),
                    latencyMs: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Current latency to DERP server.\n'),
                    ),
                  }),
                ),
              ),
              v.description('Map of DERP server locations and their current latency.'),
              v.metadata({
                examples: [
                  {
                    Dallas: { latencyMs: 60.463043 },
                    'New York City': { preferred: true, latencyMs: 31.323811 },
                  },
                ],
              }),
            ),
            clientSupports: v.pipe(
              v.partial(
                v.object({
                  hairPinning: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'This information is no longer tracked and will always be null.\n',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  ipv6: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      "'true' if the device OS supports IPv6,\nregardless of whether IPv6 internet connectivity is available.\n",
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  pcp: v.pipe(
                    v.nullable(v.boolean()),
                    v.description("'true' if PCP port-mapping service exists on your router.\n"),
                    v.metadata({ examples: [false] }),
                  ),
                  pmp: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      "'true' if NAT-PMP port-mapping service exists on your router.\n",
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  udp: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      "'true' if UDP traffic is enabled on the current network;\nif 'false', Tailscale may be unable to make direct connections, and will rely on our DERP servers.\n",
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  upnp: v.pipe(
                    v.nullable(v.boolean()),
                    v.description("'true' if UPnP port-mapping service exists on your router.\n"),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
              v.description('Identifies features supported by the client.\n'),
            ),
          }),
        ),
        v.description(
          "clientConnectivity provides a report on the device's current physical network conditions.\n",
        ),
        v.metadata({
          examples: [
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
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Lets you assign an identity to a device that is separate from human users, and use it as part of an ACL to restrict access.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\nThis value is empty for external devices.\nLearn more about tags at https://tailscale.com/docs/features/tags.\n',
        ),
        v.metadata({ examples: [['tag:golink']] }),
      ),
      tailnetLockError: v.pipe(
        v.string(),
        v.description(
          'Indicates an issue with the tailnet lock node-key signature on this device.\nThis field is only populated when tailnet lock is enabled.\n',
        ),
        v.metadata({ examples: [''] }),
      ),
      tailnetLockKey: v.pipe(
        v.string(),
        v.description(
          "The node's tailnet lock key.\nEvery node generates a tailnet lock key (so the value will be present) even if tailnet lock is not enabled.\nLearn more about tailnet lock at https://tailscale.com/docs/features/tailnet-lock.\n",
        ),
        v.metadata({ examples: [''] }),
      ),
      sshEnabled: v.pipe(
        v.boolean(),
        v.description(
          "'true' if Tailscale SSH is enabled on this device.\nLearn more about Tailscale SSH at https://tailscale.com/docs/features/tailscale-ssh.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
      postureIdentity: v.pipe(
        v.partial(
          v.object({
            serialNumbers: v.pipe(v.array(v.string()), v.metadata({ examples: [['CP74LFQJXM']] })),
            disabled: v.boolean(),
          }),
        ),
        v.description(
          'Contains extra identifiers from the device when the tailnet it is connected to has device posture identification collection enabled.\nIf the device has not opted-in to posture identification collection, this will contain {"disabled": true}.\nLearn more about posture identity at https://tailscale.com/docs/features/access-control/device-management/how-to/manage-identity.\n',
        ),
        v.metadata({ examples: [{ serialNumbers: ['CP74LFQJXM'] }] }),
      ),
      postureStatus: v.pipe(
        v.partial(
          v.object({
            passing: v.pipe(
              v.boolean(),
              v.description('Reports whether the device is passing this posture.'),
            ),
            impacting: v.pipe(
              v.boolean(),
              v.description(
                'Whether the status of this posture affects the connectivity of the device.',
              ),
            ),
            failingAssertions: v.pipe(
              v.array(v.string()),
              v.description(
                'List of posture assertions the device is failing. Empty if the device is passing.',
              ),
            ),
          }),
        ),
        v.description('Reports the status of a single posture for a device.\n'),
      ),
      isEphemeral: v.pipe(
        v.boolean(),
        v.description(
          "'true' if the device is ephemeral.\nLearn more about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
      distro: v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The operating system distribution that the device is running.\n'),
              v.metadata({ examples: ['ubuntu'] }),
            ),
            version: v.pipe(
              v.string(),
              v.description(
                'The operating system distribution version that the device is running.\n',
              ),
              v.metadata({ examples: ['25.04'] }),
            ),
            codeName: v.pipe(
              v.string(),
              v.description(
                'The operating system distribution code name that the device is running.\n',
              ),
              v.metadata({ examples: ['Plucky Puffin'] }),
            ),
          }),
        ),
        v.description(
          'distro provides details of the operating system distribution, if available.\n',
        ),
        v.metadata({ examples: [{ name: 'ubuntu', version: '25.04', codeName: 'Plucky Puffin' }] }),
      ),
    }),
  ),
  v.description(
    'A Tailscale device (sometimes referred to as *node* or *machine*), is any computer or mobile device that joins a tailnet.\n\nEach device has a unique ID (`nodeId` in the schema below) that is used to identify the device in API calls.\nThis ID can be found by going to the [Machines](https://login.tailscale.com/admin/machines) page in the admin console,\nselecting the relevant device, then finding the ID in the Machine Details section.\nYou can also [list all devices](#tag/devices/get/tailnet/{tailnet}/devices) in the tailnet to get their `nodeId` values.\n',
  ),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const ErrorSchema = v.object({ message: v.string() })

export type Error = v.InferOutput<typeof ErrorSchema>

export const DeviceRoutesSchema = v.partial(
  v.object({
    advertisedRoutes: v.pipe(
      v.array(v.string()),
      v.description('The subnets this device requests to expose.\n'),
      v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
    ),
    enabledRoutes: v.pipe(
      v.array(v.string()),
      v.description(
        'The subnet routes for this device that have been approved by a tailnet admin.\n',
      ),
      v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
    ),
  }),
)

export type DeviceRoutes = v.InferOutput<typeof DeviceRoutesSchema>

export const DevicePostureAttributesSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.record(v.string(), v.union([v.string(), v.number(), v.boolean()])),
        v.description(
          'Contains all the posture attributes assigned to a node.\nAttribute values can be strings, numbers or booleans.\n',
        ),
      ),
      expiries: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Expiry time for a given posture attribute.'),
            v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
          ),
        ),
        v.description('Contains the expiry time for each posture attribute, if set.\n'),
      ),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type DevicePostureAttributes = v.InferOutput<typeof DevicePostureAttributesSchema>

export const DeviceInviteSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the invite.\nSupply this value wherever {deviceInviteId} is indicated in the endpoint.\n',
        ),
        v.metadata({ examples: ['12346'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time of the invite.\n'),
        v.metadata({ examples: ['2024-04-03T21:38:49.333829261Z'] }),
      ),
      tailnetId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the tailnet to which the shared device belongs.\n'),
        v.metadata({ examples: [59954] }),
      ),
      deviceId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the device being shared.\n'),
        v.metadata({ examples: [11055] }),
      ),
      sharerId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the user who created the share invite.\n'),
        v.metadata({ examples: [22012] }),
      ),
      multiUse: v.pipe(
        v.boolean(),
        v.description('Specifies whether this device invite can be accepted\nmore than once.\n'),
        v.metadata({ examples: [false] }),
      ),
      allowExitNode: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
        ),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      lastEmailSentAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
        ),
        v.metadata({ examples: ['2024-04-03T21:38:49.333829261Z'] }),
      ),
      inviteUrl: v.pipe(
        v.string(),
        v.description(
          'The link to accept the invite.\nAnyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n',
        ),
        v.metadata({ examples: ['https://login.tailscale.com/admin/invite/<code>'] }),
      ),
      accepted: v.pipe(
        v.boolean(),
        v.description('`true` when the share invite has been accepted.\n'),
        v.metadata({ examples: [false] }),
      ),
      acceptedBy: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The ID of the user who accepted the share invite.\n'),
              v.metadata({ examples: [33223] }),
            ),
            loginName: v.pipe(
              v.string(),
              v.description('The login name of the user who accepted the share invite.\n'),
              v.metadata({ examples: ['someone@example.com'] }),
            ),
            profilePicUrl: v.pipe(
              v.string(),
              v.description('The profile pic URL for the user who accepted the share invite.\n'),
              v.metadata({ examples: [''] }),
            ),
          }),
        ),
        v.description(
          'Set when the invite has been accepted.\nIt holds information about the user who accepted the share invite.\n',
        ),
      ),
    }),
  ),
  v.description(
    "A device invite is an invitation that shares a device with an external\nuser (a user not in the device's tailnet).\n\nEach device invite has a unique ID that is used to identify the invite\nin API calls. You can find all device invite IDs for a particular device\nby [listing all device invites](#tag/deviceinvites/POST/device/{deviceId}/device-invites)\nfor a device.\n",
  ),
)

export type DeviceInvite = v.InferOutput<typeof DeviceInviteSchema>

export const UserInviteSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the invite.\nSupply this value wherever `userInviteId` is indicated in the endpoint.\n',
      ),
      v.metadata({ examples: ['12346'] }),
    ),
    role: v.pipe(
      v.picklist(['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor']),
      v.description(
        'The tailnet user role to assign to the invited user upon accepting the invite.\n',
      ),
      v.metadata({ examples: ['admin'] }),
    ),
    tailnetId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the tailnet to which the user was invited.\n'),
      v.metadata({ examples: [59954] }),
    ),
    inviterId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the user who created the invite.\n'),
      v.metadata({ examples: [22012] }),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
        ),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    ),
    lastEmailSentAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
        ),
        v.metadata({ examples: ['2024-04-03T21:38:49.333829261Z'] }),
      ),
    ),
    inviteUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Included when `email` is not part of the tailnet's domain,\nor when `email` is empty. It is the link to accept the invite.\n\nWhen included, anyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n\nWhen `email` is part of the tailnet's domain (has the same @domain.com\nsuffix as the tailnet), the user can join the tailnet automatically by\nlogging in with their domain email at https://login.tailscale.com/start.\nThey'll be assigned the specified `role` upon signing in for the first\ntime.\n",
        ),
        v.metadata({ examples: ['https://login.tailscale.com/admin/invite/<code>'] }),
      ),
    ),
  }),
  v.description(
    'A user invite is an active invitation that lets a user join a tailnet\nwith a preassigned [user role](https://tailscale.com/docs/reference/user-roles).\n\nEach user invite has a unique ID that is used to identify the invite\nin API calls. You can find all user invite IDs for a particular tailnet\nby [listing user invites](#tag/userinvites/get/tailnet/{tailnet}/user-invites).\n',
  ),
)

export type UserInvite = v.InferOutput<typeof UserInviteSchema>

export const ConfigurationAuditLogSchema = v.pipe(
  v.object({
    eventTime: v.pipe(
      v.string(),
      v.description('Timestamp of the audit log event, in RFC 3339 format.'),
      v.metadata({ examples: ['2024-06-06T15:25:26.583893Z'] }),
    ),
    type: v.pipe(v.literal('CONFIG'), v.description('The type of log (always "CONFIG").')),
    deferredAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Timestamp recording the time that the audit log rate limiter enqueued the record to be logged at a future time, in RFC 3339 format.',
        ),
        v.metadata({ examples: ['0001-01-01T00:00:00Z'] }),
      ),
    ),
    eventGroupID: v.pipe(
      v.string(),
      v.description(
        'Identifier assigned to one or more audit log events, all of which are the result of a single operation.',
      ),
      v.metadata({ examples: ['0378d8f57300d172ef7ae3826e097ef0'] }),
    ),
    origin: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The initiator of the action that generated the event, typically an API or user interface, like the Tailscale admin panel.',
      ),
      v.metadata({ examples: ['ADMIN_CONSOLE'] }),
    ),
    actor: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID (user ID or node ID) of the actor.'),
            v.metadata({ examples: ['uZKk3KSfrH11DEVEL'] }),
          ),
          type: v.pipe(
            v.picklist([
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
            ]),
            v.description('The entity type of the actor.'),
            v.metadata({ examples: ['USER'] }),
          ),
          loginName: v.pipe(
            v.string(),
            v.description('The login name of the actor at time of the action.'),
            v.metadata({ examples: ['lion.dahlia.armadillo@example.com'] }),
          ),
          displayName: v.pipe(
            v.string(),
            v.description('The display name of the actor at time of the action.'),
          ),
          tags: v.pipe(
            v.array(v.string()),
            v.description(
              'Indicates the tags owning a node. Its value is only set if `type` is `NODE`.',
            ),
            v.metadata({ examples: [['server', 'datacenter1']] }),
          ),
        }),
      ),
      v.description('The person who caused the action related to this event.'),
    ),
    target: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The unique ID (user id, tailnet SID, or node id) of the target.'),
            v.metadata({ examples: ['nBLYviWLGB21DEVEL'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the entity at time of the action.'),
            v.metadata({ examples: ['silver-robin-horse-albatross-armadillo.taile18a.ts.net'] }),
          ),
          type: v.pipe(
            v.picklist([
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
            ]),
            v.description('The entity type of Target.'),
            v.metadata({ examples: ['NODE'] }),
          ),
          isEphemeral: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the target is ephemeral. Its value should only be set if `type` is `NODE``.',
            ),
            v.metadata({ examples: [true] }),
          ),
          property: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "The property name on this target which was updated by the event. When empty, the event didn't update any fields on this target.",
            ),
            v.metadata({ examples: ['ALLOWED_IPS'] }),
          ),
        }),
      ),
      v.description("The object of this event's action."),
    ),
    action: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of change attempted against the `target`.'),
      v.metadata({ examples: ['CREATE'] }),
    ),
    old: v.optional(
      v.pipe(
        v.union([
          v.string(),
          v.number(),
          v.pipe(v.number(), v.integer()),
          v.boolean(),
          v.array(v.any()),
          v.object({}),
        ]),
        v.description('The value of `target.property`` prior to the event.'),
      ),
    ),
    new: v.optional(
      v.pipe(
        v.union([
          v.string(),
          v.number(),
          v.pipe(v.number(), v.integer()),
          v.boolean(),
          v.array(v.any()),
          v.object({}),
        ]),
        v.description('The value of `target.property` after the event.'),
      ),
    ),
    actionDetails: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Additional information about the event, such as a client-provided reason, if it exists.',
        ),
      ),
    ),
    error: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Provided when the configuration change failed to be completed. It is a user-presentable reason for the failure.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type ConfigurationAuditLog = v.InferOutput<typeof ConfigurationAuditLogSchema>

export const ConnectionCountsSchema = v.partial(
  v.object({
    proto: v.pipe(
      v.picklist([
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
      ]),
      v.description('IP protocol name (or number if no name used).'),
      v.metadata({ examples: ['ipv4'] }),
    ),
    src: v.pipe(
      v.string(),
      v.description('Source addr:port.'),
      v.metadata({ examples: ['108.86.185.125:52343'] }),
    ),
    dst: v.pipe(
      v.string(),
      v.description('Destination addr:port.'),
      v.metadata({ examples: ['108.86.185.126:443'] }),
    ),
    txPkts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of packets sent.'),
      v.metadata({ examples: [10] }),
    ),
    txBytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of bytes sent.'),
      v.metadata({ examples: [1000] }),
    ),
    rxPkts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of packets received.'),
      v.metadata({ examples: [10] }),
    ),
    rxBytes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of bytes received.'),
      v.metadata({ examples: [1000] }),
    ),
  }),
)

export type ConnectionCounts = v.InferOutput<typeof ConnectionCountsSchema>

export const NetworkFlowLogSchema = v.pipe(
  v.partial(
    v.object({
      logged: v.pipe(
        v.string(),
        v.description('Timestamp of the flow log, in RFC 3339 format.'),
        v.metadata({ examples: ['2024-06-06T15:27:26.583893Z'] }),
      ),
      nodeId: v.pipe(
        v.string(),
        v.description('Identifier of the node.'),
        v.metadata({ examples: ['nBLYviWLGB21DEVEL'] }),
      ),
      start: v.pipe(
        v.string(),
        v.description('Time at which flow started, in RFC 3339 format.'),
        v.metadata({ examples: ['2024-06-06T15:25:26.583893Z'] }),
      ),
      end: v.pipe(
        v.string(),
        v.description('Time at which flow ended, in RFC 3339 format.'),
        v.metadata({ examples: ['2024-06-06T15:26:26.583893Z'] }),
      ),
      virtualTraffic: v.array(ConnectionCountsSchema),
      subnetTraffic: v.array(ConnectionCountsSchema),
      exitTraffic: v.array(ConnectionCountsSchema),
      physicalTraffic: v.array(ConnectionCountsSchema),
    }),
  ),
  v.metadata({
    examples: [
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
  }),
)

export type NetworkFlowLog = v.InferOutput<typeof NetworkFlowLogSchema>

export const LogTypeSchema = v.pipe(
  v.picklist(['configuration', 'network']),
  v.description('The type of log for logging endpoints.\n'),
  v.metadata({ examples: ['configuration'] }),
)

export type LogType = v.InferOutput<typeof LogTypeSchema>

export const LogstreamEndpointPublishingStatusSchema = v.pipe(
  v.object({
    lastActivity: v.pipe(
      v.string(),
      v.description('Timestamp of the most recent publishing activity, in RFC 3339 format.'),
      v.metadata({ examples: ['2024-06-10T15:42:13.984555636Z'] }),
    ),
    lastError: v.pipe(
      v.string(),
      v.description('The most recent error (if any).'),
      v.metadata({ examples: ['Something went wrong.'] }),
    ),
    maxBodySize: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size of the largest single request body.'),
      v.metadata({ examples: [524288] }),
    ),
    numBytesSent: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total bytes published across all requests.'),
      v.metadata({ examples: [17238983] }),
    ),
    numEntriesSent: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of entries published.'),
      v.metadata({ examples: [8363] }),
    ),
    numSpoofedEntries: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of spoofed entries published. A spoofed entry is one that failed to validate because we did not see receive a matching flow log from the other side of the connection.',
      ),
      v.metadata({ examples: [0] }),
    ),
    numTotalRequests: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of requests made to the streaming endpoint.'),
      v.metadata({ examples: [10610] }),
    ),
    numFailedRequests: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of requests to the streaming endpoint that have failed.'),
      v.metadata({ examples: [5434] }),
    ),
    rateBytesSent: v.pipe(
      v.number(),
      v.description(
        'The exponentially weighted moving average rate at which data is being streamed to the endpoint, in bytes per second.',
      ),
      v.metadata({ examples: [3.524073767296142] }),
    ),
    rateEntriesSent: v.pipe(
      v.number(),
      v.description(
        'The exponentially weighted moving average rate at which entries are being sent to the endpoint, in entries per second.',
      ),
      v.metadata({ examples: [0.008564949767446907] }),
    ),
    rateTotalRequests: v.pipe(
      v.number(),
      v.description(
        'The exponentially weighted moving average rate at which requests are being made to the endpoint, in requests per second.',
      ),
      v.metadata({ examples: [0.0037038341100629453] }),
    ),
    rateFailedRequests: v.pipe(
      v.number(),
      v.description(
        'The exponentially weighted moving average rate at which requests are failing, in requests per second.',
      ),
      v.metadata({ examples: [4.1431119220540763e-157] }),
    ),
  }),
  v.description('Latest status of log stream publishing for a specific type of log.'),
  v.metadata({
    examples: [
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
  }),
)

export type LogstreamEndpointPublishingStatus = v.InferOutput<
  typeof LogstreamEndpointPublishingStatusSchema
>

export const LogstreamEndpointConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      logType: v.pipe(
        LogTypeSchema,
        v.description('The type of log that is streamed to this endpoint.'),
        v.metadata({ readOnly: true }),
      ),
      destinationType: v.pipe(
        v.picklist([
          'splunk',
          'elastic',
          'panther',
          'cribl',
          'crowdstrike',
          'datadog',
          'axiom',
          's3',
        ]),
        v.description('The type of system to which logs are being streamed.'),
        v.metadata({ examples: ['elastic'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
        ),
        v.metadata({ examples: ['http://100.71.134.73:80/config-log-datastream'] }),
      ),
      user: v.pipe(
        v.string(),
        v.description('The username with which log streams to this endpoint are authenticated.'),
        v.metadata({ examples: ['myusername'] }),
      ),
      uploadPeriodMinutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(1440)),
        v.description(
          'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
        ),
        v.metadata({ examples: [5] }),
      ),
      compressionFormat: v.pipe(
        v.picklist(['zstd', 'gzip', 'none']),
        v.description(
          'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
        ),
        v.metadata({ examples: ['zstd'] }),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'The token/password with which log streams to this endpoint should be authenticated.',
        ),
        v.metadata({ examples: ['mytoken'], writeOnly: true }),
      ),
      s3Bucket: v.pipe(
        v.string(),
        v.description('The S3 bucket name. Required if the destinationType is `s3`.'),
        v.metadata({ examples: ['mycompany-mybucket'] }),
      ),
      s3Region: v.pipe(
        v.string(),
        v.description(
          'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
        ),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      s3KeyPrefix: v.pipe(
        v.string(),
        v.description('An optional S3 key prefix to prepend to the auto-generated S3 key name.'),
      ),
      s3AuthenticationType: v.pipe(
        v.picklist(['accesskey', 'rolearn']),
        v.description(
          'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
        ),
      ),
      s3AccessKeyId: v.pipe(
        v.string(),
        v.description(
          'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
        ),
      ),
      s3SecretAccessKey: v.pipe(
        v.string(),
        v.description(
          'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      s3RoleArn: v.pipe(
        v.string(),
        v.description(
          'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
        ),
      ),
      s3ExternalId: v.pipe(
        v.string(),
        v.description(
          'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
        ),
        v.metadata({ readOnly: true }),
      ),
      gcsBucket: v.pipe(
        v.string(),
        v.description('The GCS bucket name. Required if the destinationType is `gcs`.'),
      ),
      gcsKeyPrefix: v.pipe(
        v.string(),
        v.description('An optional GCS key prefix to append to the GCS bucket name.'),
      ),
      gcsScopes: v.pipe(
        v.array(v.string()),
        v.description('The GCS scopes needed to be able to write to the GCS bucket.'),
      ),
      gcsCredentials: v.pipe(
        v.string(),
        v.description(
          'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
        ),
      ),
    }),
  ),
  v.description('The current configuration of a log streaming endpoint.'),
  v.metadata({
    examples: [
      {
        logType: 'configuration',
        destinationType: 'elastic',
        url: 'http://100.71.134.73:80/config-log-datastream',
        user: 'myusername',
      },
    ],
  }),
)

export type LogstreamEndpointConfiguration = v.InferOutput<
  typeof LogstreamEndpointConfigurationSchema
>

export const AwsExternalIdSchema = v.pipe(
  v.partial(
    v.object({
      externalId: v.pipe(
        v.string(),
        v.description(
          'The external id that Tailscale will supply to AWS when authenticating using role-based authentication.',
        ),
        v.metadata({ examples: ['60fe9ce7-7791-4ab3-ab34-4294f5972725'] }),
      ),
      tailscaleAwsAccountId: v.pipe(
        v.string(),
        v.description(
          'The AWS account id that Tailscale will supply to AWS when authenticating using role-based authentication.',
        ),
        v.metadata({ examples: ['001234567890'] }),
      ),
    }),
  ),
  v.description('An external ID for use in authenticating to AWS using role-based authentication.'),
  v.metadata({
    examples: [
      { externalId: '60fe9ce7-7791-4ab3-ab34-4294f5972725', tailscaleAwsAccountId: '001234567890' },
    ],
  }),
)

export type AwsExternalId = v.InferOutput<typeof AwsExternalIdSchema>

export const DnsPreferencesSchema = v.object({
  magicDNS: v.pipe(
    v.boolean(),
    v.description('Whether MagicDNS is active for this tailnet.\n'),
    v.metadata({ examples: [true] }),
  ),
})

export type DnsPreferences = v.InferOutput<typeof DnsPreferencesSchema>

export const DnsSearchPathsSchema = v.object({
  searchPaths: v.pipe(
    v.array(v.string()),
    v.description('The search domains for the given tailnet.\n'),
    v.metadata({ examples: [['user1.example.com', 'user2.example.com']] }),
  ),
})

export type DnsSearchPaths = v.InferOutput<typeof DnsSearchPathsSchema>

export const SplitDnsSchema = v.pipe(
  v.record(v.string(), v.nullable(v.array(v.string()))),
  v.description('Map of domain names to lists of nameservers or to `null`.\n'),
  v.metadata({ examples: [{ 'example.com': ['1.1.1.1', '1.2.3.4'], 'other.com': ['2.2.2.2'] }] }),
)

export type SplitDns = v.InferOutput<typeof SplitDnsSchema>

export const DnsConfigurationResolverSchema = v.partial(
  v.object({
    address: v.pipe(
      v.string(),
      v.description('IPv4 or IPv6 address of the DNS resolver.\n'),
      v.metadata({ examples: ['1.1.1.1'] }),
    ),
    useWithExitNode: v.pipe(
      v.boolean(),
      v.description(
        'If true, this resolver should still be used when a device is configured to use a Tailscale exit node. Requires Tailscale v1.88.1 or later.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type DnsConfigurationResolver = v.InferOutput<typeof DnsConfigurationResolverSchema>

export const DnsConfigurationPreferencesSchema = v.partial(
  v.object({
    overrideLocalDNS: v.pipe(
      v.boolean(),
      v.description(
        'If true, resolvers in `nameservers` override the local OS DNS configuration; if false, local resolvers are used.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    magicDNS: v.pipe(
      v.boolean(),
      v.description('Whether MagicDNS is enabled for this tailnet.\n'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type DnsConfigurationPreferences = v.InferOutput<typeof DnsConfigurationPreferencesSchema>

export const DnsConfigurationSchema = v.partial(
  v.object({
    nameservers: v.pipe(
      v.array(DnsConfigurationResolverSchema),
      v.description(
        'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
      ),
      v.metadata({
        examples: [
          [
            { address: '8.8.8.8', useWithExitNode: true },
            { address: '1.1.1.1', useWithExitNode: false },
          ],
        ],
      }),
    ),
    splitDNS: v.pipe(
      v.record(v.string(), v.nullable(v.array(DnsConfigurationResolverSchema))),
      v.description(
        'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
      ),
      v.metadata({
        examples: [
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
    searchPaths: v.pipe(
      v.array(v.string()),
      v.description('Search domain paths to apply.\n'),
      v.metadata({ examples: [['user1.example.com', 'user2.example.com']] }),
    ),
    preferences: DnsConfigurationPreferencesSchema,
  }),
)

export type DnsConfiguration = v.InferOutput<typeof DnsConfigurationSchema>

export const KeyCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.partial(
          v.object({
            create: v.pipe(
              v.partial(
                v.object({
                  reusable: v.pipe(
                    v.boolean(),
                    v.description(
                      'reusable for auth keys only; reusable auth keys can be used multiple times to register different devices.\nLearn more about reusable auth keys at https://tailscale.com/docs/features/access-control/auth-keys#types-of-auth-keys.\n',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  ephemeral: v.pipe(
                    v.boolean(),
                    v.description(
                      'ephemeral for auth keys only; ephemeral keys are used to connect and then clean up short-lived devices.\nLearn about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  preauthorized: v.pipe(
                    v.boolean(),
                    v.description(
                      "preauthorized for auth keys only; these are also referred to as \"pre-approved\" keys. 'true' means that devices\nregistered with this key won't require additional approval from a tailnet admin.\nLearn about device approval at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  tags: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "tags are the tags that will be set on devices registered with this key.\nLearn about tags at https://tailscale.com/docs/features/tags.\n\nWhether tags are required or optional depends on the owner of the auth key:\n- When creating an auth key owned by the tailnet (using OAuth), it must have tags. The auth tags specified for that new auth key must exactly match the tags that are on the OAuth client used to create that auth key (or they must be tags that are owned by the tags that are on the OAuth client used to create the auth key).\n- When creating an auth key owned by a user (using a user's access token), tags are optional.\n",
                    ),
                    v.metadata({ examples: [['tag:example']] }),
                  ),
                  nodeAttributes: v.pipe(
                    v.record(
                      v.string(),
                      v.union([v.string(), v.pipe(v.number(), v.integer()), v.boolean()]),
                    ),
                    v.description(
                      'nodeAttributes are custom device posture attributes that will be set on devices registered with this key.\nAttribute keys must be in the `custom:` namespace, and values must be strings, integers, or booleans.\nAt most 100 attributes may be set.\nLearn about device posture attributes at https://tailscale.com/docs/features/device-posture.\n\nCreating an auth key with node attributes requires permission to write device posture attributes.\n',
                    ),
                    v.metadata({
                      examples: [{ 'custom:environment': 'production', 'custom:rack': 12 }],
                    }),
                  ),
                }),
              ),
              v.description("`create` specifies the key's permissions when creating devices.\n"),
            ),
          }),
        ),
        v.description(
          "`devices` specifies the key's permissions over devices.\nThis field is only populated for auth keys.\n",
        ),
      ),
    }),
  ),
  v.description('`capabilities` is a mapping of resources to permissible actions.\n'),
)

export type KeyCapabilities = v.InferOutput<typeof KeyCapabilitiesSchema>

export const KeySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
      key: v.pipe(
        v.string(),
        v.description('The secret key material (only populated at creation time).'),
        v.metadata({ examples: ['tskey-auth-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'] }),
      ),
      keyType: v.pipe(
        v.picklist(['auth', 'client', 'api', 'federated']),
        v.description(
          'The type of key. Can be one of "auth", "client", "federated", or "api".\n- "auth" refers to machine auth keys.\n- "client" refers to OAuth clients.\n- "federated" refers to federated identities.\n- "api" refers to personal API access tokens or tokens generated using an OAuth client or federated identity.\n',
        ),
        v.metadata({ examples: ['auth'] }),
      ),
      expirySeconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Duration in seconds until the key expires.\nOnly applies to auth keys.\n'),
        v.metadata({ examples: [7776000] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-12-09T23:22:39Z'] }),
      ),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-12-09T23:22:39Z'] }),
      ),
      expires: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-03-09T23:22:39Z'] }),
      ),
      revoked: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-03-12T23:22:39Z'] }),
      ),
      capabilities: KeyCapabilitiesSchema,
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of scopes granted to the key.\n\nOnly applies to OAuth clients, API access tokens, and federated identities.\n',
        ),
        v.metadata({ examples: [['all:read']] }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of tags associated to the trust credential. \nAuth keys created with this client must have these exact tags, or tags owned by the client\'s tags. \nMandatory if the scopes include "devices:core" or "auth_keys". \n\nOnly applies to OAuth clients and federated identities.\n',
        ),
        v.metadata({ examples: [['tag:example']] }),
      ),
      description: v.pipe(v.string(), v.metadata({ examples: ['dev access'] })),
      invalid: v.pipe(
        v.boolean(),
        v.description(
          'Response for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'ID of the user who created this key, empty for keys created by trust credentials.\n',
        ),
        v.metadata({ examples: ['uscwcTtzzo11DEVEL'] }),
      ),
      audience: v.pipe(
        v.string(),
        v.description(
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'] }),
      ),
      issuer: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nThis pattern can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['my-example-subject-*'] }),
      ),
      customClaimRules: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({
          examples: [
            { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
          ],
        }),
      ),
    }),
  ),
  v.description('An API access token or Auth Key.\n'),
)

export type Key = v.InferOutput<typeof KeySchema>

export const PostureIntegrationSchema = v.pipe(
  v.partial(
    v.object({
      provider: v.pipe(
        v.picklist(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone']),
        v.description(
          'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
        ),
        v.metadata({ examples: ['falcon'] }),
      ),
      cloudId: v.pipe(
        v.string(),
        v.description(
          "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
        ),
        v.metadata({ examples: ['us-1'] }),
      ),
      clientId: v.pipe(
        v.string(),
        v.description(
          "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
        ),
        v.metadata({ examples: ['us-1'] }),
      ),
      tenantId: v.pipe(
        v.string(),
        v.description(
          'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
        ),
        v.metadata({ examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'] }),
      ),
      clientSecret: v.pipe(
        v.string(),
        v.description(
          'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
        ),
        v.metadata({ examples: ['as32598d#@%asdf'], writeOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('A unique identifier for the integration (generated by the system).'),
        v.metadata({ examples: ['pcBEPQVMpki7DEVEL'], readOnly: true }),
      ),
      configUpdated: v.pipe(
        v.string(),
        v.description(
          'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
        ),
        v.metadata({ examples: ['2024-06-18T13:43:43.239839Z'], readOnly: true }),
      ),
      status: v.pipe(
        v.partial(
          v.object({
            lastSync: v.pipe(
              v.string(),
              v.description(
                'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
              ),
              v.metadata({ examples: ['2024-06-18T08:44:33.872282-05:00'] }),
            ),
            error: v.pipe(
              v.string(),
              v.description(
                'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
              ),
              v.metadata({
                examples: [
                  "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
                ],
              }),
            ),
            providerHostCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of devices known to the provider.'),
              v.metadata({ examples: [98] }),
            ),
            matchedCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of Tailscale nodes that were matched with provider.'),
              v.metadata({ examples: [11] }),
            ),
            possibleMatchedCount: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of Tailscale nodes with identifiers for matching.'),
              v.metadata({ examples: [16] }),
            ),
          }),
        ),
        v.description('Most recent status for this integration.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A configured PostureIntegration.'),
  v.metadata({
    examples: [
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
  }),
)

export type PostureIntegration = v.InferOutput<typeof PostureIntegrationSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the user.\nSupply this value wherever {userId} is indicated in an endpoint.\n',
        ),
        v.metadata({ examples: ['123456'] }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The name of the user.\n'),
        v.metadata({ examples: ['Some User'] }),
      ),
      loginName: v.pipe(
        v.string(),
        v.description('The emailish login name of the user.\n'),
        v.metadata({ examples: ['someuser@example.com'] }),
      ),
      profilePicUrl: v.pipe(
        v.string(),
        v.description('The profile pic URL for the user.\n'),
        v.metadata({ examples: [''] }),
      ),
      tailnetId: v.pipe(
        v.string(),
        v.description('The tailnet that owns the user.\n'),
        v.metadata({ examples: ['example.com'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the user joined their tailnet.\n'),
        v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
      ),
      type: v.pipe(
        v.picklist(['member', 'shared']),
        v.description(
          'The type of relation this user has to the tailnet associated with the request.\n',
        ),
        v.metadata({ examples: ['member'] }),
      ),
      role: v.pipe(
        v.picklist([
          'owner',
          'member',
          'admin',
          'it-admin',
          'network-admin',
          'billing-admin',
          'auditor',
        ]),
        v.description(
          'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\n',
        ),
        v.metadata({ examples: ['member'] }),
      ),
      status: v.pipe(
        v.picklist(['active', 'idle', 'suspended', 'needs-approval', 'over-billing-limit']),
        v.description('The status of the user.\n'),
        v.metadata({ examples: ['active'] }),
      ),
      deviceCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of devices the user owns.\n'),
        v.metadata({ examples: [4] }),
      ),
      lastSeen: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The later of either:\n- The last time any of the user's nodes were connected to the network.\n- The last time the user authenticated to any tailscale service, including the admin panel.\n",
        ),
        v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
      ),
      currentlyConnected: v.pipe(
        v.boolean(),
        v.description(
          '`true` when the user has a node currently connected to the control server.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Representation of a user within a tailnet.\n'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description("The contact's email address."),
        v.metadata({ examples: ['user@example.com'] }),
      ),
      fallbackEmail: v.pipe(
        v.string(),
        v.description("The email address used when contact's email address has not been verified."),
        v.metadata({ examples: ['otheruser@example.com'] }),
      ),
      needsVerification: v.pipe(
        v.boolean(),
        v.description("Indicates whether the contact's email address still needs to be verified."),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('A tailnet contact.'),
  v.metadata({
    examples: [
      {
        email: 'user@example.com',
        fallbackEmail: 'otheruser@example.com"',
        needsVerification: true,
      },
    ],
  }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const WebhookSchema = v.partial(
  v.object({
    endpointId: v.pipe(
      v.string(),
      v.description('ID of the webhook endpoint.\n'),
      v.metadata({ examples: ['123456'] }),
    ),
    endpointUrl: v.pipe(
      v.string(),
      v.description('The endpoint that events are sent to from Tailscale via POST requests.\n'),
      v.metadata({ examples: ['https://example.com/endpoint'] }),
    ),
    providerType: v.pipe(
      v.picklist(['slack', 'mattermost', 'googlechat', 'discord']),
      v.description(
        'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
      ),
      v.metadata({ examples: ['slack'] }),
    ),
    creatorLoginName: v.pipe(
      v.string(),
      v.description(
        'The login name for the creator of the webhook endpoint.\nIn some cases, such as webhooks created with an OAuth client, this can be blank.\n',
      ),
      v.metadata({ examples: ['user@example.com'] }),
    ),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the webhook endpoint was created.\n'),
      v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
    ),
    lastModified: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the webhook endpoint was last modified.\n'),
      v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
    ),
    subscriptions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description(
        'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
      ),
      v.metadata({ examples: [['nodeCreated', 'userDeleted']] }),
    ),
    secret: v.pipe(
      v.string(),
      v.description(
        'The webhook secret associated with the endpoint.\nOnly populated on creation or when the secret is rotated.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n',
      ),
      v.metadata({ examples: ['xxxxx'] }),
    ),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ProviderTypeSchema = v.pipe(
  v.picklist(['slack', 'mattermost', 'googlechat', 'discord']),
  v.description(
    'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
  ),
  v.metadata({ examples: ['slack'] }),
)

export type ProviderType = v.InferOutput<typeof ProviderTypeSchema>

export const SubscriptionsSchema = v.pipe(
  v.array(
    v.picklist([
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
  ),
  v.description(
    'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
  ),
  v.metadata({ examples: [['nodeCreated', 'userDeleted']] }),
)

export type Subscriptions = v.InferOutput<typeof SubscriptionsSchema>

export const TailnetSettingsSchema = v.pipe(
  v.partial(
    v.object({
      aclsExternallyManagedOn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      aclsExternalLink: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Link to the external tailnet policy definition or management solution for this tailnet.\n',
        ),
        v.metadata({ examples: ['https://github.com/example/tailnet-policy'] }),
      ),
      adminConsoleSessionTimeoutMinutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(43200)),
        v.description(
          'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
        ),
        v.metadata({ examples: [180] }),
      ),
      devicesApprovalOn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      devicesAutoUpdatesOn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      devicesKeyDurationDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(180)),
        v.description(
          'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
        ),
        v.metadata({ examples: [180] }),
      ),
      usersApprovalOn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
      usersRoleAllowedToJoinExternalTailnets: v.pipe(
        v.picklist(['none', 'admin', 'member']),
        v.description(
          'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
        ),
        v.metadata({ examples: ['admin'] }),
      ),
      networkFlowLoggingOn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      regionalRoutingOn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
        ),
        v.metadata({ examples: [false], readOnly: true }),
      ),
      routeSelection: v.pipe(
        v.picklist([
          'active-passive-failover',
          'regional-routing',
          'regional-routing-failover',
          'magicroute',
        ]),
        v.description(
          'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
        ),
        v.metadata({ examples: ['active-passive-failover'] }),
      ),
      postureIdentityCollectionOn: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      httpsEnabled: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('Settings for a tailnet.\n'),
)

export type TailnetSettings = v.InferOutput<typeof TailnetSettingsSchema>

export const VIPServiceInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The unique name of the Service.'),
        v.metadata({ examples: ['svc:example'] }),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description(
          'An optional human-readable label for the Service, shown in the Tailscale admin console\nand to clients with access to the Service.\nMust be 64 characters or fewer.\n',
        ),
        v.metadata({ examples: ['Example Service'] }),
      ),
      addrs: v.pipe(
        v.array(v.string()),
        v.description('The IP addresses assigned to the Service: the IPv4 followed by the IPv6.\n'),
        v.metadata({ examples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']] }),
      ),
      comment: v.pipe(
        v.string(),
        v.description('An optional comment for the Service.'),
        v.metadata({ examples: ['Example Service'] }),
      ),
      ports: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of protocol:port pairs to be exposed by the Service.\n\nThe only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.\n',
        ),
        v.metadata({ examples: [['tcp:80', 'tcp:443']] }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description('A list of optional tags associated with the Service.'),
        v.metadata({ examples: [['tag:example']] }),
      ),
    }),
  ),
  v.description(
    'An information summary for a Service.\n\nEach Service has a unique name within the tailnet, one IPv4 and one IPv6 address, optional comment, list of ports, \nand optional tags.\n',
  ),
)

export type VIPServiceInfo = v.InferOutput<typeof VIPServiceInfoSchema>

export const VIPServiceInfoPutSchema = v.intersect([
  v.partial(
    v.object({
      addrs: v.pipe(
        v.array(v.string()),
        v.description(
          'The IP addresses assigned to the Service.\n\n- For new Services: either unset or a single IPv4 to assign the Service.\n- For existing Services: an IPv4 and an IPv6. The IPv4 can be updated, but not the IPv6.\n',
        ),
        v.metadata({ examples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']] }),
      ),
    }),
  ),
  VIPServiceInfoSchema,
])

export type VIPServiceInfoPut = v.InferOutput<typeof VIPServiceInfoPutSchema>

export const ServiceHostInfoSchema = v.pipe(
  v.partial(
    v.object({
      stableNodeID: v.pipe(
        v.string(),
        v.description('The preferred identifier for a device.\n'),
        v.metadata({ examples: ['n292kg92CNTRL'] }),
      ),
      approvalLevel: v.pipe(
        v.picklist(['not-approved', 'approved:auto', 'approved:manual']),
        v.description('The approval level of the device hosting the Service.\n'),
      ),
      configured: v.pipe(
        v.string(),
        v.description('The configuration status of the device hosting the Service.'),
        v.metadata({ examples: ['ready'] }),
      ),
    }),
  ),
  v.description('An information summary for a device hosting a Service.\n'),
)

export type ServiceHostInfo = v.InferOutput<typeof ServiceHostInfoSchema>

export const VIPServiceApprovalSchema = v.pipe(
  v.partial(
    v.object({
      approved: v.pipe(
        v.boolean(),
        v.description('Indicates whether the Service is approved on the device.\n'),
      ),
      autoApproved: v.pipe(
        v.boolean(),
        v.description('Indicates whether the Service was auto-approved by an auto-approver.\n'),
      ),
    }),
  ),
  v.description('The approval status of a Service on a specific device.\n'),
)

export type VIPServiceApproval = v.InferOutput<typeof VIPServiceApprovalSchema>

export const OAuthAppSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the OAuth app.\n'),
      v.metadata({ examples: ['a123456CNTRL'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]+$/), v.minCodePoints(3), v.maxCodePoints(50)),
      v.description(
        'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
      ),
      v.metadata({ examples: ['my-oauth-app'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(300)),
      v.description(
        'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
      ),
      v.metadata({ examples: ['An OAuth app used to provision devices.'] }),
    ),
    redirectURIs: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
      ),
      v.metadata({ examples: [['https://example.com/oauth/callback']] }),
    ),
    scopes: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
      ),
      v.metadata({ examples: [['auth_keys:create']] }),
    ),
    allowedNodeAttributes: v.pipe(
      v.array(v.string()),
      v.description('The list of custom device attributes that the OAuth app is allowed to set.\n'),
      v.metadata({ examples: [['custom:myattribute']] }),
    ),
    clientSecret: v.pipe(
      v.string(),
      v.description(
        'The client secret for the OAuth app.\nOnly populated when the app is created and cannot be retrieved afterwards.\n',
      ),
      v.metadata({ examples: ['xxxxx'] }),
    ),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the OAuth app was created.\n'),
      v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
    ),
    updated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the OAuth app was last updated.\n'),
      v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
    ),
  }),
)

export type OAuthApp = v.InferOutput<typeof OAuthAppSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]+$/), v.minCodePoints(3), v.maxCodePoints(50)),
  v.description(
    'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
  ),
  v.metadata({ examples: ['my-oauth-app'] }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(300)),
  v.description(
    'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
  ),
  v.metadata({ examples: ['An OAuth app used to provision devices.'] }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const RedirectURIsSchema = v.pipe(
  v.array(v.string()),
  v.description(
    'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
  ),
  v.metadata({ examples: [['https://example.com/oauth/callback']] }),
)

export type RedirectURIs = v.InferOutput<typeof RedirectURIsSchema>

export const ScopesSchema = v.pipe(
  v.array(v.string()),
  v.description(
    'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
  ),
  v.metadata({ examples: [['auth_keys:create']] }),
)

export type Scopes = v.InferOutput<typeof ScopesSchema>

export const AllowedNodeAttributesSchema = v.pipe(
  v.array(v.string()),
  v.description('The list of custom device attributes that the OAuth app is allowed to set.\n'),
  v.metadata({ examples: [['custom:myattribute']] }),
)

export type AllowedNodeAttributes = v.InferOutput<typeof AllowedNodeAttributesSchema>

export const OrganizationTailnetSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('A stable, globally unique identifier for the tailnet.'),
      v.metadata({ examples: ['T123456CNTRL'] }),
    ),
    displayName: v.pipe(
      v.string(),
      v.description("The tailnet's display name."),
      v.metadata({ examples: ['Production staging'] }),
    ),
    orgId: v.pipe(
      v.string(),
      v.description('A stable, globally unique identifier for the organization.'),
      v.metadata({ examples: ['o123456CNTRL'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC3339 timestamp of when the tailnet was created.'),
      v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
    ),
  }),
)

export type OrganizationTailnet = v.InferOutput<typeof OrganizationTailnetSchema>

export const ListOrganizationTailnetsResponseSchema = v.partial(
  v.object({
    tailnets: v.pipe(
      v.array(OrganizationTailnetSchema),
      v.description('Tailnets in the organization.'),
    ),
    cursor: v.pipe(
      v.string(),
      v.description('Opaque pagination cursor for the next page.'),
      v.metadata({ examples: ['eyJhZnRlciI6IlQxMjM0NTZDTlRSTCJ9'] }),
    ),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of tailnets in the organization.'),
      v.metadata({ examples: [50] }),
    ),
  }),
)

export type ListOrganizationTailnetsResponse = v.InferOutput<
  typeof ListOrganizationTailnetsResponseSchema
>

export const CreateOrganizationTailnetRequestSchema = v.object({
  displayName: v.pipe(
    v.string(),
    v.description(
      'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
    ),
    v.metadata({ examples: ['Production staging'] }),
  ),
})

export type CreateOrganizationTailnetRequest = v.InferOutput<
  typeof CreateOrganizationTailnetRequestSchema
>

export const TailnetOAuthClientSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('A stable, globally unique identifier for the OAuth client.'),
        v.metadata({ examples: ['k123456CNTRL'] }),
      ),
      secret: v.pipe(
        v.string(),
        v.description('The OAuth client secret.'),
        v.metadata({ examples: ['tskey-client-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'] }),
      ),
    }),
  ),
  v.description(
    'OAuth client credentials with the `all` scope for the newly created tailnet. The secret is returned only once.\n',
  ),
)

export type TailnetOAuthClient = v.InferOutput<typeof TailnetOAuthClientSchema>

export const CreateOrganizationTailnetResponseSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('A stable, globally unique identifier for the tailnet.'),
      v.metadata({ examples: ['T123456CNTRL'] }),
    ),
    displayName: v.pipe(
      v.string(),
      v.description('The tailnet name provided in the request.'),
      v.metadata({ examples: ['Production staging'] }),
    ),
    orgId: v.pipe(
      v.string(),
      v.description('A stable, globally unique identifier for the organization.'),
      v.metadata({ examples: ['o123456CNTRL'] }),
    ),
    dnsName: v.pipe(
      v.string(),
      v.description(
        'The DNS suffix used to construct fully qualified domain names for devices in this tailnet.',
      ),
      v.metadata({ examples: ['tail1234.ts.net'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('RFC3339 timestamp of when the tailnet was created.'),
      v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
    ),
    oauthClient: TailnetOAuthClientSchema,
    alreadyExists: v.pipe(
      v.boolean(),
      v.description('True if the requested tailnet already exists.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type CreateOrganizationTailnetResponse = v.InferOutput<
  typeof CreateOrganizationTailnetResponseSchema
>

export const TailnetParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))
export const FieldsParamsSchema = v.pipe(
  v.picklist(['all', 'default']),
  v.metadata({ examples: ['all'] }),
)
export const DeviceIdParamsSchema = v.string()
export const AttributeKeyParamsSchema = v.pipe(v.string(), v.maxCodePoints(128))
export const UserInviteIdParamsSchema = v.string()
export const DeviceInviteIdParamsSchema = v.string()
export const StartParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2023-12-19T16:39:57-08:00'] }),
)
export const EndParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2023-12-22T02:15:23-08:00'] }),
)
export const ActorParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] }),
)
export const TargetParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
  v.metadata({ examples: [['mytarget1', 'sometarget2']] }),
)
export const EventParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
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
  v.metadata({ examples: [['USER.CREATE', 'NODE.CREATE']] }),
)
export const LogTypeParamsSchema = LogTypeSchema
export const AllParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  v.metadata({ examples: [true] }),
)
export const KeyIdParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] }))
export const AcceptHeaderParamParamsSchema = v.string()
export const IdParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['p56wQiqrn7mfDEVEL'] }))
export const UserIdParamsSchema = v.string()
export const ContactTypeParamsSchema = v.pipe(
  v.picklist(['account', 'support', 'security']),
  v.metadata({ examples: ['account'] }),
)
export const EndpointIdParamsSchema = v.string()
export const ServiceNameParamsSchema = v.string()
export const AppIdParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] }))
export const OrganizationParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['-'] }))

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
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.partial(
    v.object({
      fields: v.pipe(v.picklist(['all', 'default']), v.metadata({ examples: ['all'] })),
      '<field>=<value> filters': v.string(),
    }),
  ),
  response: v.partial(v.object({ devices: v.array(DeviceSchema) })),
})

export const deleteTailnetTailnetHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
})

export const patchTailnetTailnetDeviceAttributesHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.pipe(
    v.partial(
      v.object({
        nodes: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.union([
                    v.object({
                      value: v.pipe(
                        v.union([v.string(), v.number(), v.boolean()]),
                        v.description('Attribute value.\n'),
                      ),
                      expiry: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                          ),
                        ),
                      ),
                    }),
                    v.null(),
                  ]),
                  v.description(
                    'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                  ),
                ),
              ),
              v.description(
                'A mapping of attribute name → attribute configuration for this device.\n',
              ),
            ),
          ),
          v.description('A mapping of deviceId → posture attributes.\n'),
        ),
        comment: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description(
            'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  response: v.null(),
})

export const getTailnetTailnetUserInvitesHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: v.pipe(
    v.array(UserInviteSchema),
    v.metadata({
      examples: [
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
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.array(
    v.object({
      role: v.pipe(
        v.optional(
          v.picklist(['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor']),
          'member',
        ),
        v.description('Optionally specifies a user role to assign the invited user.\n'),
        v.metadata({ examples: ['admin'] }),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
          ),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      ),
    }),
  ),
  response: v.pipe(
    v.array(UserInviteSchema),
    v.metadata({
      examples: [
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
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.object({
    start: v.pipe(v.string(), v.metadata({ examples: ['2023-12-19T16:39:57-08:00'] })),
    end: v.pipe(v.string(), v.metadata({ examples: ['2023-12-22T02:15:23-08:00'] })),
    actor: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] }),
      ),
    ),
    target: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['mytarget1', 'sometarget2']] }),
      ),
    ),
    event: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        v.metadata({ examples: [['USER.CREATE', 'NODE.CREATE']] }),
      ),
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        version: v.pipe(
          v.string(),
          v.description('Version of audit logs response.'),
          v.metadata({ examples: ['1.1'] }),
        ),
        tailnet: v.pipe(
          v.string(),
          v.description('The tailnet on which the logged configuration changes were made.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        logs: v.pipe(
          v.array(ConfigurationAuditLogSchema),
          v.description('Matching log entries, ordered chronologically.'),
        ),
      }),
    ),
    v.description("A structured response for all of a Tailnet's audit logs over a period of time."),
  ),
})

export const getTailnetTailnetLoggingNetworkHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.object({
    start: v.pipe(v.string(), v.metadata({ examples: ['2023-12-19T16:39:57-08:00'] })),
    end: v.pipe(v.string(), v.metadata({ examples: ['2023-12-22T02:15:23-08:00'] })),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        logs: v.pipe(
          v.array(NetworkFlowLogSchema),
          v.description('Matching log entries, ordered chronologically.'),
        ),
      }),
    ),
    v.description(
      "A structured response for all of a Tailnet's network flow logs over a period of time.",
    ),
  ),
})

export const getTailnetTailnetLoggingLogTypeStreamStatusHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    logType: LogTypeSchema,
  }),
  response: LogstreamEndpointPublishingStatusSchema,
})

export const getTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    logType: LogTypeSchema,
  }),
  response: LogstreamEndpointConfigurationSchema,
})

export const putTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    logType: LogTypeSchema,
  }),
  json: LogstreamEndpointConfigurationSchema,
})

export const deleteTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    logType: LogTypeSchema,
  }),
})

export const postTailnetTailnetAwsExternalIdHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.partial(
    v.object({
      reusable: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
        ),
      ),
    }),
  ),
  response: AwsExternalIdSchema,
})

export const postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    id: v.string(),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        roleArn: v.pipe(
          v.string(),
          v.description('ARN of the AWS IAM role to validate with this external ID.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ roleArn: 'arn:aws:iam::000000000000:role/tailscale-log-writer' }] }),
  ),
})

export const getTailnetTailnetDnsNameserversHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: v.partial(
    v.object({
      dns: v.pipe(
        v.array(v.string()),
        v.description('DNS nameservers.\n'),
        v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
      ),
    }),
  ),
})

export const postTailnetTailnetDnsNameserversHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.partial(
    v.object({
      dns: v.pipe(
        v.array(v.string()),
        v.description('DNS nameservers.\n'),
        v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      dns: v.pipe(
        v.array(v.string()),
        v.description('DNS nameservers.\n'),
        v.metadata({ examples: [['8.8.8.8', '1.2.3.4']] }),
      ),
      magicDNS: v.pipe(
        v.boolean(),
        v.description('Whether MagicDNS is active for this tailnet.\n'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
})

export const getTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: DnsPreferencesSchema,
})

export const postTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: DnsPreferencesSchema,
  response: DnsPreferencesSchema,
})

export const getTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: DnsSearchPathsSchema,
})

export const postTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: DnsSearchPathsSchema,
  response: DnsSearchPathsSchema,
})

export const getTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: SplitDnsSchema,
})

export const putTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: SplitDnsSchema,
  response: SplitDnsSchema,
})

export const patchTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: SplitDnsSchema,
  response: SplitDnsSchema,
})

export const getTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: DnsConfigurationSchema,
})

export const postTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: DnsConfigurationSchema,
  response: DnsConfigurationSchema,
})

export const getTailnetTailnetKeysHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.object({
    all: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: v.partial(
    v.object({
      keys: v.pipe(
        v.array(KeySchema),
        v.description('A list of the active keys.'),
        v.metadata({
          examples: [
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
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.partial(
    v.object({
      keyType: v.pipe(
        v.picklist(['auth', 'client', 'federated']),
        v.description('The type of key to create. Defaults to "auth" if omitted.\n'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
        ),
        v.metadata({ examples: ['dev access'] }),
      ),
      capabilities: KeyCapabilitiesSchema,
      expirySeconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
        ),
        v.metadata({ examples: [86400] }),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
        ),
        v.metadata({ examples: [['all:read']] }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
        ),
        v.metadata({ examples: [['tag:example']] }),
      ),
      issuer: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['my-example-subject-*'] }),
      ),
      audience: v.pipe(
        v.string(),
        v.description(
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'] }),
      ),
      customClaimRules: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({
          examples: [
            { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
          ],
        }),
      ),
    }),
  ),
  response: KeySchema,
})

export const getTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
  }),
  response: KeySchema,
})

export const putTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
  }),
  json: v.partial(
    v.object({
      keyType: v.pipe(
        v.picklist(['client', 'federated']),
        v.description('The type of the key being updated.\n'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
        ),
        v.metadata({ examples: ['dev access'] }),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
        ),
        v.metadata({ examples: [['all:read']] }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
        ),
        v.metadata({ examples: [['tag:example']] }),
      ),
      issuer: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['my-example-subject-*'] }),
      ),
      audience: v.pipe(
        v.string(),
        v.description(
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({ examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'] }),
      ),
      customClaimRules: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        ),
        v.metadata({
          examples: [
            { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
          ],
        }),
      ),
    }),
  ),
  response: KeySchema,
})

export const deleteTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    keyId: v.pipe(v.string(), v.metadata({ examples: ['k123456CNTRL'] })),
  }),
})

export const getTailnetTailnetAclHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ accept: v.string() })),
  response: v.object({}),
})

export const postTailnetTailnetAclHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  header: v.partial(v.object({ accept: v.string(), 'if-match': v.string() })),
  json: v.object({}),
  response: v.object({}),
})

export const postTailnetTailnetAclPreviewHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.object({
    type: v.pipe(v.picklist(['user', 'ipport']), v.metadata({ examples: ['user'] })),
    previewFor: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.1:80'] })),
  }),
  json: v.object({}),
  response: v.object({
    matches: v.array(
      v.object({
        users: v.pipe(
          v.array(v.string()),
          v.description('Source entities affected by the rule.\n'),
          v.metadata({ examples: [['*']] }),
        ),
        ports: v.pipe(
          v.array(v.string()),
          v.description('Destinations that can be accessed.\n'),
          v.metadata({ examples: [['*.*']] }),
        ),
        lineNumber: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("The rule's location in the policy file.\n"),
          v.metadata({ examples: [19] }),
        ),
      }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Echoes the `type` provided in the request.\n'),
      v.metadata({ examples: ['user'] }),
    ),
    previewFor: v.pipe(
      v.string(),
      v.description('Echoes the `previewFor` provided in the request.\n'),
      v.metadata({ examples: ['user1@example.com'] }),
    ),
  }),
})

export const postTailnetTailnetAclValidateHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.union([
    v.pipe(
      v.array(
        v.object({
          src: v.pipe(
            v.string(),
            v.description(
              "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
            ),
            v.metadata({ examples: ['dave@example.com'] }),
          ),
          srcPostureAttrs: v.optional(
            v.pipe(
              v.record(v.string(), v.union([v.string(), v.number(), v.boolean()])),
              v.description(
                'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
              ),
              v.metadata({ examples: [{ 'node:os': 'windows' }] }),
            ),
          ),
          proto: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
              ),
              v.metadata({ examples: ['tcp'] }),
            ),
          ),
          accept: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
              ),
            ),
          ),
          deny: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
              ),
            ),
          ),
        }),
      ),
      v.description('Array of ACL tests.\n'),
    ),
    v.pipe(v.string(), v.description('The JSON representation of the policy file.\n')),
  ]),
  response: v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['test(s) failed'] })),
      data: v.pipe(
        v.array(v.object({})),
        v.metadata({
          examples: [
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
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: v.partial(
    v.object({
      integrations: v.pipe(
        v.array(PostureIntegrationSchema),
        v.description('List of PostureIntegrations.'),
      ),
    }),
  ),
})

export const postTailnetTailnetPostureIntegrationsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: PostureIntegrationSchema,
  response: PostureIntegrationSchema,
})

export const getTailnetTailnetUsersHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.object({
    type: v.pipe(
      v.optional(v.picklist(['member', 'shared', 'all']), 'member'),
      v.metadata({ examples: ['member'] }),
    ),
    role: v.pipe(
      v.optional(
        v.picklist([
          'owner',
          'member',
          'admin',
          'it-admin',
          'network-admin',
          'billing-admin',
          'auditor',
          'all',
        ]),
        'all',
      ),
      v.metadata({ examples: ['all'] }),
    ),
  }),
  response: v.partial(v.object({ users: v.array(UserSchema) })),
})

export const getTailnetTailnetContactsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: v.partial(
    v.object({ account: ContactSchema, support: ContactSchema, security: ContactSchema }),
  ),
})

export const patchTailnetTailnetContactsContactTypeHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    contactType: v.pipe(
      v.picklist(['account', 'support', 'security']),
      v.metadata({ examples: ['account'] }),
    ),
  }),
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description("The contact's email address."),
      v.metadata({ examples: ['newuser@example.com'] }),
    ),
  }),
})

export const postTailnetTailnetContactsContactTypeResendVerificationEmailHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    contactType: v.pipe(
      v.picklist(['account', 'support', 'security']),
      v.metadata({ examples: ['account'] }),
    ),
  }),
})

export const getTailnetTailnetWebhooksHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: v.partial(v.object({ webhooks: v.array(WebhookSchema) })),
})

export const postTailnetTailnetWebhooksHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.object({
    endpointUrl: v.pipe(
      v.string(),
      v.description('The endpoint that events are sent to from Tailscale via POST requests.\n'),
      v.metadata({ examples: ['https://example.com/endpoint'] }),
    ),
    providerType: v.optional(ProviderTypeSchema),
    subscriptions: SubscriptionsSchema,
  }),
  response: WebhookSchema,
})

export const getTailnetTailnetSettingsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: TailnetSettingsSchema,
})

export const patchTailnetTailnetSettingsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: TailnetSettingsSchema,
  response: TailnetSettingsSchema,
})

export const getTailnetTailnetServicesHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: v.partial(v.object({ vipServices: v.array(VIPServiceInfoSchema) })),
})

export const getTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    serviceName: v.string(),
  }),
  response: VIPServiceInfoSchema,
})

export const putTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    serviceName: v.string(),
  }),
  json: VIPServiceInfoPutSchema,
  response: VIPServiceInfoSchema,
})

export const deleteTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    serviceName: v.string(),
  }),
})

export const getTailnetTailnetServicesServiceNameDevicesHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    serviceName: v.string(),
  }),
  response: v.partial(v.object({ hosts: v.array(ServiceHostInfoSchema) })),
})

export const getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    serviceName: v.string(),
    deviceId: v.string(),
  }),
  response: VIPServiceApprovalSchema,
})

export const postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    serviceName: v.string(),
    deviceId: v.string(),
  }),
  json: v.partial(
    v.object({
      approved: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether to approve or revoke approval for the Service on the device.\n',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: VIPServiceApprovalSchema,
})

export const getTailnetTailnetOauthAppsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  response: v.partial(v.object({ oauthApps: v.array(OAuthAppSchema) })),
})

export const postTailnetTailnetOauthAppsHandler = defineHandler({
  param: v.object({ tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  json: v.object({
    name: NameSchema,
    description: v.optional(DescriptionSchema),
    redirectURIs: RedirectURIsSchema,
    scopes: ScopesSchema,
    allowedNodeAttributes: v.optional(AllowedNodeAttributesSchema),
  }),
  response: OAuthAppSchema,
})

export const getTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
  }),
  response: OAuthAppSchema,
})

export const putTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
  }),
  json: v.object({
    name: NameSchema,
    description: v.optional(DescriptionSchema),
    redirectURIs: RedirectURIsSchema,
    scopes: ScopesSchema,
    allowedNodeAttributes: v.optional(AllowedNodeAttributesSchema),
  }),
  response: OAuthAppSchema,
})

export const deleteTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: v.object({
    tailnet: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    appId: v.pipe(v.string(), v.metadata({ examples: ['a123456CNTRL'] })),
  }),
})

export const getDeviceDeviceIdHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  query: v.partial(
    v.object({ fields: v.pipe(v.picklist(['all', 'default']), v.metadata({ examples: ['all'] })) }),
  ),
  response: DeviceSchema,
})

export const deleteDeviceDeviceIdHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
})

export const postDeviceDeviceIdExpireHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
})

export const getDeviceDeviceIdRoutesHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  response: DeviceRoutesSchema,
})

export const postDeviceDeviceIdRoutesHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  json: v.partial(
    v.object({
      routes: v.pipe(
        v.array(v.string()),
        v.description('The new list of enabled subnet routes.\n'),
        v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
      ),
    }),
  ),
  response: DeviceRoutesSchema,
})

export const postDeviceDeviceIdAuthorizedHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  json: v.object({
    authorized: v.pipe(
      v.boolean(),
      v.description(
        '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
      ),
    ),
  }),
})

export const postDeviceDeviceIdNameHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
      ),
      v.metadata({ examples: ['dev-server'] }),
    ),
  }),
})

export const postDeviceDeviceIdTagsHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  json: v.partial(
    v.object({
      tags: v.pipe(
        v.array(v.string()),
        v.description('The new list of tags for the device.\n'),
        v.metadata({ examples: [['tag:foo', 'tag:bar']] }),
      ),
    }),
  ),
})

export const postDeviceDeviceIdKeyHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  json: v.object({
    keyExpiryDisabled: v.pipe(
      v.boolean(),
      v.description(
        "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
})

export const postDeviceDeviceIdIpHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  json: v.object({
    ipv4: v.pipe(
      v.string(),
      v.description('The new IPv4 address for the device.\n'),
      v.metadata({ examples: ['100.80.0.1'] }),
    ),
  }),
})

export const getDeviceDeviceIdAttributesHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  response: DevicePostureAttributesSchema,
})

export const postDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: v.object({ deviceId: v.string(), attributeKey: v.pipe(v.string(), v.maxCodePoints(128)) }),
  json: v.partial(
    v.object({
      value: v.pipe(
        v.union([v.string(), v.number(), v.boolean()]),
        v.description(
          'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
        ),
        v.metadata({ examples: ['my_value'] }),
      ),
      expiry: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
        ),
        v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
      ),
      comment: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description(
          'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
        ),
      ),
    }),
  ),
  response: DevicePostureAttributesSchema,
})

export const deleteDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: v.object({ deviceId: v.string(), attributeKey: v.pipe(v.string(), v.maxCodePoints(128)) }),
})

export const getDeviceDeviceIdDeviceInvitesHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  response: v.pipe(
    v.array(DeviceInviteSchema),
    v.metadata({
      examples: [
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
  param: v.object({ deviceId: v.string() }),
  json: v.array(
    v.partial(
      v.object({
        multiUse: v.pipe(
          v.boolean(),
          v.description(
            'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
          ),
          v.metadata({ examples: [false] }),
        ),
        allowExitNode: v.pipe(
          v.boolean(),
          v.description(
            'Whether the invited user can use the device as an exit node when it advertises as one.\n',
          ),
          v.metadata({ examples: [false] }),
        ),
        email: v.pipe(
          v.string(),
          v.description(
            "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
          ),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      }),
    ),
  ),
  response: v.pipe(
    v.array(DeviceInviteSchema),
    v.metadata({
      examples: [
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
  param: v.object({ userInviteId: v.string() }),
  response: UserInviteSchema,
})

export const deleteUserInvitesUserInviteIdHandler = defineHandler({
  param: v.object({ userInviteId: v.string() }),
})

export const postUserInvitesUserInviteIdResendHandler = defineHandler({
  param: v.object({ userInviteId: v.string() }),
})

export const getDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: v.object({ deviceInviteId: v.string() }),
  response: DeviceInviteSchema,
})

export const deleteDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: v.object({ deviceInviteId: v.string() }),
})

export const postDeviceInvitesDeviceInviteIdResendHandler = defineHandler({
  param: v.object({ deviceInviteId: v.string() }),
})

export const postDeviceInvitesAcceptHandler = defineHandler({
  json: v.object({
    invite: v.pipe(
      v.string(),
      v.description(
        'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
      ),
      v.metadata({ examples: ['https://login.tailscale.com/admin/invite/xxxxxx'] }),
    ),
  }),
  response: v.partial(
    v.object({
      device: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The `nodeId` for the device.\n'),
              v.metadata({ examples: ['12346'] }),
            ),
            os: v.pipe(
              v.string(),
              v.description('The operating system that the device is running.\n'),
              v.metadata({ examples: ['iOS'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the device.\n'),
              v.metadata({ examples: ['my-phone'] }),
            ),
            fqdn: v.pipe(
              v.string(),
              v.description(
                'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
              ),
              v.metadata({ examples: ['my-phone.something.ts.net'] }),
            ),
            ipv4: v.pipe(
              v.string(),
              v.description('The IPv4 address of the device.\n'),
              v.metadata({ examples: ['100.x.y.z'] }),
            ),
            ipv6: v.pipe(
              v.string(),
              v.description('The IPv6 address of the device.\n'),
              v.metadata({ examples: ['fd7a:115c:x::y:z'] }),
            ),
            includeExitNode: v.pipe(
              v.boolean(),
              v.description(
                'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('Information about the device being shared.\n'),
      ),
      sharer: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user who created the share invite.\n'),
              v.metadata({ examples: ['22012'] }),
            ),
            displayName: v.pipe(
              v.string(),
              v.description('The display name of the user who created the share invite.\n'),
              v.metadata({ examples: ['Some User'] }),
            ),
            loginName: v.pipe(
              v.string(),
              v.description('The email address of the user who created the share invite.\n'),
              v.metadata({ examples: ['someuser@example.com'] }),
            ),
            profilePicURL: v.pipe(
              v.string(),
              v.description('The profile pic URL for the user who created the share invite.\n'),
              v.metadata({ examples: [''] }),
            ),
          }),
        ),
        v.description('The user who create the device share invite.\n'),
      ),
      acceptedBy: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user who accepted the share invite.\n'),
              v.metadata({ examples: ['33233'] }),
            ),
            displayName: v.pipe(
              v.string(),
              v.description('The display name of the user who accepted the share invite.\n'),
              v.metadata({ examples: ['Another User'] }),
            ),
            loginName: v.pipe(
              v.string(),
              v.description('The email address of the user who accepted the share invite.\n'),
              v.metadata({ examples: ['anotheruser@example2.com'] }),
            ),
            profilePicURL: v.pipe(
              v.string(),
              v.description('The profile pic URL for the user who accepted the share invite.\n'),
              v.metadata({ examples: [''] }),
            ),
          }),
        ),
        v.description('The user accepting the device share invite.\n'),
      ),
    }),
  ),
})

export const getPostureIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['p56wQiqrn7mfDEVEL'] })) }),
  response: PostureIntegrationSchema,
})

export const deletePostureIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['p56wQiqrn7mfDEVEL'] })) }),
})

export const patchPostureIntegrationsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['p56wQiqrn7mfDEVEL'] })) }),
  json: PostureIntegrationSchema,
  response: PostureIntegrationSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: UserSchema,
})

export const postUsersUserIdRoleHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: v.partial(
    v.object({
      role: v.pipe(
        v.picklist([
          'owner',
          'member',
          'admin',
          'it-admin',
          'network-admin',
          'billing-admin',
          'auditor',
        ]),
        v.description(
          'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
        ),
        v.metadata({ examples: ['member'] }),
      ),
    }),
  ),
})

export const postUsersUserIdApproveHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postUsersUserIdSuspendHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postUsersUserIdRestoreHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const postUsersUserIdDeleteHandler = defineHandler({
  param: v.object({ userId: v.string() }),
})

export const getWebhooksEndpointIdHandler = defineHandler({
  param: v.object({ endpointId: v.string() }),
  response: WebhookSchema,
})

export const deleteWebhooksEndpointIdHandler = defineHandler({
  param: v.object({ endpointId: v.string() }),
})

export const patchWebhooksEndpointIdHandler = defineHandler({
  param: v.object({ endpointId: v.string() }),
  json: v.partial(v.object({ subscriptions: SubscriptionsSchema })),
  response: WebhookSchema,
})

export const postWebhooksEndpointIdTestHandler = defineHandler({
  param: v.object({ endpointId: v.string() }),
})

export const postWebhooksEndpointIdRotateHandler = defineHandler({
  param: v.object({ endpointId: v.string() }),
  response: WebhookSchema,
})

export const getOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: v.object({ organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })) }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: ListOrganizationTailnetsResponseSchema,
})

export const postOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: v.object({ organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })) }),
  json: CreateOrganizationTailnetRequestSchema,
  response: CreateOrganizationTailnetResponseSchema,
})
