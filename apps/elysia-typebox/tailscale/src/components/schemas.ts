import { t } from 'elysia'

export const DeviceSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(t.String(), {
        example: ['100.87.74.78', 'fd7a:115c:a1e0:ac82:4843:ca90:697d:c36e'],
        description:
          'A list of Tailscale IP addresses for the device,\nincluding both IPv4 (formatted as 100.x.y.z)\nand IPv6 (formatted as fd7a:115c:a1e0:a:b:c:d:e) addresses.\n',
      }),
    ),
    id: t.Optional(
      t.String({
        example: '92960230385',
        description:
          'The legacy identifier for a device; you\ncan supply this value wherever {deviceId} is indicated in the\nendpoint. Note that although "id" is still accepted, "nodeId" is\npreferred.\n',
      }),
    ),
    nodeId: t.Optional(
      t.String({
        example: 'n292kg92CNTRL',
        description:
          'The preferred identifier for a device;\nsupply this value wherever {deviceId} is indicated in the endpoint.\n',
      }),
    ),
    user: t.Optional(
      t.String({
        example: 'amelie@example.com',
        description:
          'The user who registered the node. For untagged nodes,\n this user is the device owner.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'pangolin.tailfe8c.ts.net',
        description:
          'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
      }),
    ),
    hostname: t.Optional(
      t.String({
        example: 'pangolin',
        description:
          'The machine name in the admin console.\nLearn more about machine names at https://tailscale.com/docs/concepts/machine-names.\n',
      }),
    ),
    clientVersion: t.Optional(
      t.String({
        example: 'v1.36.0',
        description:
          'The version of the Tailscale client\nsoftware; this is empty for external devices.\n',
      }),
    ),
    updateAvailable: t.Optional(
      t.Boolean({
        example: false,
        description:
          "'true' if a Tailscale client version\nupgrade is available. This value is empty for external devices.\n",
      }),
    ),
    os: t.Optional(
      t.String({
        example: 'linux',
        description: 'The operating system that the device is running.\n',
      }),
    ),
    created: t.Optional(
      t.Date({
        example: '2022-12-01T05:23:30Z',
        description:
          'The date on which the device was added\nto the tailnet; this is empty for external devices.\n',
      }),
    ),
    connectedToControl: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates if the device recently maintained a TCP connection to the Tailscale control server.\n',
      }),
    ),
    lastSeen: t.Optional(
      t.Date({
        example: '2022-12-01T05:23:30Z',
        description:
          'When the device was last connected to the Tailscale control server. Omitted if the device has never been online or `connectedToControl` is true.\n',
      }),
    ),
    keyExpiryDisabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          "'true' if the keys for the device will not expire.\nLearn more at https://tailscale.com/docs/features/access-control/key-expiry.\n",
      }),
    ),
    expires: t.Optional(
      t.Date({
        example: '2023-05-30T04:44:05Z',
        description:
          "The expiration date of the device's auth key.\nLearn more about key expiry at https://tailscale.com/docs/features/access-control/key-expiry.\n",
      }),
    ),
    authorized: t.Optional(
      t.Boolean({
        example: false,
        description:
          "'true' if the device has been authorized to join the tailnet; otherwise, 'false'.\nLearn more about device authorization at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
      }),
    ),
    isExternal: t.Optional(
      t.Boolean({
        example: false,
        description:
          "'true', indicates that a device is not a member of the tailnet, but is shared in to the tailnet;\nif 'false', the device is a member of the tailnet.\nLearn more about node sharing at https://tailscale.com/docs/features/sharing.\n",
      }),
    ),
    multipleConnections: t.Optional(
      t.Boolean({
        example: true,
        description:
          "'true', indicates that multiple devices are currently connected using the same node key, which is usually a sign of node state being copied between machines.\nIf only one device is connected using this node's key, the field is omitted.\nIf the number of live connections goes back to 0 or 1, this field is also omitted, meaning it's not sticky. In case an attacker steals node state from a legitimate node, they can mask their activities by not connecting concurrently with the legitimate node.\n",
      }),
    ),
    machineKey: t.Optional(
      t.String({
        example: '',
        description:
          'For internal use and is not required for any API operations.\nThis value is empty for external devices.\n',
      }),
    ),
    nodeKey: t.Optional(
      t.String({
        example: 'nodekey:01234567890abcdef',
        description:
          'Mostly for internal use, required for select operations, such as adding a node to a locked tailnet.\nLearn about tailnet locks at https://tailscale.com/docs/features/tailnet-lock.\n',
      }),
    ),
    blocksIncomingConnections: t.Optional(
      t.Boolean({
        example: false,
        description:
          '\'true\' if the device is not allowed to accept any connections over Tailscale, including pings.\nLearn more in the "Allow incoming connections" section of https://tailscale.com/docs/features/client/manage-preferences.\n',
      }),
    ),
    enabledRoutes: t.Optional(
      t.Array(t.String(), {
        example: ['10.0.0.0/16', '192.168.1.0/24'],
        description:
          'The subnet routes for this device that have been approved by a tailnet admin.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
      }),
    ),
    advertisedRoutes: t.Optional(
      t.Array(t.String(), {
        example: ['10.0.0.0/16', '192.168.1.0/24'],
        description:
          'The subnets this device requests to expose.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
      }),
    ),
    clientConnectivity: t.Optional(
      t.Object(
        {
          endpoints: t.Optional(
            t.Array(t.String(), {
              example: ['199.9.14.201:59128', '192.68.0.21:59128'],
              description: "Client's magicsock UDP IP:port endpoints (IPv4 or IPv6).\n",
            }),
          ),
          mappingVariesByDestIP: t.Optional(
            t.Boolean({
              example: false,
              description: "'true' if the host's NAT mappings vary based on the destination IP.\n",
            }),
          ),
          latency: t.Optional(
            t.Record(
              t.String(),
              t.Object({
                preferred: t.Optional(
                  t.Boolean({
                    description:
                      "'true' for the node's preferred DERP server for incoming traffic.\n",
                  }),
                ),
                latencyMs: t.Optional(
                  t.Number({ format: 'float', description: 'Current latency to DERP server.\n' }),
                ),
              }),
              {
                example: {
                  Dallas: { latencyMs: 60.463043 },
                  'New York City': { preferred: true, latencyMs: 31.323811 },
                },
                description: 'Map of DERP server locations and their current latency.',
              },
            ),
          ),
          clientSupports: t.Optional(
            t.Object(
              {
                hairPinning: t.Optional(
                  t.Union([
                    t.Boolean({
                      example: null,
                      description:
                        'This information is no longer tracked and will always be null.\n',
                    }),
                    t.Null(),
                  ]),
                ),
                ipv6: t.Optional(
                  t.Union([
                    t.Boolean({
                      example: false,
                      description:
                        "'true' if the device OS supports IPv6,\nregardless of whether IPv6 internet connectivity is available.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                pcp: t.Optional(
                  t.Union([
                    t.Boolean({
                      example: false,
                      description: "'true' if PCP port-mapping service exists on your router.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                pmp: t.Optional(
                  t.Union([
                    t.Boolean({
                      example: false,
                      description:
                        "'true' if NAT-PMP port-mapping service exists on your router.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                udp: t.Optional(
                  t.Union([
                    t.Boolean({
                      example: false,
                      description:
                        "'true' if UDP traffic is enabled on the current network;\nif 'false', Tailscale may be unable to make direct connections, and will rely on our DERP servers.\n",
                    }),
                    t.Null(),
                  ]),
                ),
                upnp: t.Optional(
                  t.Union([
                    t.Boolean({
                      example: false,
                      description: "'true' if UPnP port-mapping service exists on your router.\n",
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Identifies features supported by the client.\n' },
            ),
          ),
        },
        {
          example: {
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
          description:
            "clientConnectivity provides a report on the device's current physical network conditions.\n",
        },
      ),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['tag:golink'],
        description:
          'Lets you assign an identity to a device that is separate from human users, and use it as part of an ACL to restrict access.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\nThis value is empty for external devices.\nLearn more about tags at https://tailscale.com/docs/features/tags.\n',
      }),
    ),
    tailnetLockError: t.Optional(
      t.String({
        example: '',
        description:
          'Indicates an issue with the tailnet lock node-key signature on this device.\nThis field is only populated when tailnet lock is enabled.\n',
      }),
    ),
    tailnetLockKey: t.Optional(
      t.String({
        example: '',
        description:
          "The node's tailnet lock key.\nEvery node generates a tailnet lock key (so the value will be present) even if tailnet lock is not enabled.\nLearn more about tailnet lock at https://tailscale.com/docs/features/tailnet-lock.\n",
      }),
    ),
    sshEnabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          "'true' if Tailscale SSH is enabled on this device.\nLearn more about Tailscale SSH at https://tailscale.com/docs/features/tailscale-ssh.\n",
      }),
    ),
    postureIdentity: t.Optional(
      t.Object(
        {
          serialNumbers: t.Optional(t.Array(t.String(), { example: ['CP74LFQJXM'] })),
          disabled: t.Optional(t.Boolean()),
        },
        {
          example: { serialNumbers: ['CP74LFQJXM'] },
          description:
            'Contains extra identifiers from the device when the tailnet it is connected to has device posture identification collection enabled.\nIf the device has not opted-in to posture identification collection, this will contain {"disabled": true}.\nLearn more about posture identity at https://tailscale.com/docs/features/access-control/device-management/how-to/manage-identity.\n',
        },
      ),
    ),
    postureStatus: t.Optional(
      t.Object(
        {
          passing: t.Optional(
            t.Boolean({ description: 'Reports whether the device is passing this posture.' }),
          ),
          impacting: t.Optional(
            t.Boolean({
              description:
                'Whether the status of this posture affects the connectivity of the device.',
            }),
          ),
          failingAssertions: t.Optional(
            t.Array(t.String(), {
              description:
                'List of posture assertions the device is failing. Empty if the device is passing.',
            }),
          ),
        },
        { description: 'Reports the status of a single posture for a device.\n' },
      ),
    ),
    isEphemeral: t.Optional(
      t.Boolean({
        example: false,
        description:
          "'true' if the device is ephemeral.\nLearn more about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n",
      }),
    ),
    distro: t.Optional(
      t.Object(
        {
          name: t.Optional(
            t.String({
              example: 'ubuntu',
              description: 'The operating system distribution that the device is running.\n',
            }),
          ),
          version: t.Optional(
            t.String({
              example: '25.04',
              description:
                'The operating system distribution version that the device is running.\n',
            }),
          ),
          codeName: t.Optional(
            t.String({
              example: 'Plucky Puffin',
              description:
                'The operating system distribution code name that the device is running.\n',
            }),
          ),
        },
        {
          example: { name: 'ubuntu', version: '25.04', codeName: 'Plucky Puffin' },
          description:
            'distro provides details of the operating system distribution, if available.\n',
        },
      ),
    ),
  },
  {
    description:
      'A Tailscale device (sometimes referred to as *node* or *machine*), is any computer or mobile device that joins a tailnet.\n\nEach device has a unique ID (`nodeId` in the schema below) that is used to identify the device in API calls.\nThis ID can be found by going to the [Machines](https://login.tailscale.com/admin/machines) page in the admin console,\nselecting the relevant device, then finding the ID in the Machine Details section.\nYou can also [list all devices](#tag/devices/get/tailnet/{tailnet}/devices) in the tailnet to get their `nodeId` values.\n',
  },
)

export const ErrorSchema = t.Object({ message: t.String() })

export const DeviceRoutesSchema = t.Object({
  advertisedRoutes: t.Optional(
    t.Array(t.String(), {
      example: ['10.0.0.0/16', '192.168.1.0/24'],
      description: 'The subnets this device requests to expose.\n',
    }),
  ),
  enabledRoutes: t.Optional(
    t.Array(t.String(), {
      example: ['10.0.0.0/16', '192.168.1.0/24'],
      description:
        'The subnet routes for this device that have been approved by a tailnet admin.\n',
    }),
  ),
})

export const DevicePostureAttributesSchema = t.Object(
  {
    attributes: t.Optional(
      t.Record(t.String(), t.Union([t.String(), t.Number(), t.Boolean()]), {
        description:
          'Contains all the posture attributes assigned to a node.\nAttribute values can be strings, numbers or booleans.\n',
      }),
    ),
    expiries: t.Optional(
      t.Record(
        t.String(),
        t.Date({
          example: '2022-12-01T05:23:30Z',
          description: 'Expiry time for a given posture attribute.',
        }),
        { description: 'Contains the expiry time for each posture attribute, if set.\n' },
      ),
    ),
  },
  {
    example: {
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
  },
)

export const DeviceInviteSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '12346',
        description:
          'The unique identifier for the invite.\nSupply this value wherever {deviceInviteId} is indicated in the endpoint.\n',
      }),
    ),
    created: t.Optional(
      t.Date({
        example: '2024-04-03T21:38:49.333829261Z',
        description: 'The creation time of the invite.\n',
      }),
    ),
    tailnetId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 59954,
        description: 'The ID of the tailnet to which the shared device belongs.\n',
      }),
    ),
    deviceId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 11055,
        description: 'The ID of the device being shared.\n',
      }),
    ),
    sharerId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 22012,
        description: 'The ID of the user who created the share invite.\n',
      }),
    ),
    multiUse: t.Optional(
      t.Boolean({
        example: false,
        description: 'Specifies whether this device invite can be accepted\nmore than once.\n',
      }),
    ),
    allowExitNode: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'user@example.com',
        description:
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
      }),
    ),
    lastEmailSentAt: t.Optional(
      t.Date({
        example: '2024-04-03T21:38:49.333829261Z',
        description:
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
      }),
    ),
    inviteUrl: t.Optional(
      t.String({
        example: 'https://login.tailscale.com/admin/invite/<code>',
        description:
          'The link to accept the invite.\nAnyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n',
      }),
    ),
    accepted: t.Optional(
      t.Boolean({
        example: false,
        description: '`true` when the share invite has been accepted.\n',
      }),
    ),
    acceptedBy: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 33223,
              description: 'The ID of the user who accepted the share invite.\n',
            }),
          ),
          loginName: t.Optional(
            t.String({
              example: 'someone@example.com',
              description: 'The login name of the user who accepted the share invite.\n',
            }),
          ),
          profilePicUrl: t.Optional(
            t.String({
              example: '',
              description: 'The profile pic URL for the user who accepted the share invite.\n',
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
    description:
      "A device invite is an invitation that shares a device with an external\nuser (a user not in the device's tailnet).\n\nEach device invite has a unique ID that is used to identify the invite\nin API calls. You can find all device invite IDs for a particular device\nby [listing all device invites](#tag/deviceinvites/POST/device/{deviceId}/device-invites)\nfor a device.\n",
  },
)

export const UserInviteSchema = t.Object(
  {
    id: t.String({
      example: '12346',
      description:
        'The unique identifier for the invite.\nSupply this value wherever `userInviteId` is indicated in the endpoint.\n',
    }),
    role: t.UnionEnum(
      ['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'],
      {
        example: 'admin',
        description:
          'The tailnet user role to assign to the invited user upon accepting the invite.\n',
        default: undefined,
      },
    ),
    tailnetId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 59954,
      description: 'The ID of the tailnet to which the user was invited.\n',
    }),
    inviterId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 22012,
      description: 'The ID of the user who created the invite.\n',
    }),
    email: t.Optional(
      t.String({
        example: 'user@example.com',
        description:
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
      }),
    ),
    lastEmailSentAt: t.Optional(
      t.Date({
        example: '2024-04-03T21:38:49.333829261Z',
        description:
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
      }),
    ),
    inviteUrl: t.Optional(
      t.String({
        example: 'https://login.tailscale.com/admin/invite/<code>',
        description:
          "Included when `email` is not part of the tailnet's domain,\nor when `email` is empty. It is the link to accept the invite.\n\nWhen included, anyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n\nWhen `email` is part of the tailnet's domain (has the same @domain.com\nsuffix as the tailnet), the user can join the tailnet automatically by\nlogging in with their domain email at https://login.tailscale.com/start.\nThey'll be assigned the specified `role` upon signing in for the first\ntime.\n",
      }),
    ),
  },
  {
    description:
      'A user invite is an active invitation that lets a user join a tailnet\nwith a preassigned [user role](https://tailscale.com/docs/reference/user-roles).\n\nEach user invite has a unique ID that is used to identify the invite\nin API calls. You can find all user invite IDs for a particular tailnet\nby [listing user invites](#tag/userinvites/get/tailnet/{tailnet}/user-invites).\n',
  },
)

