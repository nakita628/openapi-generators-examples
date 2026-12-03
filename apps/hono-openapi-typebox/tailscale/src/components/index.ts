import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const DeviceSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of Tailscale IP addresses for the device,\nincluding both IPv4 (formatted as 100.x.y.z)\nand IPv6 (formatted as fd7a:115c:a1e0:a:b:c:d:e) addresses.\n',
        examples: [['100.87.74.78', 'fd7a:115c:a1e0:ac82:4843:ca90:697d:c36e']],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The legacy identifier for a device; you\ncan supply this value wherever {deviceId} is indicated in the\nendpoint. Note that although "id" is still accepted, "nodeId" is\npreferred.\n',
        examples: ['92960230385'],
      }),
    ),
    nodeId: Type.Optional(
      Type.String({
        description:
          'The preferred identifier for a device;\nsupply this value wherever {deviceId} is indicated in the endpoint.\n',
        examples: ['n292kg92CNTRL'],
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'The user who registered the node. For untagged nodes,\n this user is the device owner.\n',
        examples: ['amelie@example.com'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
        examples: ['pangolin.tailfe8c.ts.net'],
      }),
    ),
    hostname: Type.Optional(
      Type.String({
        description:
          'The machine name in the admin console.\nLearn more about machine names at https://tailscale.com/docs/concepts/machine-names.\n',
        examples: ['pangolin'],
      }),
    ),
    clientVersion: Type.Optional(
      Type.String({
        description:
          'The version of the Tailscale client\nsoftware; this is empty for external devices.\n',
        examples: ['v1.36.0'],
      }),
    ),
    updateAvailable: Type.Optional(
      Type.Boolean({
        description:
          "'true' if a Tailscale client version\nupgrade is available. This value is empty for external devices.\n",
        examples: [false],
      }),
    ),
    os: Type.Optional(
      Type.String({
        description: 'The operating system that the device is running.\n',
        examples: ['linux'],
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date on which the device was added\nto the tailnet; this is empty for external devices.\n',
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
    connectedToControl: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the device recently maintained a TCP connection to the Tailscale control server.\n',
        examples: [true],
      }),
    ),
    lastSeen: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the device was last connected to the Tailscale control server. Omitted if the device has never been online or `connectedToControl` is true.\n',
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
    keyExpiryDisabled: Type.Optional(
      Type.Boolean({
        description:
          "'true' if the keys for the device will not expire.\nLearn more at https://tailscale.com/docs/features/access-control/key-expiry.\n",
        examples: [false],
      }),
    ),
    expires: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The expiration date of the device's auth key.\nLearn more about key expiry at https://tailscale.com/docs/features/access-control/key-expiry.\n",
        examples: ['2023-05-30T04:44:05Z'],
      }),
    ),
    authorized: Type.Optional(
      Type.Boolean({
        description:
          "'true' if the device has been authorized to join the tailnet; otherwise, 'false'.\nLearn more about device authorization at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
        examples: [false],
      }),
    ),
    isExternal: Type.Optional(
      Type.Boolean({
        description:
          "'true', indicates that a device is not a member of the tailnet, but is shared in to the tailnet;\nif 'false', the device is a member of the tailnet.\nLearn more about node sharing at https://tailscale.com/docs/features/sharing.\n",
        examples: [false],
      }),
    ),
    multipleConnections: Type.Optional(
      Type.Boolean({
        description:
          "'true', indicates that multiple devices are currently connected using the same node key, which is usually a sign of node state being copied between machines.\nIf only one device is connected using this node's key, the field is omitted.\nIf the number of live connections goes back to 0 or 1, this field is also omitted, meaning it's not sticky. In case an attacker steals node state from a legitimate node, they can mask their activities by not connecting concurrently with the legitimate node.\n",
        examples: [true],
      }),
    ),
    machineKey: Type.Optional(
      Type.String({
        description:
          'For internal use and is not required for any API operations.\nThis value is empty for external devices.\n',
        examples: [''],
      }),
    ),
    nodeKey: Type.Optional(
      Type.String({
        description:
          'Mostly for internal use, required for select operations, such as adding a node to a locked tailnet.\nLearn about tailnet locks at https://tailscale.com/docs/features/tailnet-lock.\n',
        examples: ['nodekey:01234567890abcdef'],
      }),
    ),
    blocksIncomingConnections: Type.Optional(
      Type.Boolean({
        description:
          '\'true\' if the device is not allowed to accept any connections over Tailscale, including pings.\nLearn more in the "Allow incoming connections" section of https://tailscale.com/docs/features/client/manage-preferences.\n',
        examples: [false],
      }),
    ),
    enabledRoutes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The subnet routes for this device that have been approved by a tailnet admin.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
        examples: [['10.0.0.0/16', '192.168.1.0/24']],
      }),
    ),
    advertisedRoutes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The subnets this device requests to expose.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
        examples: [['10.0.0.0/16', '192.168.1.0/24']],
      }),
    ),
    clientConnectivity: Type.Optional(
      Type.Object(
        {
          endpoints: Type.Optional(
            Type.Array(Type.String(), {
              description: "Client's magicsock UDP IP:port endpoints (IPv4 or IPv6).\n",
              examples: [['199.9.14.201:59128', '192.68.0.21:59128']],
            }),
          ),
          mappingVariesByDestIP: Type.Optional(
            Type.Boolean({
              description: "'true' if the host's NAT mappings vary based on the destination IP.\n",
              examples: [false],
            }),
          ),
          latency: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                preferred: Type.Optional(
                  Type.Boolean({
                    description:
                      "'true' for the node's preferred DERP server for incoming traffic.\n",
                  }),
                ),
                latencyMs: Type.Optional(
                  Type.Number({ description: 'Current latency to DERP server.\n' }),
                ),
              }),
              {
                description: 'Map of DERP server locations and their current latency.',
                examples: [
                  {
                    Dallas: { latencyMs: 60.463043 },
                    'New York City': { preferred: true, latencyMs: 31.323811 },
                  },
                ],
              },
            ),
          ),
          clientSupports: Type.Optional(
            Type.Object(
              {
                hairPinning: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        'This information is no longer tracked and will always be null.\n',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                ipv6: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        "'true' if the device OS supports IPv6,\nregardless of whether IPv6 internet connectivity is available.\n",
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
                pcp: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description: "'true' if PCP port-mapping service exists on your router.\n",
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
                pmp: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        "'true' if NAT-PMP port-mapping service exists on your router.\n",
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
                udp: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        "'true' if UDP traffic is enabled on the current network;\nif 'false', Tailscale may be unable to make direct connections, and will rely on our DERP servers.\n",
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
                upnp: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description: "'true' if UPnP port-mapping service exists on your router.\n",
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Identifies features supported by the client.\n' },
            ),
          ),
        },
        {
          description:
            "clientConnectivity provides a report on the device's current physical network conditions.\n",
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
        },
      ),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Lets you assign an identity to a device that is separate from human users, and use it as part of an ACL to restrict access.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\nThis value is empty for external devices.\nLearn more about tags at https://tailscale.com/docs/features/tags.\n',
        examples: [['tag:golink']],
      }),
    ),
    tailnetLockError: Type.Optional(
      Type.String({
        description:
          'Indicates an issue with the tailnet lock node-key signature on this device.\nThis field is only populated when tailnet lock is enabled.\n',
        examples: [''],
      }),
    ),
    tailnetLockKey: Type.Optional(
      Type.String({
        description:
          "The node's tailnet lock key.\nEvery node generates a tailnet lock key (so the value will be present) even if tailnet lock is not enabled.\nLearn more about tailnet lock at https://tailscale.com/docs/features/tailnet-lock.\n",
        examples: [''],
      }),
    ),
    sshEnabled: Type.Optional(
      Type.Boolean({
        description:
          "'true' if Tailscale SSH is enabled on this device.\nLearn more about Tailscale SSH at https://tailscale.com/docs/features/tailscale-ssh.\n",
        examples: [false],
      }),
    ),
    postureIdentity: Type.Optional(
      Type.Object(
        {
          serialNumbers: Type.Optional(Type.Array(Type.String(), { examples: [['CP74LFQJXM']] })),
          disabled: Type.Optional(Type.Boolean()),
        },
        {
          description:
            'Contains extra identifiers from the device when the tailnet it is connected to has device posture identification collection enabled.\nIf the device has not opted-in to posture identification collection, this will contain {"disabled": true}.\nLearn more about posture identity at https://tailscale.com/docs/features/access-control/device-management/how-to/manage-identity.\n',
          examples: [{ serialNumbers: ['CP74LFQJXM'] }],
        },
      ),
    ),
    postureStatus: Type.Optional(
      Type.Object(
        {
          passing: Type.Optional(
            Type.Boolean({ description: 'Reports whether the device is passing this posture.' }),
          ),
          impacting: Type.Optional(
            Type.Boolean({
              description:
                'Whether the status of this posture affects the connectivity of the device.',
            }),
          ),
          failingAssertions: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of posture assertions the device is failing. Empty if the device is passing.',
            }),
          ),
        },
        { description: 'Reports the status of a single posture for a device.\n' },
      ),
    ),
    isEphemeral: Type.Optional(
      Type.Boolean({
        description:
          "'true' if the device is ephemeral.\nLearn more about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n",
        examples: [false],
      }),
    ),
    distro: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              description: 'The operating system distribution that the device is running.\n',
              examples: ['ubuntu'],
            }),
          ),
          version: Type.Optional(
            Type.String({
              description:
                'The operating system distribution version that the device is running.\n',
              examples: ['25.04'],
            }),
          ),
          codeName: Type.Optional(
            Type.String({
              description:
                'The operating system distribution code name that the device is running.\n',
              examples: ['Plucky Puffin'],
            }),
          ),
        },
        {
          description:
            'distro provides details of the operating system distribution, if available.\n',
          examples: [{ name: 'ubuntu', version: '25.04', codeName: 'Plucky Puffin' }],
        },
      ),
    ),
  },
  {
    ref: 'Device',
    description:
      'A Tailscale device (sometimes referred to as *node* or *machine*), is any computer or mobile device that joins a tailnet.\n\nEach device has a unique ID (`nodeId` in the schema below) that is used to identify the device in API calls.\nThis ID can be found by going to the [Machines](https://login.tailscale.com/admin/machines) page in the admin console,\nselecting the relevant device, then finding the ID in the Machine Details section.\nYou can also [list all devices](#tag/devices/get/tailnet/{tailnet}/devices) in the tailnet to get their `nodeId` values.\n',
  },
)

export type Device = Static<typeof DeviceSchema>

export const ErrorSchema = Type.Object({ message: Type.String() }, { ref: 'Error' })

export type Error = Static<typeof ErrorSchema>

export const DeviceRoutesSchema = Type.Object(
  {
    advertisedRoutes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The subnets this device requests to expose.\n',
        examples: [['10.0.0.0/16', '192.168.1.0/24']],
      }),
    ),
    enabledRoutes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The subnet routes for this device that have been approved by a tailnet admin.\n',
        examples: [['10.0.0.0/16', '192.168.1.0/24']],
      }),
    ),
  },
  { ref: 'DeviceRoutes' },
)

export type DeviceRoutes = Static<typeof DeviceRoutesSchema>

export const DevicePostureAttributesSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Number(), Type.Boolean()]), {
        description:
          'Contains all the posture attributes assigned to a node.\nAttribute values can be strings, numbers or booleans.\n',
      }),
    ),
    expiries: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          format: 'date-time',
          description: 'Expiry time for a given posture attribute.',
          examples: ['2022-12-01T05:23:30Z'],
        }),
        { description: 'Contains the expiry time for each posture attribute, if set.\n' },
      ),
    ),
  },
  {
    ref: 'DevicePostureAttributes',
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
  },
)

export type DevicePostureAttributes = Static<typeof DevicePostureAttributesSchema>

export const DeviceInviteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the invite.\nSupply this value wherever {deviceInviteId} is indicated in the endpoint.\n',
        examples: ['12346'],
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time of the invite.\n',
        examples: ['2024-04-03T21:38:49.333829261Z'],
      }),
    ),
    tailnetId: Type.Optional(
      Type.Integer({
        description: 'The ID of the tailnet to which the shared device belongs.\n',
        examples: [59954],
      }),
    ),
    deviceId: Type.Optional(
      Type.Integer({ description: 'The ID of the device being shared.\n', examples: [11055] }),
    ),
    sharerId: Type.Optional(
      Type.Integer({
        description: 'The ID of the user who created the share invite.\n',
        examples: [22012],
      }),
    ),
    multiUse: Type.Optional(
      Type.Boolean({
        description: 'Specifies whether this device invite can be accepted\nmore than once.\n',
        examples: [false],
      }),
    ),
    allowExitNode: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
        examples: [false],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
        examples: ['user@example.com'],
      }),
    ),
    lastEmailSentAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
        examples: ['2024-04-03T21:38:49.333829261Z'],
      }),
    ),
    inviteUrl: Type.Optional(
      Type.String({
        description:
          'The link to accept the invite.\nAnyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n',
        examples: ['https://login.tailscale.com/admin/invite/<code>'],
      }),
    ),
    accepted: Type.Optional(
      Type.Boolean({
        description: '`true` when the share invite has been accepted.\n',
        examples: [false],
      }),
    ),
    acceptedBy: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.Integer({
              description: 'The ID of the user who accepted the share invite.\n',
              examples: [33223],
            }),
          ),
          loginName: Type.Optional(
            Type.String({
              description: 'The login name of the user who accepted the share invite.\n',
              examples: ['someone@example.com'],
            }),
          ),
          profilePicUrl: Type.Optional(
            Type.String({
              description: 'The profile pic URL for the user who accepted the share invite.\n',
              examples: [''],
            }),
          ),
        },
        {
          description:
            'Set when the invite has been accepted.\nIt holds information about the user who accepted the share invite.\n',
        },
      ),
    ),
  },
  {
    ref: 'DeviceInvite',
    description:
      "A device invite is an invitation that shares a device with an external\nuser (a user not in the device's tailnet).\n\nEach device invite has a unique ID that is used to identify the invite\nin API calls. You can find all device invite IDs for a particular device\nby [listing all device invites](#tag/deviceinvites/POST/device/{deviceId}/device-invites)\nfor a device.\n",
  },
)

export type DeviceInvite = Static<typeof DeviceInviteSchema>

export const UserInviteSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier for the invite.\nSupply this value wherever `userInviteId` is indicated in the endpoint.\n',
      examples: ['12346'],
    }),
    role: Type.Union(
      [
        Type.Literal('member'),
        Type.Literal('admin'),
        Type.Literal('it-admin'),
        Type.Literal('network-admin'),
        Type.Literal('billing-admin'),
        Type.Literal('auditor'),
      ],
      {
        description:
          'The tailnet user role to assign to the invited user upon accepting the invite.\n',
        examples: ['admin'],
      },
    ),
    tailnetId: Type.Integer({
      description: 'The ID of the tailnet to which the user was invited.\n',
      examples: [59954],
    }),
    inviterId: Type.Integer({
      description: 'The ID of the user who created the invite.\n',
      examples: [22012],
    }),
    email: Type.Optional(
      Type.String({
        description:
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
        examples: ['user@example.com'],
      }),
    ),
    lastEmailSentAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
        examples: ['2024-04-03T21:38:49.333829261Z'],
      }),
    ),
    inviteUrl: Type.Optional(
      Type.String({
        description:
          "Included when `email` is not part of the tailnet's domain,\nor when `email` is empty. It is the link to accept the invite.\n\nWhen included, anyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n\nWhen `email` is part of the tailnet's domain (has the same @domain.com\nsuffix as the tailnet), the user can join the tailnet automatically by\nlogging in with their domain email at https://login.tailscale.com/start.\nThey'll be assigned the specified `role` upon signing in for the first\ntime.\n",
        examples: ['https://login.tailscale.com/admin/invite/<code>'],
      }),
    ),
  },
  {
    ref: 'UserInvite',
    description:
      'A user invite is an active invitation that lets a user join a tailnet\nwith a preassigned [user role](https://tailscale.com/docs/reference/user-roles).\n\nEach user invite has a unique ID that is used to identify the invite\nin API calls. You can find all user invite IDs for a particular tailnet\nby [listing user invites](#tag/userinvites/get/tailnet/{tailnet}/user-invites).\n',
  },
)

export type UserInvite = Static<typeof UserInviteSchema>