export const ConfigurationAuditLogSchema = t.Object(
  {
    eventTime: t.String({
      example: '2024-06-06T15:25:26.583893Z',
      description: 'Timestamp of the audit log event, in RFC 3339 format.',
    }),
    type: t.Literal('CONFIG', { description: 'The type of log (always "CONFIG").' }),
    deferredAt: t.Optional(
      t.String({
        example: '0001-01-01T00:00:00Z',
        description:
          'Timestamp recording the time that the audit log rate limiter enqueued the record to be logged at a future time, in RFC 3339 format.',
      }),
    ),
    eventGroupID: t.String({
      example: '0378d8f57300d172ef7ae3826e097ef0',
      description:
        'Identifier assigned to one or more audit log events, all of which are the result of a single operation.',
    }),
    origin: t.UnionEnum(
      [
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
      ],
      {
        example: 'ADMIN_CONSOLE',
        description:
          'The initiator of the action that generated the event, typically an API or user interface, like the Tailscale admin panel.',
        default: undefined,
      },
    ),
    actor: t.Object(
      {
        id: t.Optional(
          t.String({
            example: 'uZKk3KSfrH11DEVEL',
            description: 'The ID (user ID or node ID) of the actor.',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { example: 'USER', description: 'The entity type of the actor.', default: undefined },
          ),
        ),
        loginName: t.Optional(
          t.String({
            example: 'lion.dahlia.armadillo@example.com',
            description: 'The login name of the actor at time of the action.',
          }),
        ),
        displayName: t.Optional(
          t.String({ description: 'The display name of the actor at time of the action.' }),
        ),
        tags: t.Optional(
          t.Array(t.String(), {
            example: ['server', 'datacenter1'],
            description:
              'Indicates the tags owning a node. Its value is only set if `type` is `NODE`.',
          }),
        ),
      },
      { description: 'The person who caused the action related to this event.' },
    ),
    target: t.Object(
      {
        id: t.Optional(
          t.String({
            example: 'nBLYviWLGB21DEVEL',
            description: 'The unique ID (user id, tailnet SID, or node id) of the target.',
          }),
        ),
        name: t.Optional(
          t.String({
            example: 'silver-robin-horse-albatross-armadillo.taile18a.ts.net',
            description: 'Name of the entity at time of the action.',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { example: 'NODE', description: 'The entity type of Target.', default: undefined },
          ),
        ),
        isEphemeral: t.Optional(
          t.Boolean({
            example: true,
            description:
              'Indicates whether the target is ephemeral. Its value should only be set if `type` is `NODE``.',
          }),
        ),
        property: t.Optional(
          t.UnionEnum(
            [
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
            ],
            {
              example: 'ALLOWED_IPS',
              description:
                "The property name on this target which was updated by the event. When empty, the event didn't update any fields on this target.",
              default: undefined,
            },
          ),
        ),
      },
      { description: "The object of this event's action." },
    ),
    action: t.UnionEnum(
      [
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
      ],
      {
        example: 'CREATE',
        description: 'The type of change attempted against the `target`.',
        default: undefined,
      },
    ),
    old: t.Optional(
      t.Union(
        [
          t.String(),
          t.Number(),
          t.Integer({ maximum: 9007199254740991 }),
          t.Boolean(),
          t.Array(t.Unknown()),
          t.Object({}),
        ],
        { description: 'The value of `target.property`` prior to the event.' },
      ),
    ),
    new: t.Optional(
      t.Union(
        [
          t.String(),
          t.Number(),
          t.Integer({ maximum: 9007199254740991 }),
          t.Boolean(),
          t.Array(t.Unknown()),
          t.Object({}),
        ],
        { description: 'The value of `target.property` after the event.' },
      ),
    ),
    actionDetails: t.Optional(
      t.String({
        description:
          'Additional information about the event, such as a client-provided reason, if it exists.',
      }),
    ),
    error: t.Optional(
      t.String({
        description:
          'Provided when the configuration change failed to be completed. It is a user-presentable reason for the failure.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const ConnectionCountsSchema = t.Object({
  proto: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        example: 'ipv4',
        description: 'IP protocol name (or number if no name used).',
        default: undefined,
      },
    ),
  ),
  src: t.Optional(t.String({ example: '108.86.185.125:52343', description: 'Source addr:port.' })),
  dst: t.Optional(
    t.String({ example: '108.86.185.126:443', description: 'Destination addr:port.' }),
  ),
  txPkts: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 10, description: 'Number of packets sent.' }),
  ),
  txBytes: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1000, description: 'Number of bytes sent.' }),
  ),
  rxPkts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Number of packets received.',
    }),
  ),
  rxBytes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description: 'Number of bytes received.',
    }),
  ),
})