export const ConfigurationAuditLogSchema = Type.Object(
  {
    eventTime: Type.String({
      description: 'Timestamp of the audit log event, in RFC 3339 format.',
      examples: ['2024-06-06T15:25:26.583893Z'],
    }),
    type: Type.Literal('CONFIG', { description: 'The type of log (always "CONFIG").' }),
    deferredAt: Type.Optional(
      Type.String({
        description:
          'Timestamp recording the time that the audit log rate limiter enqueued the record to be logged at a future time, in RFC 3339 format.',
        examples: ['0001-01-01T00:00:00Z'],
      }),
    ),
    eventGroupID: Type.String({
      description:
        'Identifier assigned to one or more audit log events, all of which are the result of a single operation.',
      examples: ['0378d8f57300d172ef7ae3826e097ef0'],
    }),
    origin: Type.Union(
      [
        Type.Literal('ADMIN_CONSOLE'),
        Type.Literal('CONFIG_API'),
        Type.Literal('CONTROL'),
        Type.Literal('IDENTITY_PROVIDER'),
        Type.Literal('NODE'),
        Type.Literal('SUPPORT_REQUEST'),
        Type.Literal('STRIPE'),
        Type.Literal('SECURITY_NOTIFICATION'),
        Type.Literal('LEGAL_NOTIFICATION'),
        Type.Literal('BORDER0_API'),
      ],
      {
        description:
          'The initiator of the action that generated the event, typically an API or user interface, like the Tailscale admin panel.',
        examples: ['ADMIN_CONSOLE'],
      },
    ),
    actor: Type.Object(
      {
        id: Type.Optional(
          Type.String({
            description: 'The ID (user ID or node ID) of the actor.',
            examples: ['uZKk3KSfrH11DEVEL'],
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('USER'),
              Type.Literal('NODE'),
              Type.Literal('AUTOMATED_WORKER'),
              Type.Literal('OAUTH_CLIENT'),
              Type.Literal('SCIM'),
              Type.Literal('MULLVAD'),
              Type.Literal('LOGSTREAM'),
              Type.Literal('SECRET_SCANNER'),
              Type.Literal('PAM_CONNECTOR'),
              Type.Literal('PAM_SERVICE_ACCOUNT'),
            ],
            { description: 'The entity type of the actor.', examples: ['USER'] },
          ),
        ),
        loginName: Type.Optional(
          Type.String({
            description: 'The login name of the actor at time of the action.',
            examples: ['lion.dahlia.armadillo@example.com'],
          }),
        ),
        displayName: Type.Optional(
          Type.String({ description: 'The display name of the actor at time of the action.' }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Indicates the tags owning a node. Its value is only set if `type` is `NODE`.',
            examples: [['server', 'datacenter1']],
          }),
        ),
      },
      { description: 'The person who caused the action related to this event.' },
    ),
    target: Type.Object(
      {
        id: Type.Optional(
          Type.String({
            description: 'The unique ID (user id, tailnet SID, or node id) of the target.',
            examples: ['nBLYviWLGB21DEVEL'],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Name of the entity at time of the action.',
            examples: ['silver-robin-horse-albatross-armadillo.taile18a.ts.net'],
          }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('TAILNET'),
              Type.Literal('USER'),
              Type.Literal('GROUP'),
              Type.Literal('NODE'),
              Type.Literal('API_KEY'),
              Type.Literal('INVITE'),
              Type.Literal('SHARE'),
              Type.Literal('BILLING'),
              Type.Literal('ADMIN_CONSOLE'),
              Type.Literal('WEB_INTERFACE'),
              Type.Literal('WEBHOOK_ENDPOINT'),
              Type.Literal('FAILED_REQUEST'),
            ],
            { description: 'The entity type of Target.', examples: ['NODE'] },
          ),
        ),
        isEphemeral: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether the target is ephemeral. Its value should only be set if `type` is `NODE``.',
            examples: [true],
          }),
        ),
        property: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACL'),
              Type.Literal('ACL_TAGS'),
              Type.Literal('ACCOUNT_EMAIL'),
              Type.Literal('ADDRESS'),
              Type.Literal('ALLOWED_IPS'),
              Type.Literal('AUTO_APPROVED_ROUTES'),
              Type.Literal('ATTRIBUTES'),
              Type.Literal('BILLING_OWNER'),
              Type.Literal('COLLECT_SERVICES'),
              Type.Literal('COLLECT_POSTURE_IDENTITY'),
              Type.Literal('MULLVAD_VPN'),
              Type.Literal('DNS_CONFIG'),
              Type.Literal('EMAIL'),
              Type.Literal('EXIT_NODE'),
              Type.Literal('FEATURE'),
              Type.Literal('FILE_SHARING'),
              Type.Literal('HTTPS'),
              Type.Literal('KEY_EXPIRY_TIME'),
              Type.Literal('KEY_EXPIRY'),
              Type.Literal('LOG_EXIT_FLOWS'),
              Type.Literal('LOGSTREAM_ENDPOINT'),
              Type.Literal('MAGIC_DNS'),
              Type.Literal('MACHINE_AUTH_NEEDED'),
              Type.Literal('MACHINE_APPROVAL_NEEDED'),
              Type.Literal('USER_APPROVAL_REQUIRED'),
              Type.Literal('MACHINE_NAME'),
              Type.Literal('MAX_KEY_DURATION'),
              Type.Literal('NETWORK_FLOW_LOGGING'),
              Type.Literal('GEOSTEERING'),
              Type.Literal('NODE_SHARE'),
              Type.Literal('TAILNET_INVITE'),
              Type.Literal('PAYMENT_INFO'),
              Type.Literal('POSTURE_IDENTITY'),
              Type.Literal('POSTURE_INTEGRATION'),
              Type.Literal('USER_ROLE'),
              Type.Literal('SCIM'),
              Type.Literal('SECURITY_EMAIL'),
              Type.Literal('STRIPE_CUSTOMER_ID'),
              Type.Literal('SUBSCRIPTION'),
              Type.Literal('SUBSCRIBED_EVENTS'),
              Type.Literal('SUPPORT_EMAIL'),
              Type.Literal('SECRET'),
              Type.Literal('TCD'),
              Type.Literal('TKA'),
              Type.Literal('AUTH_PROVIDER'),
              Type.Literal('ROUTE_SELECTION'),
            ],
            {
              description:
                "The property name on this target which was updated by the event. When empty, the event didn't update any fields on this target.",
              examples: ['ALLOWED_IPS'],
            },
          ),
        ),
      },
      { description: "The object of this event's action." },
    ),
    action: Type.Union(
      [
        Type.Literal('LOGIN'),
        Type.Literal('LOGOUT'),
        Type.Literal('CREATE'),
        Type.Literal('UPDATE'),
        Type.Literal('DELETE'),
        Type.Literal('CANCEL'),
        Type.Literal('REVOKE'),
        Type.Literal('APPROVE'),
        Type.Literal('SUSPEND'),
        Type.Literal('RESTORE'),
        Type.Literal('ENABLE'),
        Type.Literal('DISABLE'),
        Type.Literal('ACCEPT'),
        Type.Literal('EXPIRED'),
        Type.Literal('PUSH_USER'),
        Type.Literal('PUSH_GROUP'),
        Type.Literal('VERIFY'),
        Type.Literal('JOIN_WAITLIST'),
        Type.Literal('INVITE'),
        Type.Literal('JOIN'),
        Type.Literal('LEAVE'),
        Type.Literal('RESEND'),
        Type.Literal('MIGRATE_AUTH_PROVIDER'),
      ],
      { description: 'The type of change attempted against the `target`.', examples: ['CREATE'] },
    ),
    old: Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Number(),
          Type.Integer(),
          Type.Boolean(),
          Type.Array(Type.Any()),
          Type.Object({}),
        ],
        { description: 'The value of `target.property`` prior to the event.' },
      ),
    ),
    new: Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Number(),
          Type.Integer(),
          Type.Boolean(),
          Type.Array(Type.Any()),
          Type.Object({}),
        ],
        { description: 'The value of `target.property` after the event.' },
      ),
    ),
    actionDetails: Type.Optional(
      Type.String({
        description:
          'Additional information about the event, such as a client-provided reason, if it exists.',
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Provided when the configuration change failed to be completed. It is a user-presentable reason for the failure.',
      }),
    ),
  },
  {
    ref: 'ConfigurationAuditLog',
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
  },
)

export type ConfigurationAuditLog = Static<typeof ConfigurationAuditLogSchema>

export const ConnectionCountsSchema = Type.Object(
  {
    proto: Type.Optional(
      Type.Union(
        [
          Type.Literal('ah'),
          Type.Literal('dccp'),
          Type.Literal('egp'),
          Type.Literal('esp'),
          Type.Literal('gre'),
          Type.Literal('icmp'),
          Type.Literal('igmp'),
          Type.Literal('igp'),
          Type.Literal('ipv4'),
          Type.Literal('ipv6-icmp'),
          Type.Literal('sctp'),
          Type.Literal('tcp'),
          Type.Literal('udp'),
        ],
        { description: 'IP protocol name (or number if no name used).', examples: ['ipv4'] },
      ),
    ),
    src: Type.Optional(
      Type.String({ description: 'Source addr:port.', examples: ['108.86.185.125:52343'] }),
    ),
    dst: Type.Optional(
      Type.String({ description: 'Destination addr:port.', examples: ['108.86.185.126:443'] }),
    ),
    txPkts: Type.Optional(Type.Integer({ description: 'Number of packets sent.', examples: [10] })),
    txBytes: Type.Optional(
      Type.Integer({ description: 'Number of bytes sent.', examples: [1000] }),
    ),
    rxPkts: Type.Optional(
      Type.Integer({ description: 'Number of packets received.', examples: [10] }),
    ),
    rxBytes: Type.Optional(
      Type.Integer({ description: 'Number of bytes received.', examples: [1000] }),
    ),
  },
  { ref: 'ConnectionCounts' },
)

export type ConnectionCounts = Static<typeof ConnectionCountsSchema>

export const NetworkFlowLogSchema = Type.Object(
  {
    logged: Type.Optional(
      Type.String({
        description: 'Timestamp of the flow log, in RFC 3339 format.',
        examples: ['2024-06-06T15:27:26.583893Z'],
      }),
    ),
    nodeId: Type.Optional(
      Type.String({ description: 'Identifier of the node.', examples: ['nBLYviWLGB21DEVEL'] }),
    ),
    start: Type.Optional(
      Type.String({
        description: 'Time at which flow started, in RFC 3339 format.',
        examples: ['2024-06-06T15:25:26.583893Z'],
      }),
    ),
    end: Type.Optional(
      Type.String({
        description: 'Time at which flow ended, in RFC 3339 format.',
        examples: ['2024-06-06T15:26:26.583893Z'],
      }),
    ),
    virtualTraffic: Type.Optional(Type.Array(ConnectionCountsSchema)),
    subnetTraffic: Type.Optional(Type.Array(ConnectionCountsSchema)),
    exitTraffic: Type.Optional(Type.Array(ConnectionCountsSchema)),
    physicalTraffic: Type.Optional(Type.Array(ConnectionCountsSchema)),
  },
  {
    ref: 'NetworkFlowLog',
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
  },
)

export type NetworkFlowLog = Static<typeof NetworkFlowLogSchema>

export const LogTypeSchema = Type.Union([Type.Literal('configuration'), Type.Literal('network')], {
  ref: 'LogType',
  description: 'The type of log for logging endpoints.\n',
  examples: ['configuration'],
})

export type LogType = Static<typeof LogTypeSchema>

export const LogstreamEndpointPublishingStatusSchema = Type.Object(
  {
    lastActivity: Type.String({
      description: 'Timestamp of the most recent publishing activity, in RFC 3339 format.',
      examples: ['2024-06-10T15:42:13.984555636Z'],
    }),
    lastError: Type.String({
      description: 'The most recent error (if any).',
      examples: ['Something went wrong.'],
    }),
    maxBodySize: Type.Integer({
      description: 'The size of the largest single request body.',
      examples: [524288],
    }),
    numBytesSent: Type.Integer({
      description: 'Total bytes published across all requests.',
      examples: [17238983],
    }),
    numEntriesSent: Type.Integer({
      description: 'The total number of entries published.',
      examples: [8363],
    }),
    numSpoofedEntries: Type.Integer({
      description:
        'The number of spoofed entries published. A spoofed entry is one that failed to validate because we did not see receive a matching flow log from the other side of the connection.',
      examples: [0],
    }),
    numTotalRequests: Type.Integer({
      description: 'The total number of requests made to the streaming endpoint.',
      examples: [10610],
    }),
    numFailedRequests: Type.Integer({
      description: 'The total number of requests to the streaming endpoint that have failed.',
      examples: [5434],
    }),
    rateBytesSent: Type.Number({
      description:
        'The exponentially weighted moving average rate at which data is being streamed to the endpoint, in bytes per second.',
      examples: [3.524073767296142],
    }),
    rateEntriesSent: Type.Number({
      description:
        'The exponentially weighted moving average rate at which entries are being sent to the endpoint, in entries per second.',
      examples: [0.008564949767446907],
    }),
    rateTotalRequests: Type.Number({
      description:
        'The exponentially weighted moving average rate at which requests are being made to the endpoint, in requests per second.',
      examples: [0.0037038341100629453],
    }),
    rateFailedRequests: Type.Number({
      description:
        'The exponentially weighted moving average rate at which requests are failing, in requests per second.',
      examples: [4.1431119220540763e-157],
    }),
  },
  {
    ref: 'LogstreamEndpointPublishingStatus',
    description: 'Latest status of log stream publishing for a specific type of log.',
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
  },
)

export type LogstreamEndpointPublishingStatus = Static<
  typeof LogstreamEndpointPublishingStatusSchema
>

export const LogstreamEndpointConfigurationSchema = Type.Object(
  {
    logType: Type.Optional(LogTypeSchema),
    destinationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('splunk'),
          Type.Literal('elastic'),
          Type.Literal('panther'),
          Type.Literal('cribl'),
          Type.Literal('crowdstrike'),
          Type.Literal('datadog'),
          Type.Literal('axiom'),
          Type.Literal('s3'),
        ],
        {
          description: 'The type of system to which logs are being streamed.',
          examples: ['elastic'],
        },
      ),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
        examples: ['http://100.71.134.73:80/config-log-datastream'],
      }),
    ),
    user: Type.Optional(
      Type.String({
        description: 'The username with which log streams to this endpoint are authenticated.',
        examples: ['myusername'],
      }),
    ),
    uploadPeriodMinutes: Type.Optional(
      Type.Integer({
        maximum: 1440,
        description:
          'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
        examples: [5],
      }),
    ),
    compressionFormat: Type.Optional(
      Type.Union([Type.Literal('zstd'), Type.Literal('gzip'), Type.Literal('none')], {
        description:
          'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
        examples: ['zstd'],
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'The token/password with which log streams to this endpoint should be authenticated.',
        examples: ['mytoken'],
        writeOnly: true,
      }),
    ),
    s3Bucket: Type.Optional(
      Type.String({
        description: 'The S3 bucket name. Required if the destinationType is `s3`.',
        examples: ['mycompany-mybucket'],
      }),
    ),
    s3Region: Type.Optional(
      Type.String({
        description:
          'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
        examples: ['us-east-1'],
      }),
    ),
    s3KeyPrefix: Type.Optional(
      Type.String({
        description: 'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
      }),
    ),
    s3AuthenticationType: Type.Optional(
      Type.Union([Type.Literal('accesskey'), Type.Literal('rolearn')], {
        description:
          'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
      }),
    ),
    s3AccessKeyId: Type.Optional(
      Type.String({
        description:
          'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
      }),
    ),
    s3SecretAccessKey: Type.Optional(
      Type.String({
        description:
          'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
        writeOnly: true,
      }),
    ),
    s3RoleArn: Type.Optional(
      Type.String({
        description:
          'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
      }),
    ),
    s3ExternalId: Type.Optional(
      Type.String({
        description:
          'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
        readOnly: true,
      }),
    ),
    gcsBucket: Type.Optional(
      Type.String({
        description: 'The GCS bucket name. Required if the destinationType is `gcs`.',
      }),
    ),
    gcsKeyPrefix: Type.Optional(
      Type.String({ description: 'An optional GCS key prefix to append to the GCS bucket name.' }),
    ),
    gcsScopes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The GCS scopes needed to be able to write to the GCS bucket.',
      }),
    ),
    gcsCredentials: Type.Optional(
      Type.String({
        description:
          'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
      }),
    ),
  },
  {
    ref: 'LogstreamEndpointConfiguration',
    description: 'The current configuration of a log streaming endpoint.',
    examples: [
      {
        logType: 'configuration',
        destinationType: 'elastic',
        url: 'http://100.71.134.73:80/config-log-datastream',
        user: 'myusername',
      },
    ],
  },
)

export type LogstreamEndpointConfiguration = Static<typeof LogstreamEndpointConfigurationSchema>

export const AwsExternalIdSchema = Type.Object(
  {
    externalId: Type.Optional(
      Type.String({
        description:
          'The external id that Tailscale will supply to AWS when authenticating using role-based authentication.',
        examples: ['60fe9ce7-7791-4ab3-ab34-4294f5972725'],
      }),
    ),
    tailscaleAwsAccountId: Type.Optional(
      Type.String({
        description:
          'The AWS account id that Tailscale will supply to AWS when authenticating using role-based authentication.',
        examples: ['001234567890'],
      }),
    ),
  },
  {
    ref: 'AwsExternalId',
    description: 'An external ID for use in authenticating to AWS using role-based authentication.',
    examples: [
      { externalId: '60fe9ce7-7791-4ab3-ab34-4294f5972725', tailscaleAwsAccountId: '001234567890' },
    ],
  },
)

export type AwsExternalId = Static<typeof AwsExternalIdSchema>

export const DnsPreferencesSchema = Type.Object(
  {
    magicDNS: Type.Boolean({
      description: 'Whether MagicDNS is active for this tailnet.\n',
      examples: [true],
    }),
  },
  { ref: 'DnsPreferences' },
)

export type DnsPreferences = Static<typeof DnsPreferencesSchema>

export const DnsSearchPathsSchema = Type.Object(
  {
    searchPaths: Type.Array(Type.String(), {
      description: 'The search domains for the given tailnet.\n',
      examples: [['user1.example.com', 'user2.example.com']],
    }),
  },
  { ref: 'DnsSearchPaths' },
)

export type DnsSearchPaths = Static<typeof DnsSearchPathsSchema>

export const SplitDnsSchema = Type.Record(
  Type.String(),
  Type.Union([Type.Array(Type.String()), Type.Null()]),
  {
    ref: 'SplitDns',
    description: 'Map of domain names to lists of nameservers or to `null`.\n',
    examples: [{ 'example.com': ['1.1.1.1', '1.2.3.4'], 'other.com': ['2.2.2.2'] }],
  },
)

export type SplitDns = Static<typeof SplitDnsSchema>

export const DnsConfigurationResolverSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'IPv4 or IPv6 address of the DNS resolver.\n',
        examples: ['1.1.1.1'],
      }),
    ),
    useWithExitNode: Type.Optional(
      Type.Boolean({
        description:
          'If true, this resolver should still be used when a device is configured to use a Tailscale exit node. Requires Tailscale v1.88.1 or later.\n',
        examples: [true],
      }),
    ),
  },
  { ref: 'DnsConfigurationResolver' },
)

export type DnsConfigurationResolver = Static<typeof DnsConfigurationResolverSchema>

export const DnsConfigurationPreferencesSchema = Type.Object(
  {
    overrideLocalDNS: Type.Optional(
      Type.Boolean({
        description:
          'If true, resolvers in `nameservers` override the local OS DNS configuration; if false, local resolvers are used.\n',
        examples: [true],
      }),
    ),
    magicDNS: Type.Optional(
      Type.Boolean({
        description: 'Whether MagicDNS is enabled for this tailnet.\n',
        examples: [true],
      }),
    ),
  },
  { ref: 'DnsConfigurationPreferences' },
)