export const NetworkFlowLogSchema = t.Object(
  {
    logged: t.Optional(
      t.String({
        example: '2024-06-06T15:27:26.583893Z',
        description: 'Timestamp of the flow log, in RFC 3339 format.',
      }),
    ),
    nodeId: t.Optional(
      t.String({ example: 'nBLYviWLGB21DEVEL', description: 'Identifier of the node.' }),
    ),
    start: t.Optional(
      t.String({
        example: '2024-06-06T15:25:26.583893Z',
        description: 'Time at which flow started, in RFC 3339 format.',
      }),
    ),
    end: t.Optional(
      t.String({
        example: '2024-06-06T15:26:26.583893Z',
        description: 'Time at which flow ended, in RFC 3339 format.',
      }),
    ),
    virtualTraffic: t.Optional(t.Array(ConnectionCountsSchema)),
    subnetTraffic: t.Optional(t.Array(ConnectionCountsSchema)),
    exitTraffic: t.Optional(t.Array(ConnectionCountsSchema)),
    physicalTraffic: t.Optional(t.Array(ConnectionCountsSchema)),
  },
  {
    example: {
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
  },
)

export const LogTypeSchema = t.UnionEnum(['configuration', 'network'], {
  example: 'configuration',
  description: 'The type of log for logging endpoints.\n',
  default: undefined,
})

export const LogstreamEndpointPublishingStatusSchema = t.Object(
  {
    lastActivity: t.String({
      example: '2024-06-10T15:42:13.984555636Z',
      description: 'Timestamp of the most recent publishing activity, in RFC 3339 format.',
    }),
    lastError: t.String({
      example: 'Something went wrong.',
      description: 'The most recent error (if any).',
    }),
    maxBodySize: t.Integer({
      maximum: 9007199254740991,
      example: 524288,
      description: 'The size of the largest single request body.',
    }),
    numBytesSent: t.Integer({
      maximum: 9007199254740991,
      example: 17238983,
      description: 'Total bytes published across all requests.',
    }),
    numEntriesSent: t.Integer({
      maximum: 9007199254740991,
      example: 8363,
      description: 'The total number of entries published.',
    }),
    numSpoofedEntries: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The number of spoofed entries published. A spoofed entry is one that failed to validate because we did not see receive a matching flow log from the other side of the connection.',
    }),
    numTotalRequests: t.Integer({
      maximum: 9007199254740991,
      example: 10610,
      description: 'The total number of requests made to the streaming endpoint.',
    }),
    numFailedRequests: t.Integer({
      maximum: 9007199254740991,
      example: 5434,
      description: 'The total number of requests to the streaming endpoint that have failed.',
    }),
    rateBytesSent: t.Number({
      example: 3.524073767296142,
      description:
        'The exponentially weighted moving average rate at which data is being streamed to the endpoint, in bytes per second.',
    }),
    rateEntriesSent: t.Number({
      example: 0.008564949767446907,
      description:
        'The exponentially weighted moving average rate at which entries are being sent to the endpoint, in entries per second.',
    }),
    rateTotalRequests: t.Number({
      example: 0.0037038341100629453,
      description:
        'The exponentially weighted moving average rate at which requests are being made to the endpoint, in requests per second.',
    }),
    rateFailedRequests: t.Number({
      example: 4.1431119220540763e-157,
      description:
        'The exponentially weighted moving average rate at which requests are failing, in requests per second.',
    }),
  },
  {
    example: {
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
    description: 'Latest status of log stream publishing for a specific type of log.',
  },
)

export const LogstreamEndpointConfigurationSchema = t.Object(
  {
    logType: t.ReadonlyOptional(LogTypeSchema),
    destinationType: t.Optional(
      t.UnionEnum(
        ['splunk', 'elastic', 'panther', 'cribl', 'crowdstrike', 'datadog', 'axiom', 's3'],
        {
          example: 'elastic',
          description: 'The type of system to which logs are being streamed.',
          default: undefined,
        },
      ),
    ),
    url: t.Optional(
      t.String({
        example: 'http://100.71.134.73:80/config-log-datastream',
        description:
          'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
      }),
    ),
    user: t.Optional(
      t.String({
        example: 'myusername',
        description: 'The username with which log streams to this endpoint are authenticated.',
      }),
    ),
    uploadPeriodMinutes: t.Optional(
      t.Integer({
        maximum: 1440,
        example: 5,
        description:
          'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
      }),
    ),
    compressionFormat: t.Optional(
      t.UnionEnum(['zstd', 'gzip', 'none'], {
        example: 'zstd',
        description:
          'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
        default: undefined,
      }),
    ),
    token: t.Optional(
      t.String({
        example: 'mytoken',
        description:
          'The token/password with which log streams to this endpoint should be authenticated.',
        writeOnly: true,
      }),
    ),
    s3Bucket: t.Optional(
      t.String({
        example: 'mycompany-mybucket',
        description: 'The S3 bucket name. Required if the destinationType is `s3`.',
      }),
    ),
    s3Region: t.Optional(
      t.String({
        example: 'us-east-1',
        description:
          'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
      }),
    ),
    s3KeyPrefix: t.Optional(
      t.String({
        description: 'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
      }),
    ),
    s3AuthenticationType: t.Optional(
      t.UnionEnum(['accesskey', 'rolearn'], {
        description:
          'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
        default: undefined,
      }),
    ),
    s3AccessKeyId: t.Optional(
      t.String({
        description:
          'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
      }),
    ),
    s3SecretAccessKey: t.Optional(
      t.String({
        description:
          'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
        writeOnly: true,
      }),
    ),
    s3RoleArn: t.Optional(
      t.String({
        description:
          'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
      }),
    ),
    s3ExternalId: t.ReadonlyOptional(
      t.String({
        description:
          'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
        readOnly: true,
      }),
    ),
    gcsBucket: t.Optional(
      t.String({ description: 'The GCS bucket name. Required if the destinationType is `gcs`.' }),
    ),
    gcsKeyPrefix: t.Optional(
      t.String({ description: 'An optional GCS key prefix to append to the GCS bucket name.' }),
    ),
    gcsScopes: t.Optional(
      t.Array(t.String(), {
        description: 'The GCS scopes needed to be able to write to the GCS bucket.',
      }),
    ),
    gcsCredentials: t.Optional(
      t.String({
        description:
          'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
      }),
    ),
  },
  {
    example: {
      logType: 'configuration',
      destinationType: 'elastic',
      url: 'http://100.71.134.73:80/config-log-datastream',
      user: 'myusername',
    },
    description: 'The current configuration of a log streaming endpoint.',
  },
)