export type DnsConfigurationPreferences = Static<typeof DnsConfigurationPreferencesSchema>

export const DnsConfigurationSchema = Type.Object(
  {
    nameservers: Type.Optional(
      Type.Array(DnsConfigurationResolverSchema, {
        description:
          'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
        examples: [
          [
            { address: '8.8.8.8', useWithExitNode: true },
            { address: '1.1.1.1', useWithExitNode: false },
          ],
        ],
      }),
    ),
    splitDNS: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Union([Type.Array(DnsConfigurationResolverSchema), Type.Null()]),
        {
          description:
            'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
          examples: [
            {
              'corp.example.com': [
                { address: '10.0.0.53', useWithExitNode: true },
                { address: '10.0.1.53', useWithExitNode: true },
              ],
              'other.internal': [{ address: '10.0.2.53', useWithExitNode: false }],
            },
          ],
        },
      ),
    ),
    searchPaths: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Search domain paths to apply.\n',
        examples: [['user1.example.com', 'user2.example.com']],
      }),
    ),
    preferences: Type.Optional(DnsConfigurationPreferencesSchema),
  },
  { ref: 'DnsConfiguration' },
)

export type DnsConfiguration = Static<typeof DnsConfigurationSchema>

export const KeyCapabilitiesSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Object(
        {
          create: Type.Optional(
            Type.Object(
              {
                reusable: Type.Optional(
                  Type.Boolean({
                    description:
                      'reusable for auth keys only; reusable auth keys can be used multiple times to register different devices.\nLearn more about reusable auth keys at https://tailscale.com/docs/features/access-control/auth-keys#types-of-auth-keys.\n',
                    examples: [true],
                  }),
                ),
                ephemeral: Type.Optional(
                  Type.Boolean({
                    description:
                      'ephemeral for auth keys only; ephemeral keys are used to connect and then clean up short-lived devices.\nLearn about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n',
                    examples: [false],
                  }),
                ),
                preauthorized: Type.Optional(
                  Type.Boolean({
                    description:
                      "preauthorized for auth keys only; these are also referred to as \"pre-approved\" keys. 'true' means that devices\nregistered with this key won't require additional approval from a tailnet admin.\nLearn about device approval at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
                    examples: [true],
                  }),
                ),
                tags: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "tags are the tags that will be set on devices registered with this key.\nLearn about tags at https://tailscale.com/docs/features/tags.\n\nWhether tags are required or optional depends on the owner of the auth key:\n- When creating an auth key owned by the tailnet (using OAuth), it must have tags. The auth tags specified for that new auth key must exactly match the tags that are on the OAuth client used to create that auth key (or they must be tags that are owned by the tags that are on the OAuth client used to create the auth key).\n- When creating an auth key owned by a user (using a user's access token), tags are optional.\n",
                    examples: [['tag:example']],
                  }),
                ),
                nodeAttributes: Type.Optional(
                  Type.Record(
                    Type.String(),
                    Type.Union([Type.String(), Type.Integer(), Type.Boolean()]),
                    {
                      description:
                        'nodeAttributes are custom device posture attributes that will be set on devices registered with this key.\nAttribute keys must be in the `custom:` namespace, and values must be strings, integers, or booleans.\nAt most 100 attributes may be set.\nLearn about device posture attributes at https://tailscale.com/docs/features/device-posture.\n\nCreating an auth key with node attributes requires permission to write device posture attributes.\n',
                      examples: [{ 'custom:environment': 'production', 'custom:rack': 12 }],
                    },
                  ),
                ),
              },
              { description: "`create` specifies the key's permissions when creating devices.\n" },
            ),
          ),
        },
        {
          description:
            "`devices` specifies the key's permissions over devices.\nThis field is only populated for auth keys.\n",
        },
      ),
    ),
  },
  {
    ref: 'KeyCapabilities',
    description: '`capabilities` is a mapping of resources to permissible actions.\n',
  },
)

export type KeyCapabilities = Static<typeof KeyCapabilitiesSchema>

export const KeySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['k123456CNTRL'] })),
    key: Type.Optional(
      Type.String({
        description: 'The secret key material (only populated at creation time).',
        examples: ['tskey-auth-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'],
      }),
    ),
    keyType: Type.Optional(
      Type.Union(
        [
          Type.Literal('auth'),
          Type.Literal('client'),
          Type.Literal('api'),
          Type.Literal('federated'),
        ],
        {
          description:
            'The type of key. Can be one of "auth", "client", "federated", or "api".\n- "auth" refers to machine auth keys.\n- "client" refers to OAuth clients.\n- "federated" refers to federated identities.\n- "api" refers to personal API access tokens or tokens generated using an OAuth client or federated identity.\n',
          examples: ['auth'],
        },
      ),
    ),
    expirySeconds: Type.Optional(
      Type.Integer({
        description: 'Duration in seconds until the key expires.\nOnly applies to auth keys.\n',
        examples: [7776000],
      }),
    ),
    created: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-12-09T23:22:39Z'] }),
    ),
    updated: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2021-12-09T23:22:39Z'] }),
    ),
    expires: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-03-09T23:22:39Z'] }),
    ),
    revoked: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2022-03-12T23:22:39Z'] }),
    ),
    capabilities: Type.Optional(KeyCapabilitiesSchema),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of scopes granted to the key.\n\nOnly applies to OAuth clients, API access tokens, and federated identities.\n',
        examples: [['all:read']],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of tags associated to the trust credential. \nAuth keys created with this client must have these exact tags, or tags owned by the client\'s tags. \nMandatory if the scopes include "devices:core" or "auth_keys". \n\nOnly applies to OAuth clients and federated identities.\n',
        examples: [['tag:example']],
      }),
    ),
    description: Type.Optional(Type.String({ examples: ['dev access'] })),
    invalid: Type.Optional(
      Type.Boolean({
        description:
          'Response for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
        examples: [false],
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          'ID of the user who created this key, empty for keys created by trust credentials.\n',
        examples: ['uscwcTtzzo11DEVEL'],
      }),
    ),
    audience: Type.Optional(
      Type.String({
        description:
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
        examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
      }),
    ),
    issuer: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
        examples: ['https://example.com'],
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nThis pattern can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: ['my-example-subject-*'],
      }),
    ),
    customClaimRules: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: [
          { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
        ],
      }),
    ),
  },
  { ref: 'Key', description: 'An API access token or Auth Key.\n' },
)

export type Key = Static<typeof KeySchema>

export const PostureIntegrationSchema = Type.Object(
  {
    provider: Type.Optional(
      Type.Union(
        [
          Type.Literal('falcon'),
          Type.Literal('intune'),
          Type.Literal('jamfpro'),
          Type.Literal('kandji'),
          Type.Literal('kolide'),
          Type.Literal('sentinelone'),
        ],
        {
          description:
            'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
          examples: ['falcon'],
        },
      ),
    ),
    cloudId: Type.Optional(
      Type.String({
        description:
          "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
        examples: ['us-1'],
      }),
    ),
    clientId: Type.Optional(
      Type.String({
        description:
          "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
        examples: ['us-1'],
      }),
    ),
    tenantId: Type.Optional(
      Type.String({
        description:
          'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
        examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'],
      }),
    ),
    clientSecret: Type.Optional(
      Type.String({
        description:
          'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
        examples: ['as32598d#@%asdf'],
        writeOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'A unique identifier for the integration (generated by the system).',
        examples: ['pcBEPQVMpki7DEVEL'],
        readOnly: true,
      }),
    ),
    configUpdated: Type.Optional(
      Type.String({
        description:
          'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
        examples: ['2024-06-18T13:43:43.239839Z'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.Object(
        {
          lastSync: Type.Optional(
            Type.String({
              description:
                'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
              examples: ['2024-06-18T08:44:33.872282-05:00'],
            }),
          ),
          error: Type.Optional(
            Type.String({
              description:
                'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
              examples: [
                "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
              ],
            }),
          ),
          providerHostCount: Type.Optional(
            Type.Integer({
              description: 'The number of devices known to the provider.',
              examples: [98],
            }),
          ),
          matchedCount: Type.Optional(
            Type.Integer({
              description: 'The number of Tailscale nodes that were matched with provider.',
              examples: [11],
            }),
          ),
          possibleMatchedCount: Type.Optional(
            Type.Integer({
              description: 'The number of Tailscale nodes with identifiers for matching.',
              examples: [16],
            }),
          ),
        },
        { description: 'Most recent status for this integration.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'PostureIntegration',
    description: 'A configured PostureIntegration.',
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
  },
)

export type PostureIntegration = Static<typeof PostureIntegrationSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the user.\nSupply this value wherever {userId} is indicated in an endpoint.\n',
        examples: ['123456'],
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'The name of the user.\n', examples: ['Some User'] }),
    ),
    loginName: Type.Optional(
      Type.String({
        description: 'The emailish login name of the user.\n',
        examples: ['someuser@example.com'],
      }),
    ),
    profilePicUrl: Type.Optional(
      Type.String({ description: 'The profile pic URL for the user.\n', examples: [''] }),
    ),
    tailnetId: Type.Optional(
      Type.String({ description: 'The tailnet that owns the user.\n', examples: ['example.com'] }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the user joined their tailnet.\n',
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('member'), Type.Literal('shared')], {
        description:
          'The type of relation this user has to the tailnet associated with the request.\n',
        examples: ['member'],
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('owner'),
          Type.Literal('member'),
          Type.Literal('admin'),
          Type.Literal('it-admin'),
          Type.Literal('network-admin'),
          Type.Literal('billing-admin'),
          Type.Literal('auditor'),
        ],
        {
          description:
            'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\n',
          examples: ['member'],
        },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('idle'),
          Type.Literal('suspended'),
          Type.Literal('needs-approval'),
          Type.Literal('over-billing-limit'),
        ],
        { description: 'The status of the user.\n', examples: ['active'] },
      ),
    ),
    deviceCount: Type.Optional(
      Type.Integer({ description: 'Number of devices the user owns.\n', examples: [4] }),
    ),
    lastSeen: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The later of either:\n- The last time any of the user's nodes were connected to the network.\n- The last time the user authenticated to any tailscale service, including the admin panel.\n",
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
    currentlyConnected: Type.Optional(
      Type.Boolean({
        description: '`true` when the user has a node currently connected to the control server.\n',
        examples: [true],
      }),
    ),
  },
  { ref: 'User', description: 'Representation of a user within a tailnet.\n' },
)