export const AwsExternalIdSchema = t.Object(
  {
    externalId: t.Optional(
      t.String({
        example: '60fe9ce7-7791-4ab3-ab34-4294f5972725',
        description:
          'The external id that Tailscale will supply to AWS when authenticating using role-based authentication.',
      }),
    ),
    tailscaleAwsAccountId: t.Optional(
      t.String({
        example: '001234567890',
        description:
          'The AWS account id that Tailscale will supply to AWS when authenticating using role-based authentication.',
      }),
    ),
  },
  {
    example: {
      externalId: '60fe9ce7-7791-4ab3-ab34-4294f5972725',
      tailscaleAwsAccountId: '001234567890',
    },
    description: 'An external ID for use in authenticating to AWS using role-based authentication.',
  },
)

export const DnsPreferencesSchema = t.Object({
  magicDNS: t.Boolean({
    example: true,
    description: 'Whether MagicDNS is active for this tailnet.\n',
  }),
})

export const DnsSearchPathsSchema = t.Object({
  searchPaths: t.Array(t.String(), {
    example: ['user1.example.com', 'user2.example.com'],
    description: 'The search domains for the given tailnet.\n',
  }),
})

export const SplitDnsSchema = t.Record(t.String(), t.Union([t.Array(t.String()), t.Null()]), {
  example: { 'example.com': ['1.1.1.1', '1.2.3.4'], 'other.com': ['2.2.2.2'] },
  description: 'Map of domain names to lists of nameservers or to `null`.\n',
})

export const DnsConfigurationResolverSchema = t.Object({
  address: t.Optional(
    t.String({ example: '1.1.1.1', description: 'IPv4 or IPv6 address of the DNS resolver.\n' }),
  ),
  useWithExitNode: t.Optional(
    t.Boolean({
      example: true,
      description:
        'If true, this resolver should still be used when a device is configured to use a Tailscale exit node. Requires Tailscale v1.88.1 or later.\n',
    }),
  ),
})

export const DnsConfigurationPreferencesSchema = t.Object({
  overrideLocalDNS: t.Optional(
    t.Boolean({
      example: true,
      description:
        'If true, resolvers in `nameservers` override the local OS DNS configuration; if false, local resolvers are used.\n',
    }),
  ),
  magicDNS: t.Optional(
    t.Boolean({ example: true, description: 'Whether MagicDNS is enabled for this tailnet.\n' }),
  ),
})

export const DnsConfigurationSchema = t.Object({
  nameservers: t.Optional(
    t.Array(DnsConfigurationResolverSchema, {
      example: [
        { address: '8.8.8.8', useWithExitNode: true },
        { address: '1.1.1.1', useWithExitNode: false },
      ],
      description:
        'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
    }),
  ),
  splitDNS: t.Optional(
    t.Record(t.String(), t.Union([t.Array(DnsConfigurationResolverSchema), t.Null()]), {
      example: {
        'corp.example.com': [
          { address: '10.0.0.53', useWithExitNode: true },
          { address: '10.0.1.53', useWithExitNode: true },
        ],
        'other.internal': [{ address: '10.0.2.53', useWithExitNode: false }],
      },
      description:
        'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
    }),
  ),
  searchPaths: t.Optional(
    t.Array(t.String(), {
      example: ['user1.example.com', 'user2.example.com'],
      description: 'Search domain paths to apply.\n',
    }),
  ),
  preferences: t.Optional(DnsConfigurationPreferencesSchema),
})

export const KeyCapabilitiesSchema = t.Object(
  {
    devices: t.Optional(
      t.Object(
        {
          create: t.Optional(
            t.Object(
              {
                reusable: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      'reusable for auth keys only; reusable auth keys can be used multiple times to register different devices.\nLearn more about reusable auth keys at https://tailscale.com/docs/features/access-control/auth-keys#types-of-auth-keys.\n',
                  }),
                ),
                ephemeral: t.Optional(
                  t.Boolean({
                    example: false,
                    description:
                      'ephemeral for auth keys only; ephemeral keys are used to connect and then clean up short-lived devices.\nLearn about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n',
                  }),
                ),
                preauthorized: t.Optional(
                  t.Boolean({
                    example: true,
                    description:
                      "preauthorized for auth keys only; these are also referred to as \"pre-approved\" keys. 'true' means that devices\nregistered with this key won't require additional approval from a tailnet admin.\nLearn about device approval at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
                  }),
                ),
                tags: t.Optional(
                  t.Array(t.String(), {
                    example: ['tag:example'],
                    description:
                      "tags are the tags that will be set on devices registered with this key.\nLearn about tags at https://tailscale.com/docs/features/tags.\n\nWhether tags are required or optional depends on the owner of the auth key:\n- When creating an auth key owned by the tailnet (using OAuth), it must have tags. The auth tags specified for that new auth key must exactly match the tags that are on the OAuth client used to create that auth key (or they must be tags that are owned by the tags that are on the OAuth client used to create the auth key).\n- When creating an auth key owned by a user (using a user's access token), tags are optional.\n",
                  }),
                ),
                nodeAttributes: t.Optional(
                  t.Record(
                    t.String(),
                    t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Boolean()]),
                    {
                      example: { 'custom:environment': 'production', 'custom:rack': 12 },
                      description:
                        'nodeAttributes are custom device posture attributes that will be set on devices registered with this key.\nAttribute keys must be in the `custom:` namespace, and values must be strings, integers, or booleans.\nAt most 100 attributes may be set.\nLearn about device posture attributes at https://tailscale.com/docs/features/device-posture.\n\nCreating an auth key with node attributes requires permission to write device posture attributes.\n',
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
  { description: '`capabilities` is a mapping of resources to permissible actions.\n' },
)

export const KeySchema = t.Object(
  {
    id: t.Optional(t.String({ example: 'k123456CNTRL' })),
    key: t.Optional(
      t.String({
        example: 'tskey-auth-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        description: 'The secret key material (only populated at creation time).',
      }),
    ),
    keyType: t.Optional(
      t.UnionEnum(['auth', 'client', 'api', 'federated'], {
        example: 'auth',
        description:
          'The type of key. Can be one of "auth", "client", "federated", or "api".\n- "auth" refers to machine auth keys.\n- "client" refers to OAuth clients.\n- "federated" refers to federated identities.\n- "api" refers to personal API access tokens or tokens generated using an OAuth client or federated identity.\n',
        default: undefined,
      }),
    ),
    expirySeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 7776000,
        description: 'Duration in seconds until the key expires.\nOnly applies to auth keys.\n',
      }),
    ),
    created: t.Optional(t.Date({ example: '2021-12-09T23:22:39Z' })),
    updated: t.Optional(t.Date({ example: '2021-12-09T23:22:39Z' })),
    expires: t.Optional(t.Date({ example: '2022-03-09T23:22:39Z' })),
    revoked: t.Optional(t.Date({ example: '2022-03-12T23:22:39Z' })),
    capabilities: t.Optional(KeyCapabilitiesSchema),
    scopes: t.Optional(
      t.Array(t.String(), {
        example: ['all:read'],
        description:
          'A list of scopes granted to the key.\n\nOnly applies to OAuth clients, API access tokens, and federated identities.\n',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['tag:example'],
        description:
          'A list of tags associated to the trust credential. \nAuth keys created with this client must have these exact tags, or tags owned by the client\'s tags. \nMandatory if the scopes include "devices:core" or "auth_keys". \n\nOnly applies to OAuth clients and federated identities.\n',
      }),
    ),
    description: t.Optional(t.String({ example: 'dev access' })),
    invalid: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Response for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
      }),
    ),
    userId: t.Optional(
      t.String({
        example: 'uscwcTtzzo11DEVEL',
        description:
          'ID of the user who created this key, empty for keys created by trust credentials.\n',
      }),
    ),
    audience: t.Optional(
      t.String({
        example: 'api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL',
        description:
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
      }),
    ),
    issuer: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com',
        description:
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
      }),
    ),
    subject: t.Optional(
      t.String({
        example: 'my-example-subject-*',
        description:
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nThis pattern can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      }),
    ),
    customClaimRules: t.Optional(
      t.Record(t.String(), t.String(), {
        example: {
          exampleAdditionalClaim: 'valueToMatch',
          otherAdditionalClaim: 'valueWithWildcard*',
        },
        description:
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      }),
    ),
  },
  { description: 'An API access token or Auth Key.\n' },
)

export const PostureIntegrationSchema = t.Object(
  {
    provider: t.Optional(
      t.UnionEnum(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone'], {
        example: 'falcon',
        description:
          'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
        default: undefined,
      }),
    ),
    cloudId: t.Optional(
      t.String({
        example: 'us-1',
        description:
          "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
      }),
    ),
    clientId: t.Optional(
      t.String({
        example: 'us-1',
        description:
          "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
      }),
    ),
    tenantId: t.Optional(
      t.String({
        example: 'd1ae389b-5207-43a2-afca-2de6b03ac7e3',
        description:
          'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
      }),
    ),
    clientSecret: t.Optional(
      t.String({
        example: 'as32598d#@%asdf',
        description:
          'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
        writeOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        example: 'pcBEPQVMpki7DEVEL',
        description: 'A unique identifier for the integration (generated by the system).',
        readOnly: true,
      }),
    ),
    configUpdated: t.ReadonlyOptional(
      t.String({
        example: '2024-06-18T13:43:43.239839Z',
        description:
          'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.Object(
        {
          lastSync: t.Optional(
            t.String({
              example: '2024-06-18T08:44:33.872282-05:00',
              description:
                'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
            }),
          ),
          error: t.Optional(
            t.String({
              example:
                "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
              description:
                'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
            }),
          ),
          providerHostCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 98,
              description: 'The number of devices known to the provider.',
            }),
          ),
          matchedCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 11,
              description: 'The number of Tailscale nodes that were matched with provider.',
            }),
          ),
          possibleMatchedCount: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 16,
              description: 'The number of Tailscale nodes with identifiers for matching.',
            }),
          ),
        },
        { description: 'Most recent status for this integration.', readOnly: true },
      ),
    ),
  },
  {
    example: {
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
    description: 'A configured PostureIntegration.',
  },
)