export type User = Static<typeof UserSchema>

export const ContactSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: "The contact's email address.", examples: ['user@example.com'] }),
    ),
    fallbackEmail: Type.Optional(
      Type.String({
        description: "The email address used when contact's email address has not been verified.",
        examples: ['otheruser@example.com'],
      }),
    ),
    needsVerification: Type.Optional(
      Type.Boolean({
        description: "Indicates whether the contact's email address still needs to be verified.",
        examples: [true],
      }),
    ),
  },
  {
    ref: 'Contact',
    description: 'A tailnet contact.',
    examples: [
      {
        email: 'user@example.com',
        fallbackEmail: 'otheruser@example.com"',
        needsVerification: true,
      },
    ],
  },
)

export type Contact = Static<typeof ContactSchema>

export const WebhookSchema = Type.Object(
  {
    endpointId: Type.Optional(
      Type.String({ description: 'ID of the webhook endpoint.\n', examples: ['123456'] }),
    ),
    endpointUrl: Type.Optional(
      Type.String({
        description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
        examples: ['https://example.com/endpoint'],
      }),
    ),
    providerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('slack'),
          Type.Literal('mattermost'),
          Type.Literal('googlechat'),
          Type.Literal('discord'),
        ],
        {
          description:
            'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
          examples: ['slack'],
        },
      ),
    ),
    creatorLoginName: Type.Optional(
      Type.String({
        description:
          'The login name for the creator of the webhook endpoint.\nIn some cases, such as webhooks created with an OAuth client, this can be blank.\n',
        examples: ['user@example.com'],
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the webhook endpoint was created.\n',
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
    lastModified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the webhook endpoint was last modified.\n',
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
    subscriptions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('nodeCreated'),
          Type.Literal('nodeNeedsApproval'),
          Type.Literal('nodeApproved'),
          Type.Literal('nodeKeyExpiringInOneDay'),
          Type.Literal('nodeKeyExpired'),
          Type.Literal('nodeDeleted'),
          Type.Literal('nodeSigned'),
          Type.Literal('nodeNeedsSignature'),
          Type.Literal('policyUpdate'),
          Type.Literal('userCreated'),
          Type.Literal('userNeedsApproval'),
          Type.Literal('userSuspended'),
          Type.Literal('userRestored'),
          Type.Literal('userDeleted'),
          Type.Literal('userApproved'),
          Type.Literal('userRoleUpdated'),
          Type.Literal('subnetIPForwardingNotEnabled'),
          Type.Literal('exitNodeIPForwardingNotEnabled'),
        ]),
        {
          description:
            'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
          examples: [['nodeCreated', 'userDeleted']],
        },
      ),
    ),
    secret: Type.Optional(
      Type.String({
        description:
          'The webhook secret associated with the endpoint.\nOnly populated on creation or when the secret is rotated.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n',
        examples: ['xxxxx'],
      }),
    ),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const ProviderTypeSchema = Type.Union(
  [
    Type.Literal('slack'),
    Type.Literal('mattermost'),
    Type.Literal('googlechat'),
    Type.Literal('discord'),
  ],
  {
    ref: 'providerType',
    description:
      'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
    examples: ['slack'],
  },
)

export type ProviderType = Static<typeof ProviderTypeSchema>

export const SubscriptionsSchema = Type.Array(
  Type.Union([
    Type.Literal('nodeCreated'),
    Type.Literal('nodeNeedsApproval'),
    Type.Literal('nodeApproved'),
    Type.Literal('nodeKeyExpiringInOneDay'),
    Type.Literal('nodeKeyExpired'),
    Type.Literal('nodeDeleted'),
    Type.Literal('nodeSigned'),
    Type.Literal('nodeNeedsSignature'),
    Type.Literal('policyUpdate'),
    Type.Literal('userCreated'),
    Type.Literal('userNeedsApproval'),
    Type.Literal('userSuspended'),
    Type.Literal('userRestored'),
    Type.Literal('userDeleted'),
    Type.Literal('userApproved'),
    Type.Literal('userRoleUpdated'),
    Type.Literal('subnetIPForwardingNotEnabled'),
    Type.Literal('exitNodeIPForwardingNotEnabled'),
  ]),
  {
    ref: 'subscriptions',
    description:
      'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
    examples: [['nodeCreated', 'userDeleted']],
  },
)

export type Subscriptions = Static<typeof SubscriptionsSchema>

export const TailnetSettingsSchema = Type.Object(
  {
    aclsExternallyManagedOn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    aclsExternalLink: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the external tailnet policy definition or management solution for this tailnet.\n',
        examples: ['https://github.com/example/tailnet-policy'],
      }),
    ),
    adminConsoleSessionTimeoutMinutes: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 43200,
        description:
          'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
        examples: [180],
      }),
    ),
    devicesApprovalOn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    devicesAutoUpdatesOn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    devicesKeyDurationDays: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 180,
        description:
          'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
        examples: [180],
      }),
    ),
    usersApprovalOn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    usersRoleAllowedToJoinExternalTailnets: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('admin'), Type.Literal('member')], {
        description:
          'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
        examples: ['admin'],
      }),
    ),
    networkFlowLoggingOn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    regionalRoutingOn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
          examples: [false],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    routeSelection: Type.Optional(
      Type.Union(
        [
          Type.Literal('active-passive-failover'),
          Type.Literal('regional-routing'),
          Type.Literal('regional-routing-failover'),
          Type.Literal('magicroute'),
        ],
        {
          description:
            'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
          examples: ['active-passive-failover'],
        },
      ),
    ),
    postureIdentityCollectionOn: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    httpsEnabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TailnetSettings', description: 'Settings for a tailnet.\n' },
)

export type TailnetSettings = Static<typeof TailnetSettingsSchema>

export const VIPServiceInfoSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The unique name of the Service.', examples: ['svc:example'] }),
    ),
    displayName: Type.Optional(
      Type.String({
        maxLength: 64,
        description:
          'An optional human-readable label for the Service, shown in the Tailscale admin console\nand to clients with access to the Service.\nMust be 64 characters or fewer.\n',
        examples: ['Example Service'],
      }),
    ),
    addrs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IP addresses assigned to the Service: the IPv4 followed by the IPv6.\n',
        examples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']],
      }),
    ),
    comment: Type.Optional(
      Type.String({
        description: 'An optional comment for the Service.',
        examples: ['Example Service'],
      }),
    ),
    ports: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of protocol:port pairs to be exposed by the Service.\n\nThe only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.\n',
        examples: [['tcp:80', 'tcp:443']],
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of optional tags associated with the Service.',
        examples: [['tag:example']],
      }),
    ),
  },
  {
    ref: 'VIPServiceInfo',
    description:
      'An information summary for a Service.\n\nEach Service has a unique name within the tailnet, one IPv4 and one IPv6 address, optional comment, list of ports, \nand optional tags.\n',
  },
)

export type VIPServiceInfo = Static<typeof VIPServiceInfoSchema>

export const VIPServiceInfoPutSchema = Type.Intersect(
  [
    Type.Object({
      addrs: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The IP addresses assigned to the Service.\n\n- For new Services: either unset or a single IPv4 to assign the Service.\n- For existing Services: an IPv4 and an IPv6. The IPv4 can be updated, but not the IPv6.\n',
          examples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']],
        }),
      ),
    }),
    VIPServiceInfoSchema,
  ],
  { ref: 'VIPServiceInfoPut' },
)

export type VIPServiceInfoPut = Static<typeof VIPServiceInfoPutSchema>

export const ServiceHostInfoSchema = Type.Object(
  {
    stableNodeID: Type.Optional(
      Type.String({
        description: 'The preferred identifier for a device.\n',
        examples: ['n292kg92CNTRL'],
      }),
    ),
    approvalLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('not-approved'),
          Type.Literal('approved:auto'),
          Type.Literal('approved:manual'),
        ],
        { description: 'The approval level of the device hosting the Service.\n' },
      ),
    ),
    configured: Type.Optional(
      Type.String({
        description: 'The configuration status of the device hosting the Service.',
        examples: ['ready'],
      }),
    ),
  },
  {
    ref: 'ServiceHostInfo',
    description: 'An information summary for a device hosting a Service.\n',
  },
)