export const UserSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '123456',
        description:
          'The unique identifier for the user.\nSupply this value wherever {userId} is indicated in an endpoint.\n',
      }),
    ),
    displayName: t.Optional(
      t.String({ example: 'Some User', description: 'The name of the user.\n' }),
    ),
    loginName: t.Optional(
      t.String({
        example: 'someuser@example.com',
        description: 'The emailish login name of the user.\n',
      }),
    ),
    profilePicUrl: t.Optional(
      t.String({ example: '', description: 'The profile pic URL for the user.\n' }),
    ),
    tailnetId: t.Optional(
      t.String({ example: 'example.com', description: 'The tailnet that owns the user.\n' }),
    ),
    created: t.Optional(
      t.Date({
        example: '2022-12-01T05:23:30Z',
        description: 'The time the user joined their tailnet.\n',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['member', 'shared'], {
        example: 'member',
        description:
          'The type of relation this user has to the tailnet associated with the request.\n',
        default: undefined,
      }),
    ),
    role: t.Optional(
      t.UnionEnum(
        ['owner', 'member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'],
        {
          example: 'member',
          description:
            'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\n',
          default: undefined,
        },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'idle', 'suspended', 'needs-approval', 'over-billing-limit'], {
        example: 'active',
        description: 'The status of the user.\n',
        default: undefined,
      }),
    ),
    deviceCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4,
        description: 'Number of devices the user owns.\n',
      }),
    ),
    lastSeen: t.Optional(
      t.Date({
        example: '2022-12-01T05:23:30Z',
        description:
          "The later of either:\n- The last time any of the user's nodes were connected to the network.\n- The last time the user authenticated to any tailscale service, including the admin panel.\n",
      }),
    ),
    currentlyConnected: t.Optional(
      t.Boolean({
        example: true,
        description: '`true` when the user has a node currently connected to the control server.\n',
      }),
    ),
  },
  { description: 'Representation of a user within a tailnet.\n' },
)

export const ContactSchema = t.Object(
  {
    email: t.Optional(
      t.String({ example: 'user@example.com', description: "The contact's email address." }),
    ),
    fallbackEmail: t.Optional(
      t.String({
        example: 'otheruser@example.com',
        description: "The email address used when contact's email address has not been verified.",
      }),
    ),
    needsVerification: t.Optional(
      t.Boolean({
        example: true,
        description: "Indicates whether the contact's email address still needs to be verified.",
      }),
    ),
  },
  {
    example: {
      email: 'user@example.com',
      fallbackEmail: 'otheruser@example.com"',
      needsVerification: true,
    },
    description: 'A tailnet contact.',
  },
)

export const WebhookSchema = t.Object({
  endpointId: t.Optional(
    t.String({ example: '123456', description: 'ID of the webhook endpoint.\n' }),
  ),
  endpointUrl: t.Optional(
    t.String({
      example: 'https://example.com/endpoint',
      description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
    }),
  ),
  providerType: t.Optional(
    t.UnionEnum(['slack', 'mattermost', 'googlechat', 'discord'], {
      example: 'slack',
      description:
        'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
      default: undefined,
    }),
  ),
  creatorLoginName: t.Optional(
    t.String({
      example: 'user@example.com',
      description:
        'The login name for the creator of the webhook endpoint.\nIn some cases, such as webhooks created with an OAuth client, this can be blank.\n',
    }),
  ),
  created: t.Optional(
    t.Date({
      example: '2022-12-01T05:23:30Z',
      description: 'The time the webhook endpoint was created.\n',
    }),
  ),
  lastModified: t.Optional(
    t.Date({
      example: '2022-12-01T05:23:30Z',
      description: 'The time the webhook endpoint was last modified.\n',
    }),
  ),
  subscriptions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        example: ['nodeCreated', 'userDeleted'],
        description:
          'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
      },
    ),
  ),
  secret: t.Optional(
    t.String({
      example: 'xxxxx',
      description:
        'The webhook secret associated with the endpoint.\nOnly populated on creation or when the secret is rotated.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n',
    }),
  ),
})

export const ProviderTypeSchema = t.UnionEnum(['slack', 'mattermost', 'googlechat', 'discord'], {
  example: 'slack',
  description:
    'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
  default: undefined,
})

export const SubscriptionsSchema = t.Array(
  t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  {
    example: ['nodeCreated', 'userDeleted'],
    description:
      'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
  },
)

export const TailnetSettingsSchema = t.Object(
  {
    aclsExternallyManagedOn: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
        }),
        t.Null(),
      ]),
    ),
    aclsExternalLink: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://github.com/example/tailnet-policy',
        description:
          'Link to the external tailnet policy definition or management solution for this tailnet.\n',
      }),
    ),
    adminConsoleSessionTimeoutMinutes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 43200,
        example: 180,
        description:
          'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
      }),
    ),
    devicesApprovalOn: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
        }),
        t.Null(),
      ]),
    ),
    devicesAutoUpdatesOn: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
        }),
        t.Null(),
      ]),
    ),
    devicesKeyDurationDays: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 180,
        example: 180,
        description:
          'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
      }),
    ),
    usersApprovalOn: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
        }),
        t.Null(),
      ]),
    ),
    usersRoleAllowedToJoinExternalTailnets: t.Optional(
      t.UnionEnum(['none', 'admin', 'member'], {
        example: 'admin',
        description:
          'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
        default: undefined,
      }),
    ),
    networkFlowLoggingOn: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
        }),
        t.Null(),
      ]),
    ),
    regionalRoutingOn: t.ReadonlyOptional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    routeSelection: t.Optional(
      t.UnionEnum(
        ['active-passive-failover', 'regional-routing', 'regional-routing-failover', 'magicroute'],
        {
          example: 'active-passive-failover',
          description:
            'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
          default: undefined,
        },
      ),
    ),
    postureIdentityCollectionOn: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
        }),
        t.Null(),
      ]),
    ),
    httpsEnabled: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Settings for a tailnet.\n' },
)

export const VIPServiceInfoSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'svc:example', description: 'The unique name of the Service.' }),
    ),
    displayName: t.Optional(
      t.String({
        maxLength: 64,
        example: 'Example Service',
        description:
          'An optional human-readable label for the Service, shown in the Tailscale admin console\nand to clients with access to the Service.\nMust be 64 characters or fewer.\n',
      }),
    ),
    addrs: t.Optional(
      t.Array(t.String(), {
        example: ['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4'],
        description: 'The IP addresses assigned to the Service: the IPv4 followed by the IPv6.\n',
      }),
    ),
    comment: t.Optional(
      t.String({ example: 'Example Service', description: 'An optional comment for the Service.' }),
    ),
    ports: t.Optional(
      t.Array(t.String(), {
        example: ['tcp:80', 'tcp:443'],
        description:
          'A list of protocol:port pairs to be exposed by the Service.\n\nThe only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.\n',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['tag:example'],
        description: 'A list of optional tags associated with the Service.',
      }),
    ),
  },
  {
    description:
      'An information summary for a Service.\n\nEach Service has a unique name within the tailnet, one IPv4 and one IPv6 address, optional comment, list of ports, \nand optional tags.\n',
  },
)

export const VIPServiceInfoPutSchema = t.Intersect([
  t.Object({
    addrs: t.Optional(
      t.Array(t.String(), {
        example: ['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4'],
        description:
          'The IP addresses assigned to the Service.\n\n- For new Services: either unset or a single IPv4 to assign the Service.\n- For existing Services: an IPv4 and an IPv6. The IPv4 can be updated, but not the IPv6.\n',
      }),
    ),
  }),
  VIPServiceInfoSchema,
])

export const ServiceHostInfoSchema = t.Object(
  {
    stableNodeID: t.Optional(
      t.String({
        example: 'n292kg92CNTRL',
        description: 'The preferred identifier for a device.\n',
      }),
    ),
    approvalLevel: t.Optional(
      t.UnionEnum(['not-approved', 'approved:auto', 'approved:manual'], {
        description: 'The approval level of the device hosting the Service.\n',
        default: undefined,
      }),
    ),
    configured: t.Optional(
      t.String({
        example: 'ready',
        description: 'The configuration status of the device hosting the Service.',
      }),
    ),
  },
  { description: 'An information summary for a device hosting a Service.\n' },
)

export const VIPServiceApprovalSchema = t.Object(
  {
    approved: t.Optional(
      t.Boolean({ description: 'Indicates whether the Service is approved on the device.\n' }),
    ),
    autoApproved: t.Optional(
      t.Boolean({
        description: 'Indicates whether the Service was auto-approved by an auto-approver.\n',
      }),
    ),
  },
  { description: 'The approval status of a Service on a specific device.\n' },
)

export const OAuthAppSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'a123456CNTRL',
      description: 'The unique identifier for the OAuth app.\n',
    }),
  ),
  name: t.Optional(
    t.String({
      pattern: '^[a-zA-Z0-9._-]+$',
      minLength: 3,
      maxLength: 50,
      example: 'my-oauth-app',
      description:
        'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 300,
      example: 'An OAuth app used to provision devices.',
      description:
        'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
    }),
  ),
  redirectURIs: t.Optional(
    t.Array(t.String(), {
      example: ['https://example.com/oauth/callback'],
      description:
        'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
    }),
  ),
  scopes: t.Optional(
    t.Array(t.String(), {
      example: ['auth_keys:create'],
      description:
        'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
    }),
  ),
  allowedNodeAttributes: t.Optional(
    t.Array(t.String(), {
      example: ['custom:myattribute'],
      description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
    }),
  ),
  clientSecret: t.Optional(
    t.String({
      example: 'xxxxx',
      description:
        'The client secret for the OAuth app.\nOnly populated when the app is created and cannot be retrieved afterwards.\n',
    }),
  ),
  created: t.Optional(
    t.Date({
      example: '2022-12-01T05:23:30Z',
      description: 'The time the OAuth app was created.\n',
    }),
  ),
  updated: t.Optional(
    t.Date({
      example: '2022-12-01T05:23:30Z',
      description: 'The time the OAuth app was last updated.\n',
    }),
  ),
})

export const NameSchema = t.String({
  pattern: '^[a-zA-Z0-9._-]+$',
  minLength: 3,
  maxLength: 50,
  example: 'my-oauth-app',
  description:
    'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
})

export const DescriptionSchema = t.String({
  maxLength: 300,
  example: 'An OAuth app used to provision devices.',
  description: 'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
})

export const RedirectURIsSchema = t.Array(t.String(), {
  example: ['https://example.com/oauth/callback'],
  description:
    'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
})

export const ScopesSchema = t.Array(t.String(), {
  example: ['auth_keys:create'],
  description:
    'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
})

export const AllowedNodeAttributesSchema = t.Array(t.String(), {
  example: ['custom:myattribute'],
  description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
})

export const OrganizationTailnetSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'T123456CNTRL',
      description: 'A stable, globally unique identifier for the tailnet.',
    }),
  ),
  displayName: t.Optional(
    t.String({ example: 'Production staging', description: "The tailnet's display name." }),
  ),
  orgId: t.Optional(
    t.String({
      example: 'o123456CNTRL',
      description: 'A stable, globally unique identifier for the organization.',
    }),
  ),
  createdAt: t.Optional(
    t.Date({
      example: '2025-01-01T12:00:00Z',
      description: 'RFC3339 timestamp of when the tailnet was created.',
    }),
  ),
})

export const ListOrganizationTailnetsResponseSchema = t.Object({
  tailnets: t.Optional(
    t.Array(OrganizationTailnetSchema, { description: 'Tailnets in the organization.' }),
  ),
  cursor: t.Optional(
    t.String({
      example: 'eyJhZnRlciI6IlQxMjM0NTZDTlRSTCJ9',
      description: 'Opaque pagination cursor for the next page.',
    }),
  ),
  totalCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'Total number of tailnets in the organization.',
    }),
  ),
})

export const CreateOrganizationTailnetRequestSchema = t.Object({
  displayName: t.String({
    example: 'Production staging',
    description:
      'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
  }),
})

export const TailnetOAuthClientSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: 'k123456CNTRL',
        description: 'A stable, globally unique identifier for the OAuth client.',
      }),
    ),
    secret: t.Optional(
      t.String({
        example: 'tskey-client-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        description: 'The OAuth client secret.',
      }),
    ),
  },
  {
    description:
      'OAuth client credentials with the `all` scope for the newly created tailnet. The secret is returned only once.\n',
  },
)

export const CreateOrganizationTailnetResponseSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'T123456CNTRL',
      description: 'A stable, globally unique identifier for the tailnet.',
    }),
  ),
  displayName: t.Optional(
    t.String({
      example: 'Production staging',
      description: 'The tailnet name provided in the request.',
    }),
  ),
  orgId: t.Optional(
    t.String({
      example: 'o123456CNTRL',
      description: 'A stable, globally unique identifier for the organization.',
    }),
  ),
  dnsName: t.Optional(
    t.String({
      example: 'tail1234.ts.net',
      description:
        'The DNS suffix used to construct fully qualified domain names for devices in this tailnet.',
    }),
  ),
  createdAt: t.Optional(
    t.Date({
      example: '2025-01-01T12:00:00Z',
      description: 'RFC3339 timestamp of when the tailnet was created.',
    }),
  ),
  oauthClient: t.Optional(TailnetOAuthClientSchema),
  alreadyExists: t.Optional(
    t.Boolean({ example: true, description: 'True if the requested tailnet already exists.' }),
  ),
})