export type ServiceHostInfo = Static<typeof ServiceHostInfoSchema>

export const VIPServiceApprovalSchema = Type.Object(
  {
    approved: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the Service is approved on the device.\n' }),
    ),
    autoApproved: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the Service was auto-approved by an auto-approver.\n',
      }),
    ),
  },
  {
    ref: 'VIPServiceApproval',
    description: 'The approval status of a Service on a specific device.\n',
  },
)

export type VIPServiceApproval = Static<typeof VIPServiceApprovalSchema>

export const OAuthAppSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the OAuth app.\n',
        examples: ['a123456CNTRL'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9._-]+$',
        minLength: 3,
        maxLength: 50,
        description:
          'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
        examples: ['my-oauth-app'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
        examples: ['An OAuth app used to provision devices.'],
      }),
    ),
    redirectURIs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
        examples: [['https://example.com/oauth/callback']],
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
        examples: [['auth_keys:create']],
      }),
    ),
    allowedNodeAttributes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
        examples: [['custom:myattribute']],
      }),
    ),
    clientSecret: Type.Optional(
      Type.String({
        description:
          'The client secret for the OAuth app.\nOnly populated when the app is created and cannot be retrieved afterwards.\n',
        examples: ['xxxxx'],
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the OAuth app was created.\n',
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the OAuth app was last updated.\n',
        examples: ['2022-12-01T05:23:30Z'],
      }),
    ),
  },
  { ref: 'OAuthApp' },
)

export type OAuthApp = Static<typeof OAuthAppSchema>

export const NameSchema = Type.String({
  ref: 'name',
  pattern: '^[a-zA-Z0-9._-]+$',
  minLength: 3,
  maxLength: 50,
  description:
    'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
  examples: ['my-oauth-app'],
})

export type Name = Static<typeof NameSchema>

export const DescriptionSchema = Type.String({
  ref: 'description',
  maxLength: 300,
  description: 'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
  examples: ['An OAuth app used to provision devices.'],
})

export type Description = Static<typeof DescriptionSchema>

export const RedirectURIsSchema = Type.Array(Type.String(), {
  ref: 'redirectURIs',
  description:
    'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
  examples: [['https://example.com/oauth/callback']],
})

export type RedirectURIs = Static<typeof RedirectURIsSchema>

export const ScopesSchema = Type.Array(Type.String(), {
  ref: 'scopes',
  description:
    'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
  examples: [['auth_keys:create']],
})

export type Scopes = Static<typeof ScopesSchema>

export const AllowedNodeAttributesSchema = Type.Array(Type.String(), {
  ref: 'allowedNodeAttributes',
  description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
  examples: [['custom:myattribute']],
})

export type AllowedNodeAttributes = Static<typeof AllowedNodeAttributesSchema>

export const OrganizationTailnetSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'A stable, globally unique identifier for the tailnet.',
        examples: ['T123456CNTRL'],
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: "The tailnet's display name.", examples: ['Production staging'] }),
    ),
    orgId: Type.Optional(
      Type.String({
        description: 'A stable, globally unique identifier for the organization.',
        examples: ['o123456CNTRL'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'RFC3339 timestamp of when the tailnet was created.',
        examples: ['2025-01-01T12:00:00Z'],
      }),
    ),
  },
  { ref: 'OrganizationTailnet' },
)

export type OrganizationTailnet = Static<typeof OrganizationTailnetSchema>

export const ListOrganizationTailnetsResponseSchema = Type.Object(
  {
    tailnets: Type.Optional(
      Type.Array(OrganizationTailnetSchema, { description: 'Tailnets in the organization.' }),
    ),
    cursor: Type.Optional(
      Type.String({
        description: 'Opaque pagination cursor for the next page.',
        examples: ['eyJhZnRlciI6IlQxMjM0NTZDTlRSTCJ9'],
      }),
    ),
    totalCount: Type.Optional(
      Type.Integer({
        description: 'Total number of tailnets in the organization.',
        examples: [50],
      }),
    ),
  },
  { ref: 'ListOrganizationTailnetsResponse' },
)

export type ListOrganizationTailnetsResponse = Static<typeof ListOrganizationTailnetsResponseSchema>

export const CreateOrganizationTailnetRequestSchema = Type.Object(
  {
    displayName: Type.String({
      description:
        'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
      examples: ['Production staging'],
    }),
  },
  { ref: 'CreateOrganizationTailnetRequest' },
)

export type CreateOrganizationTailnetRequest = Static<typeof CreateOrganizationTailnetRequestSchema>

export const TailnetOAuthClientSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'A stable, globally unique identifier for the OAuth client.',
        examples: ['k123456CNTRL'],
      }),
    ),
    secret: Type.Optional(
      Type.String({
        description: 'The OAuth client secret.',
        examples: ['tskey-client-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'],
      }),
    ),
  },
  {
    ref: 'TailnetOAuthClient',
    description:
      'OAuth client credentials with the `all` scope for the newly created tailnet. The secret is returned only once.\n',
  },
)

export type TailnetOAuthClient = Static<typeof TailnetOAuthClientSchema>

export const CreateOrganizationTailnetResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'A stable, globally unique identifier for the tailnet.',
        examples: ['T123456CNTRL'],
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'The tailnet name provided in the request.',
        examples: ['Production staging'],
      }),
    ),
    orgId: Type.Optional(
      Type.String({
        description: 'A stable, globally unique identifier for the organization.',
        examples: ['o123456CNTRL'],
      }),
    ),
    dnsName: Type.Optional(
      Type.String({
        description:
          'The DNS suffix used to construct fully qualified domain names for devices in this tailnet.',
        examples: ['tail1234.ts.net'],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'RFC3339 timestamp of when the tailnet was created.',
        examples: ['2025-01-01T12:00:00Z'],
      }),
    ),
    oauthClient: Type.Optional(TailnetOAuthClientSchema),
    alreadyExists: Type.Optional(
      Type.Boolean({
        description: 'True if the requested tailnet already exists.',
        examples: [true],
      }),
    ),
  },
  { ref: 'CreateOrganizationTailnetResponse' },
)

export type CreateOrganizationTailnetResponse = Static<
  typeof CreateOrganizationTailnetResponseSchema
>

export const TailnetParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['example.com'] })),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('all'), Type.Literal('default')], { examples: ['all'] }),
  ),
)
export const DeviceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AttributeKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 128 })),
)
export const UserInviteIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DeviceInviteIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2023-12-19T16:39:57-08:00'] })),
)
export const EndParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2023-12-22T02:15:23-08:00'] })),
)
export const ActorParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['uc4p8fRHvJ11DEVEL', '~bob']] })),
)
export const TargetParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { examples: [['mytarget1', 'sometarget2']] })),
)
export const EventParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('ADMIN_CONSOLE.LOGIN'),
        Type.Literal('ADMIN_CONSOLE.LOGOUT'),
        Type.Literal('API_KEY.CREATE'),
        Type.Literal('API_KEY.EXPIRED'),
        Type.Literal('API_KEY.REVOKE'),
        Type.Literal('BILLING.CANCEL.SUBSCRIPTION'),
        Type.Literal('BILLING.CREATE.SUBSCRIPTION'),
        Type.Literal('BILLING.UPDATE.ADDRESS'),
        Type.Literal('BILLING.UPDATE.BILLING_OWNER'),
        Type.Literal('BILLING.UPDATE.EMAIL'),
        Type.Literal('BILLING.UPDATE.PAYMENT_INFO'),
        Type.Literal('BILLING.UPDATE.STRIPE_CUSTOMER_ID'),
        Type.Literal('BILLING.UPDATE.SUBSCRIPTION'),
        Type.Literal('FAILED_REQUEST.UPDATE'),
        Type.Literal('GROUP.PUSH_GROUP.ATTRIBUTES'),
        Type.Literal('GROUP.UPDATE.USER_ROLE'),
        Type.Literal('INVITE.ACCEPT.FEATURE'),
        Type.Literal('INVITE.ACCEPT.NODE_SHARE'),
        Type.Literal('INVITE.ACCEPT.TAILNET_INVITE'),
        Type.Literal('INVITE.CREATE.FEATURE'),
        Type.Literal('INVITE.CREATE.NODE_SHARE'),
        Type.Literal('INVITE.CREATE.TAILNET_INVITE'),
        Type.Literal('INVITE.DELETE.NODE_SHARE'),
        Type.Literal('INVITE.DELETE.TAILNET_INVITE'),
        Type.Literal('INVITE.RESEND.NODE_SHARE'),
        Type.Literal('INVITE.RESEND.TAILNET_INVITE'),
        Type.Literal('NODE.APPROVE'),
        Type.Literal('NODE.CREATE'),
        Type.Literal('NODE.CREATE.ATTRIBUTES'),
        Type.Literal('NODE.DELETE'),
        Type.Literal('NODE.DELETE.ATTRIBUTES'),
        Type.Literal('NODE.DISABLE.KEY_EXPIRY'),
        Type.Literal('NODE.DISCONNECT_NODE.CLIENT_LOG'),
        Type.Literal('NODE.ENABLE.KEY_EXPIRY'),
        Type.Literal('NODE.EXPIRED.KEY_EXPIRY_TIME'),
        Type.Literal('NODE.LOGIN'),
        Type.Literal('NODE.LOGOUT'),
        Type.Literal('NODE.REVOKE'),
        Type.Literal('NODE.UPDATE.ACL_TAGS'),
        Type.Literal('NODE.UPDATE.ALLOWED_IPS'),
        Type.Literal('NODE.UPDATE.ATTRIBUTES'),
        Type.Literal('NODE.UPDATE.AUTO_APPROVED_ROUTES'),
        Type.Literal('NODE.UPDATE.EXIT_NODE'),
        Type.Literal('NODE.UPDATE.KEY_EXPIRY_TIME'),
        Type.Literal('NODE.UPDATE.MACHINE_NAME'),
        Type.Literal('NODE.UPDATE.POSTURE_IDENTITY'),
        Type.Literal('NODE.UPDATE.TKA'),
        Type.Literal('SHARE.CREATE'),
        Type.Literal('SHARE.DELETE'),
        Type.Literal('SHARE.UPDATE'),
        Type.Literal('TAILNET.ACCEPT.FEATURE'),
        Type.Literal('TAILNET.CREATE'),
        Type.Literal('TAILNET.CREATE.LOGSTREAM_ENDPOINT'),
        Type.Literal('TAILNET.CREATE.POSTURE_INTEGRATION'),
        Type.Literal('TAILNET.CREATE.TKA'),
        Type.Literal('TAILNET.DELETE.LOGSTREAM_ENDPOINT'),
        Type.Literal('TAILNET.DELETE.POSTURE_INTEGRATION'),
        Type.Literal('TAILNET.DELETE.TKA'),
        Type.Literal('TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY'),
        Type.Literal('TAILNET.DISABLE.COLLECT_SERVICES'),
        Type.Literal('TAILNET.DISABLE.FILE_SHARING'),
        Type.Literal('TAILNET.DISABLE.GEOSTEERING'),
        Type.Literal('TAILNET.DISABLE.HTTPS'),
        Type.Literal('TAILNET.DISABLE.LOG_EXIT_FLOWS'),
        Type.Literal('TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED'),
        Type.Literal('TAILNET.DISABLE.MAGIC_DNS'),
        Type.Literal('TAILNET.DISABLE.MULLVAD_VPN'),
        Type.Literal('TAILNET.DISABLE.NETWORK_FLOW_LOGGING'),
        Type.Literal('TAILNET.DISABLE.SCIM'),
        Type.Literal('TAILNET.DISABLE.TKA'),
        Type.Literal('TAILNET.DISABLE.USER_APPROVAL_REQUIRED'),
        Type.Literal('TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY'),
        Type.Literal('TAILNET.ENABLE.COLLECT_SERVICES'),
        Type.Literal('TAILNET.ENABLE.FILE_SHARING'),
        Type.Literal('TAILNET.ENABLE.GEOSTEERING'),
        Type.Literal('TAILNET.ENABLE.HTTPS'),
        Type.Literal('TAILNET.ENABLE.LOG_EXIT_FLOWS'),
        Type.Literal('TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED'),
        Type.Literal('TAILNET.ENABLE.MAGIC_DNS'),
        Type.Literal('TAILNET.ENABLE.MULLVAD_VPN'),
        Type.Literal('TAILNET.ENABLE.NETWORK_FLOW_LOGGING'),
        Type.Literal('TAILNET.ENABLE.SCIM'),
        Type.Literal('TAILNET.ENABLE.TKA'),
        Type.Literal('TAILNET.ENABLE.USER_APPROVAL_REQUIRED'),
        Type.Literal('TAILNET.JOIN'),
        Type.Literal('TAILNET.JOIN_WAITLIST.FEATURE'),
        Type.Literal('TAILNET.LEAVE'),
        Type.Literal('TAILNET.UPDATE.ACCOUNT_EMAIL'),
        Type.Literal('TAILNET.UPDATE.ACL'),
        Type.Literal('TAILNET.UPDATE.DNS_CONFIG'),
        Type.Literal('TAILNET.UPDATE.LOGSTREAM_ENDPOINT'),
        Type.Literal('TAILNET.UPDATE.MAX_KEY_DURATION'),
        Type.Literal('TAILNET.UPDATE.POSTURE_INTEGRATION'),
        Type.Literal('TAILNET.UPDATE.ROUTE_SELECTION'),
        Type.Literal('TAILNET.UPDATE.SECURITY_EMAIL'),
        Type.Literal('TAILNET.UPDATE.SUPPORT_EMAIL'),
        Type.Literal('TAILNET.UPDATE.TCD'),
        Type.Literal('TAILNET.UPDATE.TKA'),
        Type.Literal('TAILNET.VERIFY.ACCOUNT_EMAIL'),
        Type.Literal('TAILNET.VERIFY.SECURITY_EMAIL'),
        Type.Literal('TAILNET.VERIFY.SUPPORT_EMAIL'),
        Type.Literal('USER.APPROVE'),
        Type.Literal('USER.CREATE'),
        Type.Literal('USER.DELETE'),
        Type.Literal('USER.INVITE'),
        Type.Literal('USER.PUSH_USER.ATTRIBUTES'),
        Type.Literal('USER.RESEND.TAILNET_INVITE'),
        Type.Literal('USER.RESTORE'),
        Type.Literal('USER.RESTORE_GLOBAL'),
        Type.Literal('USER.SUSPEND'),
        Type.Literal('USER.SUSPEND_GLOBAL'),
        Type.Literal('USER.UPDATE.USER_ROLE'),
        Type.Literal('WEBHOOK_ENDPOINT.CREATE'),
        Type.Literal('WEBHOOK_ENDPOINT.DELETE'),
        Type.Literal('WEBHOOK_ENDPOINT.UPDATE.SECRET'),
        Type.Literal('WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS'),
        Type.Literal('WEB_INTERFACE.LOGIN'),
        Type.Literal('WEB_INTERFACE.LOGOUT'),
        Type.Literal('PAM_CONNECTOR.CREATE'),
        Type.Literal('PAM_CONNECTOR.CREATE.ACCESS_TOKEN'),
        Type.Literal('PAM_CONNECTOR.DELETE'),
        Type.Literal('PAM_CONNECTOR.DISABLE.ACCESS_TOKEN'),
        Type.Literal('PAM_CONNECTOR.UPDATE'),
        Type.Literal('PAM_SERVICE.CREATE'),
        Type.Literal('PAM_SERVICE.DELETE'),
        Type.Literal('PAM_SERVICE.UPDATE'),
        Type.Literal('PAM_SERVICE_ACCOUNT.CREATE'),
        Type.Literal('PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN'),
        Type.Literal('PAM_SERVICE_ACCOUNT.DELETE'),
        Type.Literal('PAM_SERVICE_ACCOUNT.UPDATE'),
        Type.Literal('PAM_SETTINGS.CREATE.CUSTOM_DOMAIN'),
        Type.Literal('PAM_SETTINGS.CREATE.NOTIFICATION'),
        Type.Literal('PAM_SETTINGS.CREATE.RECORDING_STORAGE'),
        Type.Literal('PAM_SETTINGS.DELETE.CUSTOM_DOMAIN'),
        Type.Literal('PAM_SETTINGS.DELETE.NOTIFICATION'),
        Type.Literal('PAM_SETTINGS.DELETE.RECORDING_STORAGE'),
        Type.Literal('PAM_SETTINGS.UPDATE'),
        Type.Literal('PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN'),
        Type.Literal('PAM_SETTINGS.UPDATE.NOTIFICATION'),
        Type.Literal('PAM_SETTINGS.UPDATE.SETUP_WIZARD'),
      ]),
      { examples: [['USER.CREATE', 'NODE.CREATE']] },
    ),
  ),
)
export const LogTypeParamsSchema = resolver(toStandardSchemaV1(LogTypeSchema))
export const AllParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const KeyIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['k123456CNTRL'] })),
)
export const AcceptHeaderParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['p56wQiqrn7mfDEVEL'] })),
)
export const UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContactTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('account'), Type.Literal('support'), Type.Literal('security')], {
      examples: ['account'],
    }),
  ),
)
export const EndpointIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ServiceNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AppIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['a123456CNTRL'] })),
)
export const OrganizationParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['-'] })),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const _400Response = {
  description: 'Bad request.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _402Response = {
  description:
    "Payment required. The tailnet's plan or billing state does not allow the\noperation, and resolving it requires a billing change rather than a\ndifferent request. The `message` field says which change.\n",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _403Response = {
  description: 'Forbidden.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _404Response = {
  description: 'Not found.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _409Response = {
  description: 'Conflict.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _429Response = {
  description: 'Too Many Requests.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _500Response = {
  description: 'Internal server error.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _501Response = {
  description: 'Not implemented.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _502Response = {
  description: 'Bad gateway.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const _504Response = {
  description: 'Gateway timeout.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
