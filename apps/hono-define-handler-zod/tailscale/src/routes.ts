import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeviceSchema = z
  .object({
    addresses: z
      .array(z.string())
      .meta({
        description:
          'A list of Tailscale IP addresses for the device,\nincluding both IPv4 (formatted as 100.x.y.z)\nand IPv6 (formatted as fd7a:115c:a1e0:a:b:c:d:e) addresses.\n',
        examples: [['100.87.74.78', 'fd7a:115c:a1e0:ac82:4843:ca90:697d:c36e']],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The legacy identifier for a device; you\ncan supply this value wherever {deviceId} is indicated in the\nendpoint. Note that although "id" is still accepted, "nodeId" is\npreferred.\n',
        examples: ['92960230385'],
      })
      .exactOptional(),
    nodeId: z
      .string()
      .meta({
        description:
          'The preferred identifier for a device;\nsupply this value wherever {deviceId} is indicated in the endpoint.\n',
        examples: ['n292kg92CNTRL'],
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'The user who registered the node. For untagged nodes,\n this user is the device owner.\n',
        examples: ['amelie@example.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
        examples: ['pangolin.tailfe8c.ts.net'],
      })
      .exactOptional(),
    hostname: z
      .string()
      .meta({
        description:
          'The machine name in the admin console.\nLearn more about machine names at https://tailscale.com/docs/concepts/machine-names.\n',
        examples: ['pangolin'],
      })
      .exactOptional(),
    clientVersion: z
      .string()
      .meta({
        description:
          'The version of the Tailscale client\nsoftware; this is empty for external devices.\n',
        examples: ['v1.36.0'],
      })
      .exactOptional(),
    updateAvailable: z
      .boolean()
      .meta({
        description:
          "'true' if a Tailscale client version\nupgrade is available. This value is empty for external devices.\n",
        examples: [false],
      })
      .exactOptional(),
    os: z
      .string()
      .meta({
        description: 'The operating system that the device is running.\n',
        examples: ['linux'],
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date on which the device was added\nto the tailnet; this is empty for external devices.\n',
        examples: ['2022-12-01T05:23:30Z'],
      })
      .exactOptional(),
    connectedToControl: z
      .boolean()
      .meta({
        description:
          'Indicates if the device recently maintained a TCP connection to the Tailscale control server.\n',
        examples: [true],
      })
      .exactOptional(),
    lastSeen: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the device was last connected to the Tailscale control server. Omitted if the device has never been online or `connectedToControl` is true.\n',
        examples: ['2022-12-01T05:23:30Z'],
      })
      .exactOptional(),
    keyExpiryDisabled: z
      .boolean()
      .meta({
        description:
          "'true' if the keys for the device will not expire.\nLearn more at https://tailscale.com/docs/features/access-control/key-expiry.\n",
        examples: [false],
      })
      .exactOptional(),
    expires: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The expiration date of the device's auth key.\nLearn more about key expiry at https://tailscale.com/docs/features/access-control/key-expiry.\n",
        examples: ['2023-05-30T04:44:05Z'],
      })
      .exactOptional(),
    authorized: z
      .boolean()
      .meta({
        description:
          "'true' if the device has been authorized to join the tailnet; otherwise, 'false'.\nLearn more about device authorization at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
        examples: [false],
      })
      .exactOptional(),
    isExternal: z
      .boolean()
      .meta({
        description:
          "'true', indicates that a device is not a member of the tailnet, but is shared in to the tailnet;\nif 'false', the device is a member of the tailnet.\nLearn more about node sharing at https://tailscale.com/docs/features/sharing.\n",
        examples: [false],
      })
      .exactOptional(),
    multipleConnections: z
      .boolean()
      .meta({
        description:
          "'true', indicates that multiple devices are currently connected using the same node key, which is usually a sign of node state being copied between machines.\nIf only one device is connected using this node's key, the field is omitted.\nIf the number of live connections goes back to 0 or 1, this field is also omitted, meaning it's not sticky. In case an attacker steals node state from a legitimate node, they can mask their activities by not connecting concurrently with the legitimate node.\n",
        examples: [true],
      })
      .exactOptional(),
    machineKey: z
      .string()
      .meta({
        description:
          'For internal use and is not required for any API operations.\nThis value is empty for external devices.\n',
        examples: [''],
      })
      .exactOptional(),
    nodeKey: z
      .string()
      .meta({
        description:
          'Mostly for internal use, required for select operations, such as adding a node to a locked tailnet.\nLearn about tailnet locks at https://tailscale.com/docs/features/tailnet-lock.\n',
        examples: ['nodekey:01234567890abcdef'],
      })
      .exactOptional(),
    blocksIncomingConnections: z
      .boolean()
      .meta({
        description:
          '\'true\' if the device is not allowed to accept any connections over Tailscale, including pings.\nLearn more in the "Allow incoming connections" section of https://tailscale.com/docs/features/client/manage-preferences.\n',
        examples: [false],
      })
      .exactOptional(),
    enabledRoutes: z
      .array(z.string())
      .meta({
        description:
          'The subnet routes for this device that have been approved by a tailnet admin.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
        examples: [['10.0.0.0/16', '192.168.1.0/24']],
      })
      .exactOptional(),
    advertisedRoutes: z
      .array(z.string())
      .meta({
        description:
          'The subnets this device requests to expose.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
        examples: [['10.0.0.0/16', '192.168.1.0/24']],
      })
      .exactOptional(),
    clientConnectivity: z
      .object({
        endpoints: z
          .array(z.string())
          .meta({
            description: "Client's magicsock UDP IP:port endpoints (IPv4 or IPv6).\n",
            examples: [['199.9.14.201:59128', '192.68.0.21:59128']],
          })
          .exactOptional(),
        mappingVariesByDestIP: z
          .boolean()
          .meta({
            description: "'true' if the host's NAT mappings vary based on the destination IP.\n",
            examples: [false],
          })
          .exactOptional(),
        latency: z
          .record(
            z.string(),
            z.object({
              preferred: z
                .boolean()
                .meta({
                  description:
                    "'true' for the node's preferred DERP server for incoming traffic.\n",
                })
                .exactOptional(),
              latencyMs: z
                .float32()
                .meta({ description: 'Current latency to DERP server.\n' })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Map of DERP server locations and their current latency.',
            examples: [
              {
                Dallas: { latencyMs: 60.463043 },
                'New York City': { preferred: true, latencyMs: 31.323811 },
              },
            ],
          })
          .exactOptional(),
        clientSupports: z
          .object({
            hairPinning: z
              .boolean()
              .nullable()
              .meta({
                description: 'This information is no longer tracked and will always be null.\n',
                examples: [null],
              })
              .exactOptional(),
            ipv6: z
              .boolean()
              .nullable()
              .meta({
                description:
                  "'true' if the device OS supports IPv6,\nregardless of whether IPv6 internet connectivity is available.\n",
                examples: [false],
              })
              .exactOptional(),
            pcp: z
              .boolean()
              .nullable()
              .meta({
                description: "'true' if PCP port-mapping service exists on your router.\n",
                examples: [false],
              })
              .exactOptional(),
            pmp: z
              .boolean()
              .nullable()
              .meta({
                description: "'true' if NAT-PMP port-mapping service exists on your router.\n",
                examples: [false],
              })
              .exactOptional(),
            udp: z
              .boolean()
              .nullable()
              .meta({
                description:
                  "'true' if UDP traffic is enabled on the current network;\nif 'false', Tailscale may be unable to make direct connections, and will rely on our DERP servers.\n",
                examples: [false],
              })
              .exactOptional(),
            upnp: z
              .boolean()
              .nullable()
              .meta({
                description: "'true' if UPnP port-mapping service exists on your router.\n",
                examples: [false],
              })
              .exactOptional(),
          })
          .meta({ description: 'Identifies features supported by the client.\n' })
          .exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Lets you assign an identity to a device that is separate from human users, and use it as part of an ACL to restrict access.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\nThis value is empty for external devices.\nLearn more about tags at https://tailscale.com/docs/features/tags.\n',
        examples: [['tag:golink']],
      })
      .exactOptional(),
    tailnetLockError: z
      .string()
      .meta({
        description:
          'Indicates an issue with the tailnet lock node-key signature on this device.\nThis field is only populated when tailnet lock is enabled.\n',
        examples: [''],
      })
      .exactOptional(),
    tailnetLockKey: z
      .string()
      .meta({
        description:
          "The node's tailnet lock key.\nEvery node generates a tailnet lock key (so the value will be present) even if tailnet lock is not enabled.\nLearn more about tailnet lock at https://tailscale.com/docs/features/tailnet-lock.\n",
        examples: [''],
      })
      .exactOptional(),
    sshEnabled: z
      .boolean()
      .meta({
        description:
          "'true' if Tailscale SSH is enabled on this device.\nLearn more about Tailscale SSH at https://tailscale.com/docs/features/tailscale-ssh.\n",
        examples: [false],
      })
      .exactOptional(),
    postureIdentity: z
      .object({
        serialNumbers: z
          .array(z.string())
          .meta({ examples: [['CP74LFQJXM']] })
          .exactOptional(),
        disabled: z.boolean().exactOptional(),
      })
      .meta({
        description:
          'Contains extra identifiers from the device when the tailnet it is connected to has device posture identification collection enabled.\nIf the device has not opted-in to posture identification collection, this will contain {"disabled": true}.\nLearn more about posture identity at https://tailscale.com/docs/features/access-control/device-management/how-to/manage-identity.\n',
        examples: [{ serialNumbers: ['CP74LFQJXM'] }],
      })
      .exactOptional(),
    postureStatus: z
      .object({
        passing: z
          .boolean()
          .meta({ description: 'Reports whether the device is passing this posture.' })
          .exactOptional(),
        impacting: z
          .boolean()
          .meta({
            description:
              'Whether the status of this posture affects the connectivity of the device.',
          })
          .exactOptional(),
        failingAssertions: z
          .array(z.string())
          .meta({
            description:
              'List of posture assertions the device is failing. Empty if the device is passing.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Reports the status of a single posture for a device.\n' })
      .exactOptional(),
    isEphemeral: z
      .boolean()
      .meta({
        description:
          "'true' if the device is ephemeral.\nLearn more about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n",
        examples: [false],
      })
      .exactOptional(),
    distro: z
      .object({
        name: z
          .string()
          .meta({
            description: 'The operating system distribution that the device is running.\n',
            examples: ['ubuntu'],
          })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description: 'The operating system distribution version that the device is running.\n',
            examples: ['25.04'],
          })
          .exactOptional(),
        codeName: z
          .string()
          .meta({
            description:
              'The operating system distribution code name that the device is running.\n',
            examples: ['Plucky Puffin'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'distro provides details of the operating system distribution, if available.\n',
        examples: [{ name: 'ubuntu', version: '25.04', codeName: 'Plucky Puffin' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Tailscale device (sometimes referred to as *node* or *machine*), is any computer or mobile device that joins a tailnet.\n\nEach device has a unique ID (`nodeId` in the schema below) that is used to identify the device in API calls.\nThis ID can be found by going to the [Machines](https://login.tailscale.com/admin/machines) page in the admin console,\nselecting the relevant device, then finding the ID in the Machine Details section.\nYou can also [list all devices](#tag/devices/get/tailnet/{tailnet}/devices) in the tailnet to get their `nodeId` values.\n',
  })

export type Device = z.infer<typeof DeviceSchema>

export const ErrorSchema = z.object({ message: z.string() })

export type Error = z.infer<typeof ErrorSchema>

export const DeviceRoutesSchema = z.object({
  advertisedRoutes: z
    .array(z.string())
    .meta({
      description: 'The subnets this device requests to expose.\n',
      examples: [['10.0.0.0/16', '192.168.1.0/24']],
    })
    .exactOptional(),
  enabledRoutes: z
    .array(z.string())
    .meta({
      description:
        'The subnet routes for this device that have been approved by a tailnet admin.\n',
      examples: [['10.0.0.0/16', '192.168.1.0/24']],
    })
    .exactOptional(),
})

export type DeviceRoutes = z.infer<typeof DeviceRoutesSchema>

export const DevicePostureAttributesSchema = z
  .object({
    attributes: z
      .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
      .meta({
        description:
          'Contains all the posture attributes assigned to a node.\nAttribute values can be strings, numbers or booleans.\n',
      })
      .exactOptional(),
    expiries: z
      .record(
        z.string(),
        z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Expiry time for a given posture attribute.',
            examples: ['2022-12-01T05:23:30Z'],
          }),
      )
      .meta({ description: 'Contains the expiry time for each posture attribute, if set.\n' })
      .exactOptional(),
  })
  .meta({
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
  })

export type DevicePostureAttributes = z.infer<typeof DevicePostureAttributesSchema>

export const DeviceInviteSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the invite.\nSupply this value wherever {deviceInviteId} is indicated in the endpoint.\n',
        examples: ['12346'],
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The creation time of the invite.\n',
        examples: ['2024-04-03T21:38:49.333829261Z'],
      })
      .exactOptional(),
    tailnetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the tailnet to which the shared device belongs.\n',
        examples: [59954],
      })
      .exactOptional(),
    deviceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the device being shared.\n', examples: [11055] })
      .exactOptional(),
    sharerId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the user who created the share invite.\n',
        examples: [22012],
      })
      .exactOptional(),
    multiUse: z
      .boolean()
      .meta({
        description: 'Specifies whether this device invite can be accepted\nmore than once.\n',
        examples: [false],
      })
      .exactOptional(),
    allowExitNode: z
      .boolean()
      .meta({
        description:
          'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
        examples: [false],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
        examples: ['user@example.com'],
      })
      .exactOptional(),
    lastEmailSentAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
        examples: ['2024-04-03T21:38:49.333829261Z'],
      })
      .exactOptional(),
    inviteUrl: z
      .string()
      .meta({
        description:
          'The link to accept the invite.\nAnyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n',
        examples: ['https://login.tailscale.com/admin/invite/<code>'],
      })
      .exactOptional(),
    accepted: z
      .boolean()
      .meta({ description: '`true` when the share invite has been accepted.\n', examples: [false] })
      .exactOptional(),
    acceptedBy: z
      .object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The ID of the user who accepted the share invite.\n',
            examples: [33223],
          })
          .exactOptional(),
        loginName: z
          .string()
          .meta({
            description: 'The login name of the user who accepted the share invite.\n',
            examples: ['someone@example.com'],
          })
          .exactOptional(),
        profilePicUrl: z
          .string()
          .meta({
            description: 'The profile pic URL for the user who accepted the share invite.\n',
            examples: [''],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Set when the invite has been accepted.\nIt holds information about the user who accepted the share invite.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A device invite is an invitation that shares a device with an external\nuser (a user not in the device's tailnet).\n\nEach device invite has a unique ID that is used to identify the invite\nin API calls. You can find all device invite IDs for a particular device\nby [listing all device invites](#tag/deviceinvites/POST/device/{deviceId}/device-invites)\nfor a device.\n",
  })

export type DeviceInvite = z.infer<typeof DeviceInviteSchema>

export const UserInviteSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the invite.\nSupply this value wherever `userInviteId` is indicated in the endpoint.\n',
        examples: ['12346'],
      }),
    role: z
      .enum(['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'])
      .meta({
        description:
          'The tailnet user role to assign to the invited user upon accepting the invite.\n',
        examples: ['admin'],
      }),
    tailnetId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the tailnet to which the user was invited.\n',
        examples: [59954],
      }),
    inviterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the user who created the invite.\n', examples: [22012] }),
    email: z
      .string()
      .meta({
        description:
          'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
        examples: ['user@example.com'],
      })
      .exactOptional(),
    lastEmailSentAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
        examples: ['2024-04-03T21:38:49.333829261Z'],
      })
      .exactOptional(),
    inviteUrl: z
      .string()
      .meta({
        description:
          "Included when `email` is not part of the tailnet's domain,\nor when `email` is empty. It is the link to accept the invite.\n\nWhen included, anyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n\nWhen `email` is part of the tailnet's domain (has the same @domain.com\nsuffix as the tailnet), the user can join the tailnet automatically by\nlogging in with their domain email at https://login.tailscale.com/start.\nThey'll be assigned the specified `role` upon signing in for the first\ntime.\n",
        examples: ['https://login.tailscale.com/admin/invite/<code>'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A user invite is an active invitation that lets a user join a tailnet\nwith a preassigned [user role](https://tailscale.com/docs/reference/user-roles).\n\nEach user invite has a unique ID that is used to identify the invite\nin API calls. You can find all user invite IDs for a particular tailnet\nby [listing user invites](#tag/userinvites/get/tailnet/{tailnet}/user-invites).\n',
  })

export type UserInvite = z.infer<typeof UserInviteSchema>

export const ConfigurationAuditLogSchema = z
  .object({
    eventTime: z
      .string()
      .meta({
        description: 'Timestamp of the audit log event, in RFC 3339 format.',
        examples: ['2024-06-06T15:25:26.583893Z'],
      }),
    type: z.literal('CONFIG').meta({ description: 'The type of log (always "CONFIG").' }),
    deferredAt: z
      .string()
      .meta({
        description:
          'Timestamp recording the time that the audit log rate limiter enqueued the record to be logged at a future time, in RFC 3339 format.',
        examples: ['0001-01-01T00:00:00Z'],
      })
      .exactOptional(),
    eventGroupID: z
      .string()
      .meta({
        description:
          'Identifier assigned to one or more audit log events, all of which are the result of a single operation.',
        examples: ['0378d8f57300d172ef7ae3826e097ef0'],
      }),
    origin: z
      .enum([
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
      ])
      .meta({
        description:
          'The initiator of the action that generated the event, typically an API or user interface, like the Tailscale admin panel.',
        examples: ['ADMIN_CONSOLE'],
      }),
    actor: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID (user ID or node ID) of the actor.',
            examples: ['uZKk3KSfrH11DEVEL'],
          })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'The entity type of the actor.', examples: ['USER'] })
          .exactOptional(),
        loginName: z
          .string()
          .meta({
            description: 'The login name of the actor at time of the action.',
            examples: ['lion.dahlia.armadillo@example.com'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The display name of the actor at time of the action.' })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({
            description:
              'Indicates the tags owning a node. Its value is only set if `type` is `NODE`.',
            examples: [['server', 'datacenter1']],
          })
          .exactOptional(),
      })
      .meta({ description: 'The person who caused the action related to this event.' }),
    target: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The unique ID (user id, tailnet SID, or node id) of the target.',
            examples: ['nBLYviWLGB21DEVEL'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Name of the entity at time of the action.',
            examples: ['silver-robin-horse-albatross-armadillo.taile18a.ts.net'],
          })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'The entity type of Target.', examples: ['NODE'] })
          .exactOptional(),
        isEphemeral: z
          .boolean()
          .meta({
            description:
              'Indicates whether the target is ephemeral. Its value should only be set if `type` is `NODE``.',
            examples: [true],
          })
          .exactOptional(),
        property: z
          .enum([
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
          ])
          .meta({
            description:
              "The property name on this target which was updated by the event. When empty, the event didn't update any fields on this target.",
            examples: ['ALLOWED_IPS'],
          })
          .exactOptional(),
      })
      .meta({ description: "The object of this event's action." }),
    action: z
      .enum([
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
      ])
      .meta({
        description: 'The type of change attempted against the `target`.',
        examples: ['CREATE'],
      }),
    old: z
      .union([z.string(), z.number(), z.int(), z.boolean(), z.array(z.any()), z.object({})])
      .meta({ description: 'The value of `target.property`` prior to the event.' })
      .exactOptional(),
    new: z
      .union([z.string(), z.number(), z.int(), z.boolean(), z.array(z.any()), z.object({})])
      .meta({ description: 'The value of `target.property` after the event.' })
      .exactOptional(),
    actionDetails: z
      .string()
      .meta({
        description:
          'Additional information about the event, such as a client-provided reason, if it exists.',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({
        description:
          'Provided when the configuration change failed to be completed. It is a user-presentable reason for the failure.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type ConfigurationAuditLog = z.infer<typeof ConfigurationAuditLogSchema>

export const ConnectionCountsSchema = z.object({
  proto: z
    .enum([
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
    ])
    .meta({ description: 'IP protocol name (or number if no name used).', examples: ['ipv4'] })
    .exactOptional(),
  src: z
    .string()
    .meta({ description: 'Source addr:port.', examples: ['108.86.185.125:52343'] })
    .exactOptional(),
  dst: z
    .string()
    .meta({ description: 'Destination addr:port.', examples: ['108.86.185.126:443'] })
    .exactOptional(),
  txPkts: z
    .int()
    .meta({ description: 'Number of packets sent.', examples: [10] })
    .exactOptional(),
  txBytes: z
    .int()
    .meta({ description: 'Number of bytes sent.', examples: [1000] })
    .exactOptional(),
  rxPkts: z
    .int()
    .meta({ description: 'Number of packets received.', examples: [10] })
    .exactOptional(),
  rxBytes: z
    .int()
    .meta({ description: 'Number of bytes received.', examples: [1000] })
    .exactOptional(),
})

export type ConnectionCounts = z.infer<typeof ConnectionCountsSchema>

export const NetworkFlowLogSchema = z
  .object({
    logged: z
      .string()
      .meta({
        description: 'Timestamp of the flow log, in RFC 3339 format.',
        examples: ['2024-06-06T15:27:26.583893Z'],
      })
      .exactOptional(),
    nodeId: z
      .string()
      .meta({ description: 'Identifier of the node.', examples: ['nBLYviWLGB21DEVEL'] })
      .exactOptional(),
    start: z
      .string()
      .meta({
        description: 'Time at which flow started, in RFC 3339 format.',
        examples: ['2024-06-06T15:25:26.583893Z'],
      })
      .exactOptional(),
    end: z
      .string()
      .meta({
        description: 'Time at which flow ended, in RFC 3339 format.',
        examples: ['2024-06-06T15:26:26.583893Z'],
      })
      .exactOptional(),
    virtualTraffic: z.array(ConnectionCountsSchema).exactOptional(),
    subnetTraffic: z.array(ConnectionCountsSchema).exactOptional(),
    exitTraffic: z.array(ConnectionCountsSchema).exactOptional(),
    physicalTraffic: z.array(ConnectionCountsSchema).exactOptional(),
  })
  .meta({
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
  })

export type NetworkFlowLog = z.infer<typeof NetworkFlowLogSchema>

export const LogTypeSchema = z
  .enum(['configuration', 'network'])
  .meta({ description: 'The type of log for logging endpoints.\n', examples: ['configuration'] })

export type LogType = z.infer<typeof LogTypeSchema>

export const LogstreamEndpointPublishingStatusSchema = z
  .object({
    lastActivity: z
      .string()
      .meta({
        description: 'Timestamp of the most recent publishing activity, in RFC 3339 format.',
        examples: ['2024-06-10T15:42:13.984555636Z'],
      }),
    lastError: z
      .string()
      .meta({
        description: 'The most recent error (if any).',
        examples: ['Something went wrong.'],
      }),
    maxBodySize: z
      .int()
      .meta({ description: 'The size of the largest single request body.', examples: [524288] }),
    numBytesSent: z
      .int()
      .meta({ description: 'Total bytes published across all requests.', examples: [17238983] }),
    numEntriesSent: z
      .int()
      .meta({ description: 'The total number of entries published.', examples: [8363] }),
    numSpoofedEntries: z
      .int()
      .meta({
        description:
          'The number of spoofed entries published. A spoofed entry is one that failed to validate because we did not see receive a matching flow log from the other side of the connection.',
        examples: [0],
      }),
    numTotalRequests: z
      .int()
      .meta({
        description: 'The total number of requests made to the streaming endpoint.',
        examples: [10610],
      }),
    numFailedRequests: z
      .int()
      .meta({
        description: 'The total number of requests to the streaming endpoint that have failed.',
        examples: [5434],
      }),
    rateBytesSent: z
      .number()
      .meta({
        description:
          'The exponentially weighted moving average rate at which data is being streamed to the endpoint, in bytes per second.',
        examples: [3.524073767296142],
      }),
    rateEntriesSent: z
      .number()
      .meta({
        description:
          'The exponentially weighted moving average rate at which entries are being sent to the endpoint, in entries per second.',
        examples: [0.008564949767446907],
      }),
    rateTotalRequests: z
      .number()
      .meta({
        description:
          'The exponentially weighted moving average rate at which requests are being made to the endpoint, in requests per second.',
        examples: [0.0037038341100629453],
      }),
    rateFailedRequests: z
      .number()
      .meta({
        description:
          'The exponentially weighted moving average rate at which requests are failing, in requests per second.',
        examples: [4.1431119220540763e-157],
      }),
  })
  .meta({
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
  })

export type LogstreamEndpointPublishingStatus = z.infer<
  typeof LogstreamEndpointPublishingStatusSchema
>

export const LogstreamEndpointConfigurationSchema = z
  .object({
    logType: LogTypeSchema.meta({
      description: 'The type of log that is streamed to this endpoint.',
      readOnly: true,
    }).exactOptional(),
    destinationType: z
      .enum(['splunk', 'elastic', 'panther', 'cribl', 'crowdstrike', 'datadog', 'axiom', 's3'])
      .meta({
        description: 'The type of system to which logs are being streamed.',
        examples: ['elastic'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
        examples: ['http://100.71.134.73:80/config-log-datastream'],
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description: 'The username with which log streams to this endpoint are authenticated.',
        examples: ['myusername'],
      })
      .exactOptional(),
    uploadPeriodMinutes: z
      .int()
      .max(1440)
      .meta({
        description:
          'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
        examples: [5],
      })
      .exactOptional(),
    compressionFormat: z
      .enum(['zstd', 'gzip', 'none'])
      .meta({
        description:
          'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
        examples: ['zstd'],
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'The token/password with which log streams to this endpoint should be authenticated.',
        examples: ['mytoken'],
        writeOnly: true,
      })
      .exactOptional(),
    s3Bucket: z
      .string()
      .meta({
        description: 'The S3 bucket name. Required if the destinationType is `s3`.',
        examples: ['mycompany-mybucket'],
      })
      .exactOptional(),
    s3Region: z
      .string()
      .meta({
        description:
          'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
        examples: ['us-east-1'],
      })
      .exactOptional(),
    s3KeyPrefix: z
      .string()
      .meta({
        description: 'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
      })
      .exactOptional(),
    s3AuthenticationType: z
      .enum(['accesskey', 'rolearn'])
      .meta({
        description:
          'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
      })
      .exactOptional(),
    s3AccessKeyId: z
      .string()
      .meta({
        description:
          'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
      })
      .exactOptional(),
    s3SecretAccessKey: z
      .string()
      .meta({
        description:
          'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
        writeOnly: true,
      })
      .exactOptional(),
    s3RoleArn: z
      .string()
      .meta({
        description:
          'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
      })
      .exactOptional(),
    s3ExternalId: z
      .string()
      .meta({
        description:
          'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
        readOnly: true,
      })
      .exactOptional(),
    gcsBucket: z
      .string()
      .meta({ description: 'The GCS bucket name. Required if the destinationType is `gcs`.' })
      .exactOptional(),
    gcsKeyPrefix: z
      .string()
      .meta({ description: 'An optional GCS key prefix to append to the GCS bucket name.' })
      .exactOptional(),
    gcsScopes: z
      .array(z.string())
      .meta({ description: 'The GCS scopes needed to be able to write to the GCS bucket.' })
      .exactOptional(),
    gcsCredentials: z
      .string()
      .meta({
        description:
          'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The current configuration of a log streaming endpoint.',
    examples: [
      {
        logType: 'configuration',
        destinationType: 'elastic',
        url: 'http://100.71.134.73:80/config-log-datastream',
        user: 'myusername',
      },
    ],
  })

export type LogstreamEndpointConfiguration = z.infer<typeof LogstreamEndpointConfigurationSchema>

export const AwsExternalIdSchema = z
  .object({
    externalId: z
      .string()
      .meta({
        description:
          'The external id that Tailscale will supply to AWS when authenticating using role-based authentication.',
        examples: ['60fe9ce7-7791-4ab3-ab34-4294f5972725'],
      })
      .exactOptional(),
    tailscaleAwsAccountId: z
      .string()
      .meta({
        description:
          'The AWS account id that Tailscale will supply to AWS when authenticating using role-based authentication.',
        examples: ['001234567890'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'An external ID for use in authenticating to AWS using role-based authentication.',
    examples: [
      { externalId: '60fe9ce7-7791-4ab3-ab34-4294f5972725', tailscaleAwsAccountId: '001234567890' },
    ],
  })

export type AwsExternalId = z.infer<typeof AwsExternalIdSchema>

export const DnsPreferencesSchema = z.object({
  magicDNS: z
    .boolean()
    .meta({ description: 'Whether MagicDNS is active for this tailnet.\n', examples: [true] }),
})

export type DnsPreferences = z.infer<typeof DnsPreferencesSchema>

export const DnsSearchPathsSchema = z.object({
  searchPaths: z
    .array(z.string())
    .meta({
      description: 'The search domains for the given tailnet.\n',
      examples: [['user1.example.com', 'user2.example.com']],
    }),
})

export type DnsSearchPaths = z.infer<typeof DnsSearchPathsSchema>

export const SplitDnsSchema = z
  .record(z.string(), z.array(z.string()).nullable())
  .meta({
    description: 'Map of domain names to lists of nameservers or to `null`.\n',
    examples: [{ 'example.com': ['1.1.1.1', '1.2.3.4'], 'other.com': ['2.2.2.2'] }],
  })

export type SplitDns = z.infer<typeof SplitDnsSchema>

export const DnsConfigurationResolverSchema = z.object({
  address: z
    .string()
    .meta({ description: 'IPv4 or IPv6 address of the DNS resolver.\n', examples: ['1.1.1.1'] })
    .exactOptional(),
  useWithExitNode: z
    .boolean()
    .meta({
      description:
        'If true, this resolver should still be used when a device is configured to use a Tailscale exit node. Requires Tailscale v1.88.1 or later.\n',
      examples: [true],
    })
    .exactOptional(),
})

export type DnsConfigurationResolver = z.infer<typeof DnsConfigurationResolverSchema>

export const DnsConfigurationPreferencesSchema = z.object({
  overrideLocalDNS: z
    .boolean()
    .meta({
      description:
        'If true, resolvers in `nameservers` override the local OS DNS configuration; if false, local resolvers are used.\n',
      examples: [true],
    })
    .exactOptional(),
  magicDNS: z
    .boolean()
    .meta({ description: 'Whether MagicDNS is enabled for this tailnet.\n', examples: [true] })
    .exactOptional(),
})

export type DnsConfigurationPreferences = z.infer<typeof DnsConfigurationPreferencesSchema>

export const DnsConfigurationSchema = z.object({
  nameservers: z
    .array(DnsConfigurationResolverSchema)
    .meta({
      description:
        'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
      examples: [
        [
          { address: '8.8.8.8', useWithExitNode: true },
          { address: '1.1.1.1', useWithExitNode: false },
        ],
      ],
    })
    .exactOptional(),
  splitDNS: z
    .record(z.string(), z.array(DnsConfigurationResolverSchema).nullable())
    .meta({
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
    })
    .exactOptional(),
  searchPaths: z
    .array(z.string())
    .meta({
      description: 'Search domain paths to apply.\n',
      examples: [['user1.example.com', 'user2.example.com']],
    })
    .exactOptional(),
  preferences: DnsConfigurationPreferencesSchema.exactOptional(),
})

export type DnsConfiguration = z.infer<typeof DnsConfigurationSchema>

export const KeyCapabilitiesSchema = z
  .object({
    devices: z
      .object({
        create: z
          .object({
            reusable: z
              .boolean()
              .meta({
                description:
                  'reusable for auth keys only; reusable auth keys can be used multiple times to register different devices.\nLearn more about reusable auth keys at https://tailscale.com/docs/features/access-control/auth-keys#types-of-auth-keys.\n',
                examples: [true],
              })
              .exactOptional(),
            ephemeral: z
              .boolean()
              .meta({
                description:
                  'ephemeral for auth keys only; ephemeral keys are used to connect and then clean up short-lived devices.\nLearn about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n',
                examples: [false],
              })
              .exactOptional(),
            preauthorized: z
              .boolean()
              .meta({
                description:
                  "preauthorized for auth keys only; these are also referred to as \"pre-approved\" keys. 'true' means that devices\nregistered with this key won't require additional approval from a tailnet admin.\nLearn about device approval at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
                examples: [true],
              })
              .exactOptional(),
            tags: z
              .array(z.string())
              .meta({
                description:
                  "tags are the tags that will be set on devices registered with this key.\nLearn about tags at https://tailscale.com/docs/features/tags.\n\nWhether tags are required or optional depends on the owner of the auth key:\n- When creating an auth key owned by the tailnet (using OAuth), it must have tags. The auth tags specified for that new auth key must exactly match the tags that are on the OAuth client used to create that auth key (or they must be tags that are owned by the tags that are on the OAuth client used to create the auth key).\n- When creating an auth key owned by a user (using a user's access token), tags are optional.\n",
                examples: [['tag:example']],
              })
              .exactOptional(),
            nodeAttributes: z
              .record(z.string(), z.xor([z.string(), z.int(), z.boolean()]))
              .meta({
                description:
                  'nodeAttributes are custom device posture attributes that will be set on devices registered with this key.\nAttribute keys must be in the `custom:` namespace, and values must be strings, integers, or booleans.\nAt most 100 attributes may be set.\nLearn about device posture attributes at https://tailscale.com/docs/features/device-posture.\n\nCreating an auth key with node attributes requires permission to write device posture attributes.\n',
                examples: [{ 'custom:environment': 'production', 'custom:rack': 12 }],
              })
              .exactOptional(),
          })
          .meta({
            description: "`create` specifies the key's permissions when creating devices.\n",
          })
          .exactOptional(),
      })
      .meta({
        description:
          "`devices` specifies the key's permissions over devices.\nThis field is only populated for auth keys.\n",
      })
      .exactOptional(),
  })
  .meta({ description: '`capabilities` is a mapping of resources to permissible actions.\n' })

export type KeyCapabilities = z.infer<typeof KeyCapabilitiesSchema>

export const KeySchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['k123456CNTRL'] })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description: 'The secret key material (only populated at creation time).',
        examples: ['tskey-auth-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'],
      })
      .exactOptional(),
    keyType: z
      .enum(['auth', 'client', 'api', 'federated'])
      .meta({
        description:
          'The type of key. Can be one of "auth", "client", "federated", or "api".\n- "auth" refers to machine auth keys.\n- "client" refers to OAuth clients.\n- "federated" refers to federated identities.\n- "api" refers to personal API access tokens or tokens generated using an OAuth client or federated identity.\n',
        examples: ['auth'],
      })
      .exactOptional(),
    expirySeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Duration in seconds until the key expires.\nOnly applies to auth keys.\n',
        examples: [7776000],
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-12-09T23:22:39Z'] })
      .exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-12-09T23:22:39Z'] })
      .exactOptional(),
    expires: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-03-09T23:22:39Z'] })
      .exactOptional(),
    revoked: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-03-12T23:22:39Z'] })
      .exactOptional(),
    capabilities: KeyCapabilitiesSchema.exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'A list of scopes granted to the key.\n\nOnly applies to OAuth clients, API access tokens, and federated identities.\n',
        examples: [['all:read']],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'A list of tags associated to the trust credential. \nAuth keys created with this client must have these exact tags, or tags owned by the client\'s tags. \nMandatory if the scopes include "devices:core" or "auth_keys". \n\nOnly applies to OAuth clients and federated identities.\n',
        examples: [['tag:example']],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['dev access'] })
      .exactOptional(),
    invalid: z
      .boolean()
      .meta({
        description:
          'Response for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
        examples: [false],
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description:
          'ID of the user who created this key, empty for keys created by trust credentials.\n',
        examples: ['uscwcTtzzo11DEVEL'],
      })
      .exactOptional(),
    audience: z
      .string()
      .meta({
        description:
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
        examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
      })
      .exactOptional(),
    issuer: z
      .url()
      .meta({
        description:
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nThis pattern can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: ['my-example-subject-*'],
      })
      .exactOptional(),
    customClaimRules: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: [
          { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'An API access token or Auth Key.\n' })

export type Key = z.infer<typeof KeySchema>

export const PostureIntegrationSchema = z
  .object({
    provider: z
      .enum(['falcon', 'intune', 'jamfpro', 'kandji', 'kolide', 'sentinelone'])
      .meta({
        description:
          'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
        examples: ['falcon'],
      })
      .exactOptional(),
    cloudId: z
      .string()
      .meta({
        description:
          "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
        examples: ['us-1'],
      })
      .exactOptional(),
    clientId: z
      .string()
      .meta({
        description:
          "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
        examples: ['us-1'],
      })
      .exactOptional(),
    tenantId: z
      .string()
      .meta({
        description:
          'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
        examples: ['d1ae389b-5207-43a2-afca-2de6b03ac7e3'],
      })
      .exactOptional(),
    clientSecret: z
      .string()
      .meta({
        description:
          'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
        examples: ['as32598d#@%asdf'],
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A unique identifier for the integration (generated by the system).',
        examples: ['pcBEPQVMpki7DEVEL'],
        readOnly: true,
      })
      .exactOptional(),
    configUpdated: z
      .string()
      .meta({
        description:
          'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
        examples: ['2024-06-18T13:43:43.239839Z'],
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .object({
        lastSync: z
          .string()
          .meta({
            description:
              'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
            examples: ['2024-06-18T08:44:33.872282-05:00'],
          })
          .exactOptional(),
        error: z
          .string()
          .meta({
            description:
              'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
            examples: [
              "Invalid Tenant ID.\nMicrosoft error: AADSTS90002: Tenant 'd1ae389b-5207-43a2-afca-2de6b03ac7e3' not found. Check to make sure you have the correct tenant ID and are signing into the correct cloud. Check with your subscription administrator, this may happen if there are no active subscriptions for the tenant. Trace ID: f6237360-98a2-4889-913b-e3d80aba7d00 Correlation ID: a2024a6e-7757-4406-8a8d-1b6ac2e03ad5 Timestamp: 2024-06-18 13:44:33Z",
            ],
          })
          .exactOptional(),
        providerHostCount: z
          .int()
          .meta({ description: 'The number of devices known to the provider.', examples: [98] })
          .exactOptional(),
        matchedCount: z
          .int()
          .meta({
            description: 'The number of Tailscale nodes that were matched with provider.',
            examples: [11],
          })
          .exactOptional(),
        possibleMatchedCount: z
          .int()
          .meta({
            description: 'The number of Tailscale nodes with identifiers for matching.',
            examples: [16],
          })
          .exactOptional(),
      })
      .meta({ description: 'Most recent status for this integration.', readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type PostureIntegration = z.infer<typeof PostureIntegrationSchema>

export const UserSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the user.\nSupply this value wherever {userId} is indicated in an endpoint.\n',
        examples: ['123456'],
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The name of the user.\n', examples: ['Some User'] })
      .exactOptional(),
    loginName: z
      .string()
      .meta({
        description: 'The emailish login name of the user.\n',
        examples: ['someuser@example.com'],
      })
      .exactOptional(),
    profilePicUrl: z
      .string()
      .meta({ description: 'The profile pic URL for the user.\n', examples: [''] })
      .exactOptional(),
    tailnetId: z
      .string()
      .meta({ description: 'The tailnet that owns the user.\n', examples: ['example.com'] })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the user joined their tailnet.\n',
        examples: ['2022-12-01T05:23:30Z'],
      })
      .exactOptional(),
    type: z
      .enum(['member', 'shared'])
      .meta({
        description:
          'The type of relation this user has to the tailnet associated with the request.\n',
        examples: ['member'],
      })
      .exactOptional(),
    role: z
      .enum(['owner', 'member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'])
      .meta({
        description:
          'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\n',
        examples: ['member'],
      })
      .exactOptional(),
    status: z
      .enum(['active', 'idle', 'suspended', 'needs-approval', 'over-billing-limit'])
      .meta({ description: 'The status of the user.\n', examples: ['active'] })
      .exactOptional(),
    deviceCount: z
      .int()
      .meta({ description: 'Number of devices the user owns.\n', examples: [4] })
      .exactOptional(),
    lastSeen: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The later of either:\n- The last time any of the user's nodes were connected to the network.\n- The last time the user authenticated to any tailscale service, including the admin panel.\n",
        examples: ['2022-12-01T05:23:30Z'],
      })
      .exactOptional(),
    currentlyConnected: z
      .boolean()
      .meta({
        description: '`true` when the user has a node currently connected to the control server.\n',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Representation of a user within a tailnet.\n' })

export type User = z.infer<typeof UserSchema>

export const ContactSchema = z
  .object({
    email: z
      .string()
      .meta({ description: "The contact's email address.", examples: ['user@example.com'] })
      .exactOptional(),
    fallbackEmail: z
      .string()
      .meta({
        description: "The email address used when contact's email address has not been verified.",
        examples: ['otheruser@example.com'],
      })
      .exactOptional(),
    needsVerification: z
      .boolean()
      .meta({
        description: "Indicates whether the contact's email address still needs to be verified.",
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A tailnet contact.',
    examples: [
      {
        email: 'user@example.com',
        fallbackEmail: 'otheruser@example.com"',
        needsVerification: true,
      },
    ],
  })

export type Contact = z.infer<typeof ContactSchema>

export const WebhookSchema = z.object({
  endpointId: z
    .string()
    .meta({ description: 'ID of the webhook endpoint.\n', examples: ['123456'] })
    .exactOptional(),
  endpointUrl: z
    .string()
    .meta({
      description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
      examples: ['https://example.com/endpoint'],
    })
    .exactOptional(),
  providerType: z
    .enum(['slack', 'mattermost', 'googlechat', 'discord'])
    .meta({
      description:
        'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
      examples: ['slack'],
    })
    .exactOptional(),
  creatorLoginName: z
    .string()
    .meta({
      description:
        'The login name for the creator of the webhook endpoint.\nIn some cases, such as webhooks created with an OAuth client, this can be blank.\n',
      examples: ['user@example.com'],
    })
    .exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The time the webhook endpoint was created.\n',
      examples: ['2022-12-01T05:23:30Z'],
    })
    .exactOptional(),
  lastModified: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The time the webhook endpoint was last modified.\n',
      examples: ['2022-12-01T05:23:30Z'],
    })
    .exactOptional(),
  subscriptions: z
    .array(
      z.enum([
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
    )
    .meta({
      description:
        'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
      examples: [['nodeCreated', 'userDeleted']],
    })
    .exactOptional(),
  secret: z
    .string()
    .meta({
      description:
        'The webhook secret associated with the endpoint.\nOnly populated on creation or when the secret is rotated.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n',
      examples: ['xxxxx'],
    })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const ProviderTypeSchema = z
  .enum(['slack', 'mattermost', 'googlechat', 'discord'])
  .meta({
    description:
      'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
    examples: ['slack'],
  })

export type ProviderType = z.infer<typeof ProviderTypeSchema>

export const SubscriptionsSchema = z
  .array(
    z.enum([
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
  )
  .meta({
    description:
      'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
    examples: [['nodeCreated', 'userDeleted']],
  })

export type Subscriptions = z.infer<typeof SubscriptionsSchema>

export const TailnetSettingsSchema = z
  .object({
    aclsExternallyManagedOn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
        examples: [false],
      })
      .exactOptional(),
    aclsExternalLink: z
      .url()
      .meta({
        description:
          'Link to the external tailnet policy definition or management solution for this tailnet.\n',
        examples: ['https://github.com/example/tailnet-policy'],
      })
      .exactOptional(),
    adminConsoleSessionTimeoutMinutes: z
      .int()
      .min(0)
      .max(43200)
      .meta({
        description:
          'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
        examples: [180],
      })
      .exactOptional(),
    devicesApprovalOn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
        examples: [false],
      })
      .exactOptional(),
    devicesAutoUpdatesOn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
        examples: [false],
      })
      .exactOptional(),
    devicesKeyDurationDays: z
      .int()
      .min(1)
      .max(180)
      .meta({
        description:
          'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
        examples: [180],
      })
      .exactOptional(),
    usersApprovalOn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
        examples: [true],
      })
      .exactOptional(),
    usersRoleAllowedToJoinExternalTailnets: z
      .enum(['none', 'admin', 'member'])
      .meta({
        description:
          'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
        examples: ['admin'],
      })
      .exactOptional(),
    networkFlowLoggingOn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
        examples: [false],
      })
      .exactOptional(),
    regionalRoutingOn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
        examples: [false],
        readOnly: true,
      })
      .exactOptional(),
    routeSelection: z
      .enum([
        'active-passive-failover',
        'regional-routing',
        'regional-routing-failover',
        'magicroute',
      ])
      .meta({
        description:
          'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
        examples: ['active-passive-failover'],
      })
      .exactOptional(),
    postureIdentityCollectionOn: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
        examples: [false],
      })
      .exactOptional(),
    httpsEnabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for a tailnet.\n' })

export type TailnetSettings = z.infer<typeof TailnetSettingsSchema>

export const VIPServiceInfoSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The unique name of the Service.', examples: ['svc:example'] })
      .exactOptional(),
    displayName: z
      .string()
      .max(64)
      .meta({
        description:
          'An optional human-readable label for the Service, shown in the Tailscale admin console\nand to clients with access to the Service.\nMust be 64 characters or fewer.\n',
        examples: ['Example Service'],
      })
      .exactOptional(),
    addrs: z
      .array(z.string())
      .meta({
        description: 'The IP addresses assigned to the Service: the IPv4 followed by the IPv6.\n',
        examples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']],
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'An optional comment for the Service.', examples: ['Example Service'] })
      .exactOptional(),
    ports: z
      .array(z.string())
      .meta({
        description:
          'A list of protocol:port pairs to be exposed by the Service.\n\nThe only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.\n',
        examples: [['tcp:80', 'tcp:443']],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description: 'A list of optional tags associated with the Service.',
        examples: [['tag:example']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An information summary for a Service.\n\nEach Service has a unique name within the tailnet, one IPv4 and one IPv6 address, optional comment, list of ports, \nand optional tags.\n',
  })

export type VIPServiceInfo = z.infer<typeof VIPServiceInfoSchema>

export const VIPServiceInfoPutSchema = z.intersection(
  z.object({
    addrs: z
      .array(z.string())
      .meta({
        description:
          'The IP addresses assigned to the Service.\n\n- For new Services: either unset or a single IPv4 to assign the Service.\n- For existing Services: an IPv4 and an IPv6. The IPv4 can be updated, but not the IPv6.\n',
        examples: [['100.93.49.180', 'fd7a:115c:a1e0::3456:3cb4']],
      })
      .exactOptional(),
  }),
  VIPServiceInfoSchema,
)

export type VIPServiceInfoPut = z.infer<typeof VIPServiceInfoPutSchema>

export const ServiceHostInfoSchema = z
  .object({
    stableNodeID: z
      .string()
      .meta({
        description: 'The preferred identifier for a device.\n',
        examples: ['n292kg92CNTRL'],
      })
      .exactOptional(),
    approvalLevel: z
      .enum(['not-approved', 'approved:auto', 'approved:manual'])
      .meta({ description: 'The approval level of the device hosting the Service.\n' })
      .exactOptional(),
    configured: z
      .string()
      .meta({
        description: 'The configuration status of the device hosting the Service.',
        examples: ['ready'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An information summary for a device hosting a Service.\n' })

export type ServiceHostInfo = z.infer<typeof ServiceHostInfoSchema>

export const VIPServiceApprovalSchema = z
  .object({
    approved: z
      .boolean()
      .meta({ description: 'Indicates whether the Service is approved on the device.\n' })
      .exactOptional(),
    autoApproved: z
      .boolean()
      .meta({
        description: 'Indicates whether the Service was auto-approved by an auto-approver.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'The approval status of a Service on a specific device.\n' })

export type VIPServiceApproval = z.infer<typeof VIPServiceApprovalSchema>

export const OAuthAppSchema = z.object({
  id: z
    .string()
    .meta({ description: 'The unique identifier for the OAuth app.\n', examples: ['a123456CNTRL'] })
    .exactOptional(),
  name: z
    .string()
    .regex(/^[a-zA-Z0-9._-]+$/)
    .min(3)
    .max(50)
    .meta({
      description:
        'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
      examples: ['my-oauth-app'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(300)
    .meta({
      description:
        'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
      examples: ['An OAuth app used to provision devices.'],
    })
    .exactOptional(),
  redirectURIs: z
    .array(z.string())
    .meta({
      description:
        'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
      examples: [['https://example.com/oauth/callback']],
    })
    .exactOptional(),
  scopes: z
    .array(z.string())
    .meta({
      description:
        'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
      examples: [['auth_keys:create']],
    })
    .exactOptional(),
  allowedNodeAttributes: z
    .array(z.string())
    .meta({
      description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
      examples: [['custom:myattribute']],
    })
    .exactOptional(),
  clientSecret: z
    .string()
    .meta({
      description:
        'The client secret for the OAuth app.\nOnly populated when the app is created and cannot be retrieved afterwards.\n',
      examples: ['xxxxx'],
    })
    .exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The time the OAuth app was created.\n',
      examples: ['2022-12-01T05:23:30Z'],
    })
    .exactOptional(),
  updated: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The time the OAuth app was last updated.\n',
      examples: ['2022-12-01T05:23:30Z'],
    })
    .exactOptional(),
})

export type OAuthApp = z.infer<typeof OAuthAppSchema>

export const NameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._-]+$/)
  .min(3)
  .max(50)
  .meta({
    description:
      'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
    examples: ['my-oauth-app'],
  })

export type Name = z.infer<typeof NameSchema>

export const DescriptionSchema = z
  .string()
  .max(300)
  .meta({
    description:
      'A human-readable description of the OAuth app.\nMust be at most 300 characters.\n',
    examples: ['An OAuth app used to provision devices.'],
  })

export type Description = z.infer<typeof DescriptionSchema>

export const RedirectURIsSchema = z
  .array(z.string())
  .meta({
    description:
      'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
    examples: [['https://example.com/oauth/callback']],
  })

export type RedirectURIs = z.infer<typeof RedirectURIsSchema>

export const ScopesSchema = z
  .array(z.string())
  .meta({
    description:
      'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
    examples: [['auth_keys:create']],
  })

export type Scopes = z.infer<typeof ScopesSchema>

export const AllowedNodeAttributesSchema = z
  .array(z.string())
  .meta({
    description: 'The list of custom device attributes that the OAuth app is allowed to set.\n',
    examples: [['custom:myattribute']],
  })

export type AllowedNodeAttributes = z.infer<typeof AllowedNodeAttributesSchema>

export const OrganizationTailnetSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'A stable, globally unique identifier for the tailnet.',
      examples: ['T123456CNTRL'],
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: "The tailnet's display name.", examples: ['Production staging'] })
    .exactOptional(),
  orgId: z
    .string()
    .meta({
      description: 'A stable, globally unique identifier for the organization.',
      examples: ['o123456CNTRL'],
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'RFC3339 timestamp of when the tailnet was created.',
      examples: ['2025-01-01T12:00:00Z'],
    })
    .exactOptional(),
})

export type OrganizationTailnet = z.infer<typeof OrganizationTailnetSchema>

export const ListOrganizationTailnetsResponseSchema = z.object({
  tailnets: z
    .array(OrganizationTailnetSchema)
    .meta({ description: 'Tailnets in the organization.' })
    .exactOptional(),
  cursor: z
    .string()
    .meta({
      description: 'Opaque pagination cursor for the next page.',
      examples: ['eyJhZnRlciI6IlQxMjM0NTZDTlRSTCJ9'],
    })
    .exactOptional(),
  totalCount: z
    .int()
    .meta({ description: 'Total number of tailnets in the organization.', examples: [50] })
    .exactOptional(),
})

export type ListOrganizationTailnetsResponse = z.infer<
  typeof ListOrganizationTailnetsResponseSchema
>

export const CreateOrganizationTailnetRequestSchema = z.object({
  displayName: z
    .string()
    .meta({
      description:
        'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
      examples: ['Production staging'],
    }),
})

export type CreateOrganizationTailnetRequest = z.infer<
  typeof CreateOrganizationTailnetRequestSchema
>

export const TailnetOAuthClientSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A stable, globally unique identifier for the OAuth client.',
        examples: ['k123456CNTRL'],
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({
        description: 'The OAuth client secret.',
        examples: ['tskey-client-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'OAuth client credentials with the `all` scope for the newly created tailnet. The secret is returned only once.\n',
  })

export type TailnetOAuthClient = z.infer<typeof TailnetOAuthClientSchema>

export const CreateOrganizationTailnetResponseSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'A stable, globally unique identifier for the tailnet.',
      examples: ['T123456CNTRL'],
    })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description: 'The tailnet name provided in the request.',
      examples: ['Production staging'],
    })
    .exactOptional(),
  orgId: z
    .string()
    .meta({
      description: 'A stable, globally unique identifier for the organization.',
      examples: ['o123456CNTRL'],
    })
    .exactOptional(),
  dnsName: z
    .string()
    .meta({
      description:
        'The DNS suffix used to construct fully qualified domain names for devices in this tailnet.',
      examples: ['tail1234.ts.net'],
    })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'RFC3339 timestamp of when the tailnet was created.',
      examples: ['2025-01-01T12:00:00Z'],
    })
    .exactOptional(),
  oauthClient: TailnetOAuthClientSchema.exactOptional(),
  alreadyExists: z
    .boolean()
    .meta({ description: 'True if the requested tailnet already exists.', examples: [true] })
    .exactOptional(),
})

export type CreateOrganizationTailnetResponse = z.infer<
  typeof CreateOrganizationTailnetResponseSchema
>

export const TailnetParamsSchema = z.string().meta({ examples: ['example.com'] })
export const FieldsParamsSchema = z.enum(['all', 'default']).meta({ examples: ['all'] })
export const DeviceIdParamsSchema = z.string()
export const AttributeKeyParamsSchema = z.string().max(128)
export const UserInviteIdParamsSchema = z.string()
export const DeviceInviteIdParamsSchema = z.string()
export const StartParamsSchema = z.string().meta({ examples: ['2023-12-19T16:39:57-08:00'] })
export const EndParamsSchema = z.string().meta({ examples: ['2023-12-22T02:15:23-08:00'] })
export const ActorParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] })
export const TargetParamsSchema = z
  .preprocess((val) => (val === undefined || Array.isArray(val) ? val : [val]), z.array(z.string()))
  .meta({ examples: [['mytarget1', 'sometarget2']] })
export const EventParamsSchema = z
  .preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.enum([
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
  )
  .meta({ examples: [['USER.CREATE', 'NODE.CREATE']] })
export const LogTypeParamsSchema = LogTypeSchema
export const AllParamsSchema = z.stringbool().meta({ examples: [true] })
export const KeyIdParamsSchema = z.string().meta({ examples: ['k123456CNTRL'] })
export const AcceptHeaderParamParamsSchema = z.string()
export const IdParamsSchema = z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] })
export const UserIdParamsSchema = z.string()
export const ContactTypeParamsSchema = z
  .enum(['account', 'support', 'security'])
  .meta({ examples: ['account'] })
export const EndpointIdParamsSchema = z.string()
export const ServiceNameParamsSchema = z.string()
export const AppIdParamsSchema = z.string().meta({ examples: ['a123456CNTRL'] })
export const OrganizationParamsSchema = z.string().meta({ examples: ['-'] })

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
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  query: z.object({
    fields: z
      .enum(['all', 'default'])
      .meta({ examples: ['all'] })
      .exactOptional(),
    '<field>=<value> filters': z.string().exactOptional(),
  }),
  response: z.object({ devices: z.array(DeviceSchema).exactOptional() }),
})

export const deleteTailnetTailnetHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
})

export const patchTailnetTailnetDeviceAttributesHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z
    .object({
      nodes: z
        .record(
          z.string(),
          z
            .record(
              z.string(),
              z
                .union([
                  z.object({
                    value: z
                      .union([z.string(), z.number(), z.boolean()])
                      .meta({ description: 'Attribute value.\n' }),
                    expiry: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
                      })
                      .exactOptional(),
                  }),
                  z.null(),
                ])
                .meta({
                  description:
                    'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
                }),
            )
            .meta({
              description:
                'A mapping of attribute name → attribute configuration for this device.\n',
            }),
        )
        .meta({ description: 'A mapping of deviceId → posture attributes.\n' })
        .exactOptional(),
      comment: z
        .string()
        .max(200)
        .meta({
          description:
            'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
        })
        .exactOptional(),
    })
    .meta({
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
  response: z.null(),
})

export const getTailnetTailnetUserInvitesHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: z.array(UserInviteSchema).meta({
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
})

export const postTailnetTailnetUserInvitesHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z.array(
    z.object({
      role: z
        .enum(['member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'])
        .default('member')
        .meta({
          description: 'Optionally specifies a user role to assign the invited user.\n',
          examples: ['admin'],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
          examples: ['user@example.com'],
        })
        .exactOptional(),
    }),
  ),
  response: z
    .array(UserInviteSchema)
    .meta({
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
})

export const getTailnetTailnetLoggingConfigurationHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  query: z.object({
    start: z.string().meta({ examples: ['2023-12-19T16:39:57-08:00'] }),
    end: z.string().meta({ examples: ['2023-12-22T02:15:23-08:00'] }),
    actor: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['uc4p8fRHvJ11DEVEL', '~bob']] })
      .exactOptional(),
    target: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['mytarget1', 'sometarget2']] })
      .exactOptional(),
    event: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .meta({ examples: [['USER.CREATE', 'NODE.CREATE']] })
      .exactOptional(),
  }),
  response: z
    .object({
      version: z
        .string()
        .meta({ description: 'Version of audit logs response.', examples: ['1.1'] })
        .exactOptional(),
      tailnet: z
        .string()
        .meta({
          description: 'The tailnet on which the logged configuration changes were made.',
          examples: ['example.com'],
        })
        .exactOptional(),
      logs: z
        .array(ConfigurationAuditLogSchema)
        .meta({ description: 'Matching log entries, ordered chronologically.' })
        .exactOptional(),
    })
    .meta({
      description: "A structured response for all of a Tailnet's audit logs over a period of time.",
    }),
})

export const getTailnetTailnetLoggingNetworkHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  query: z.object({
    start: z.string().meta({ examples: ['2023-12-19T16:39:57-08:00'] }),
    end: z.string().meta({ examples: ['2023-12-22T02:15:23-08:00'] }),
  }),
  response: z
    .object({
      logs: z
        .array(NetworkFlowLogSchema)
        .meta({ description: 'Matching log entries, ordered chronologically.' })
        .exactOptional(),
    })
    .meta({
      description:
        "A structured response for all of a Tailnet's network flow logs over a period of time.",
    }),
})

export const getTailnetTailnetLoggingLogTypeStreamStatusHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    logType: LogTypeSchema,
  }),
  response: LogstreamEndpointPublishingStatusSchema,
})

export const getTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    logType: LogTypeSchema,
  }),
  response: LogstreamEndpointConfigurationSchema,
})

export const putTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    logType: LogTypeSchema,
  }),
  json: LogstreamEndpointConfigurationSchema,
})

export const deleteTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    logType: LogTypeSchema,
  }),
})

export const postTailnetTailnetAwsExternalIdHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z.object({
    reusable: z
      .boolean()
      .meta({
        description:
          'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
      })
      .exactOptional(),
  }),
  response: AwsExternalIdSchema,
})

export const postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }), id: z.string() }),
  json: z
    .object({
      roleArn: z
        .string()
        .meta({ description: 'ARN of the AWS IAM role to validate with this external ID.' })
        .exactOptional(),
    })
    .meta({ examples: [{ roleArn: 'arn:aws:iam::000000000000:role/tailscale-log-writer' }] }),
})

export const getTailnetTailnetDnsNameserversHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: z.object({
    dns: z
      .array(z.string())
      .meta({ description: 'DNS nameservers.\n', examples: [['8.8.8.8', '1.2.3.4']] })
      .exactOptional(),
  }),
})

export const postTailnetTailnetDnsNameserversHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z.object({
    dns: z
      .array(z.string())
      .meta({ description: 'DNS nameservers.\n', examples: [['8.8.8.8', '1.2.3.4']] })
      .exactOptional(),
  }),
  response: z.object({
    dns: z
      .array(z.string())
      .meta({ description: 'DNS nameservers.\n', examples: [['8.8.8.8', '1.2.3.4']] })
      .exactOptional(),
    magicDNS: z
      .boolean()
      .meta({ description: 'Whether MagicDNS is active for this tailnet.\n', examples: [true] })
      .exactOptional(),
  }),
})

export const getTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: DnsPreferencesSchema,
})

export const postTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: DnsPreferencesSchema,
  response: DnsPreferencesSchema,
})

export const getTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: DnsSearchPathsSchema,
})

export const postTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: DnsSearchPathsSchema,
  response: DnsSearchPathsSchema,
})

export const getTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: SplitDnsSchema,
})

export const putTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: SplitDnsSchema,
  response: SplitDnsSchema,
})

export const patchTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: SplitDnsSchema,
  response: SplitDnsSchema,
})

export const getTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: DnsConfigurationSchema,
})

export const postTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: DnsConfigurationSchema,
  response: DnsConfigurationSchema,
})

export const getTailnetTailnetKeysHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  query: z.object({ all: z.stringbool().meta({ examples: [true] }) }),
  response: z.object({
    keys: z
      .array(KeySchema)
      .meta({
        description: 'A list of the active keys.',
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
      })
      .exactOptional(),
  }),
})

export const postTailnetTailnetKeysHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z.object({
    keyType: z
      .enum(['auth', 'client', 'federated'])
      .meta({ description: 'The type of key to create. Defaults to "auth" if omitted.\n' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
        examples: ['dev access'],
      })
      .exactOptional(),
    capabilities: KeyCapabilitiesSchema.exactOptional(),
    expirySeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
        examples: [86400],
      })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
        examples: [['all:read']],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
        examples: [['tag:example']],
      })
      .exactOptional(),
    issuer: z
      .url()
      .meta({
        description:
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: ['my-example-subject-*'],
      })
      .exactOptional(),
    audience: z
      .string()
      .meta({
        description:
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
        examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
      })
      .exactOptional(),
    customClaimRules: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: [
          { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
        ],
      })
      .exactOptional(),
  }),
  response: KeySchema,
})

export const getTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
  }),
  response: KeySchema,
})

export const putTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
  }),
  json: z.object({
    keyType: z
      .enum(['client', 'federated'])
      .meta({ description: 'The type of the key being updated.\n' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
        examples: ['dev access'],
      })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description:
          'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
        examples: [['all:read']],
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
        examples: [['tag:example']],
      })
      .exactOptional(),
    issuer: z
      .url()
      .meta({
        description:
          'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
        examples: ['https://example.com'],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: ['my-example-subject-*'],
      })
      .exactOptional(),
    audience: z
      .string()
      .meta({
        description:
          'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
        examples: ['api.tailscale.com/Tz8TefihCR11DEVEL-kqc11MVpwu11DEVEL'],
      })
      .exactOptional(),
    customClaimRules: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
        examples: [
          { exampleAdditionalClaim: 'valueToMatch', otherAdditionalClaim: 'valueWithWildcard*' },
        ],
      })
      .exactOptional(),
  }),
  response: KeySchema,
})

export const deleteTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    keyId: z.string().meta({ examples: ['k123456CNTRL'] }),
  }),
})

export const getTailnetTailnetAclHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  query: z.object({ details: z.stringbool().exactOptional() }),
  header: z.object({ accept: z.string().exactOptional() }),
  response: z.object({}),
})

export const postTailnetTailnetAclHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  header: z.object({ accept: z.string().exactOptional(), 'if-match': z.string().exactOptional() }),
  json: z.object({}),
  response: z.object({}),
})

export const postTailnetTailnetAclPreviewHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  query: z.object({
    type: z.enum(['user', 'ipport']).meta({ examples: ['user'] }),
    previewFor: z.string().meta({ examples: ['10.0.0.1:80'] }),
  }),
  json: z.object({}),
  response: z.object({
    matches: z.array(
      z.object({
        users: z
          .array(z.string())
          .meta({ description: 'Source entities affected by the rule.\n', examples: [['*']] }),
        ports: z
          .array(z.string())
          .meta({ description: 'Destinations that can be accessed.\n', examples: [['*.*']] }),
        lineNumber: z
          .int()
          .meta({ description: "The rule's location in the policy file.\n", examples: [19] }),
      }),
    ),
    type: z
      .string()
      .meta({ description: 'Echoes the `type` provided in the request.\n', examples: ['user'] }),
    previewFor: z
      .string()
      .meta({
        description: 'Echoes the `previewFor` provided in the request.\n',
        examples: ['user1@example.com'],
      }),
  }),
})

export const postTailnetTailnetAclValidateHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z.xor([
    z
      .array(
        z.object({
          src: z
            .string()
            .meta({
              description:
                "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
              examples: ['dave@example.com'],
            }),
          srcPostureAttrs: z
            .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
            .meta({
              description:
                'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
              examples: [{ 'node:os': 'windows' }],
            })
            .exactOptional(),
          proto: z
            .string()
            .meta({
              description:
                'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
              examples: ['tcp'],
            })
            .exactOptional(),
          accept: z
            .array(z.string())
            .meta({
              description:
                'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
            })
            .exactOptional(),
          deny: z
            .array(z.string())
            .meta({
              description:
                'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of ACL tests.\n' }),
    z.string().meta({ description: 'The JSON representation of the policy file.\n' }),
  ]),
  response: z.object({
    message: z
      .string()
      .meta({ examples: ['test(s) failed'] })
      .exactOptional(),
    data: z
      .array(z.object({}))
      .meta({
        examples: [
          [
            {
              user: 'user1@example.com',
              errors: ['address "2.2.2.2:22": want: Drop, got: Accept'],
            },
          ],
        ],
      })
      .exactOptional(),
  }),
})

export const getTailnetTailnetPostureIntegrationsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: z.object({
    integrations: z
      .array(PostureIntegrationSchema)
      .meta({ description: 'List of PostureIntegrations.' })
      .exactOptional(),
  }),
})

export const postTailnetTailnetPostureIntegrationsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: PostureIntegrationSchema,
  response: PostureIntegrationSchema,
})

export const getTailnetTailnetUsersHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  query: z.object({
    type: z
      .enum(['member', 'shared', 'all'])
      .default('member')
      .meta({ examples: ['member'] })
      .exactOptional(),
    role: z
      .enum([
        'owner',
        'member',
        'admin',
        'it-admin',
        'network-admin',
        'billing-admin',
        'auditor',
        'all',
      ])
      .default('all')
      .meta({ examples: ['all'] })
      .exactOptional(),
  }),
  response: z.object({ users: z.array(UserSchema).exactOptional() }),
})

export const getTailnetTailnetContactsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: z.object({
    account: ContactSchema.exactOptional(),
    support: ContactSchema.exactOptional(),
    security: ContactSchema.exactOptional(),
  }),
})

export const patchTailnetTailnetContactsContactTypeHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    contactType: z.enum(['account', 'support', 'security']).meta({ examples: ['account'] }),
  }),
  json: z.object({
    email: z
      .string()
      .meta({ description: "The contact's email address.", examples: ['newuser@example.com'] }),
  }),
})

export const postTailnetTailnetContactsContactTypeResendVerificationEmailHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    contactType: z.enum(['account', 'support', 'security']).meta({ examples: ['account'] }),
  }),
})

export const getTailnetTailnetWebhooksHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: z.object({ webhooks: z.array(WebhookSchema).exactOptional() }),
})

export const postTailnetTailnetWebhooksHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z.object({
    endpointUrl: z
      .string()
      .meta({
        description: 'The endpoint that events are sent to from Tailscale via POST requests.\n',
        examples: ['https://example.com/endpoint'],
      }),
    providerType: ProviderTypeSchema.exactOptional(),
    subscriptions: SubscriptionsSchema,
  }),
  response: WebhookSchema,
})

export const getTailnetTailnetSettingsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: TailnetSettingsSchema,
})

export const patchTailnetTailnetSettingsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: TailnetSettingsSchema,
  response: TailnetSettingsSchema,
})

export const getTailnetTailnetServicesHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: z.object({ vipServices: z.array(VIPServiceInfoSchema).exactOptional() }),
})

export const getTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    serviceName: z.string(),
  }),
  response: VIPServiceInfoSchema,
})

export const putTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    serviceName: z.string(),
  }),
  json: VIPServiceInfoPutSchema,
  response: VIPServiceInfoSchema,
})

export const deleteTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    serviceName: z.string(),
  }),
})

export const getTailnetTailnetServicesServiceNameDevicesHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    serviceName: z.string(),
  }),
  response: z.object({ hosts: z.array(ServiceHostInfoSchema).exactOptional() }),
})

export const getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    serviceName: z.string(),
    deviceId: z.string(),
  }),
  response: VIPServiceApprovalSchema,
})

export const postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    serviceName: z.string(),
    deviceId: z.string(),
  }),
  json: z.object({
    approved: z
      .boolean()
      .meta({
        description:
          'Indicates whether to approve or revoke approval for the Service on the device.\n',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: VIPServiceApprovalSchema,
})

export const getTailnetTailnetOauthAppsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  response: z.object({ oauthApps: z.array(OAuthAppSchema).exactOptional() }),
})

export const postTailnetTailnetOauthAppsHandler = defineHandler({
  param: z.object({ tailnet: z.string().meta({ examples: ['example.com'] }) }),
  json: z.object({
    name: NameSchema,
    description: DescriptionSchema.exactOptional(),
    redirectURIs: RedirectURIsSchema,
    scopes: ScopesSchema,
    allowedNodeAttributes: AllowedNodeAttributesSchema.exactOptional(),
  }),
  response: OAuthAppSchema,
})

export const getTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    appId: z.string().meta({ examples: ['a123456CNTRL'] }),
  }),
  response: OAuthAppSchema,
})

export const putTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    appId: z.string().meta({ examples: ['a123456CNTRL'] }),
  }),
  json: z.object({
    name: NameSchema,
    description: DescriptionSchema.exactOptional(),
    redirectURIs: RedirectURIsSchema,
    scopes: ScopesSchema,
    allowedNodeAttributes: AllowedNodeAttributesSchema.exactOptional(),
  }),
  response: OAuthAppSchema,
})

export const deleteTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: z.object({
    tailnet: z.string().meta({ examples: ['example.com'] }),
    appId: z.string().meta({ examples: ['a123456CNTRL'] }),
  }),
})

export const getDeviceDeviceIdHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  query: z.object({
    fields: z
      .enum(['all', 'default'])
      .meta({ examples: ['all'] })
      .exactOptional(),
  }),
  response: DeviceSchema,
})

export const deleteDeviceDeviceIdHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
})

export const postDeviceDeviceIdExpireHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
})

export const getDeviceDeviceIdRoutesHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  response: DeviceRoutesSchema,
})

export const postDeviceDeviceIdRoutesHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  json: z.object({
    routes: z
      .array(z.string())
      .meta({
        description: 'The new list of enabled subnet routes.\n',
        examples: [['10.0.0.0/16', '192.168.1.0/24']],
      })
      .exactOptional(),
  }),
  response: DeviceRoutesSchema,
})

export const postDeviceDeviceIdAuthorizedHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  json: z.object({
    authorized: z
      .boolean()
      .meta({
        description:
          '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
      }),
  }),
})

export const postDeviceDeviceIdNameHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({
        description:
          'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
        examples: ['dev-server'],
      }),
  }),
})

export const postDeviceDeviceIdTagsHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  json: z.object({
    tags: z
      .array(z.string())
      .meta({
        description: 'The new list of tags for the device.\n',
        examples: [['tag:foo', 'tag:bar']],
      })
      .exactOptional(),
  }),
})

export const postDeviceDeviceIdKeyHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  json: z.object({
    keyExpiryDisabled: z
      .boolean()
      .meta({
        description:
          "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
        examples: [true],
      }),
  }),
})

export const postDeviceDeviceIdIpHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  json: z.object({
    ipv4: z
      .string()
      .meta({ description: 'The new IPv4 address for the device.\n', examples: ['100.80.0.1'] }),
  }),
})

export const getDeviceDeviceIdAttributesHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  response: DevicePostureAttributesSchema,
})

export const postDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: z.object({ deviceId: z.string(), attributeKey: z.string().max(128) }),
  json: z.object({
    value: z
      .union([z.string(), z.number(), z.boolean()])
      .meta({
        description:
          'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
        examples: ['my_value'],
      })
      .exactOptional(),
    expiry: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
        examples: ['2022-12-01T05:23:30Z'],
      })
      .exactOptional(),
    comment: z
      .string()
      .max(200)
      .meta({
        description:
          'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
      })
      .exactOptional(),
  }),
  response: DevicePostureAttributesSchema,
})

export const deleteDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: z.object({ deviceId: z.string(), attributeKey: z.string().max(128) }),
})

export const getDeviceDeviceIdDeviceInvitesHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  response: z.array(DeviceInviteSchema).meta({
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
})

export const postDeviceDeviceIdDeviceInvitesHandler = defineHandler({
  param: z.object({ deviceId: z.string() }),
  json: z.array(
    z.object({
      multiUse: z
        .boolean()
        .meta({
          description:
            'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
          examples: [false],
        })
        .exactOptional(),
      allowExitNode: z
        .boolean()
        .meta({
          description:
            'Whether the invited user can use the device as an exit node when it advertises as one.\n',
          examples: [false],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description:
            "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
          examples: ['user@example.com'],
        })
        .exactOptional(),
    }),
  ),
  response: z.array(DeviceInviteSchema).meta({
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
})

export const getUserInvitesUserInviteIdHandler = defineHandler({
  param: z.object({ userInviteId: z.string() }),
  response: UserInviteSchema,
})

export const deleteUserInvitesUserInviteIdHandler = defineHandler({
  param: z.object({ userInviteId: z.string() }),
})

export const postUserInvitesUserInviteIdResendHandler = defineHandler({
  param: z.object({ userInviteId: z.string() }),
})

export const getDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: z.object({ deviceInviteId: z.string() }),
  response: DeviceInviteSchema,
})

export const deleteDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: z.object({ deviceInviteId: z.string() }),
})

export const postDeviceInvitesDeviceInviteIdResendHandler = defineHandler({
  param: z.object({ deviceInviteId: z.string() }),
})

export const postDeviceInvitesAcceptHandler = defineHandler({
  json: z.object({
    invite: z
      .string()
      .meta({
        description:
          'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
        examples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
      }),
  }),
  response: z.object({
    device: z
      .object({
        id: z
          .string()
          .meta({ description: 'The `nodeId` for the device.\n', examples: ['12346'] })
          .exactOptional(),
        os: z
          .string()
          .meta({
            description: 'The operating system that the device is running.\n',
            examples: ['iOS'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the device.\n', examples: ['my-phone'] })
          .exactOptional(),
        fqdn: z
          .string()
          .meta({
            description:
              'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
            examples: ['my-phone.something.ts.net'],
          })
          .exactOptional(),
        ipv4: z
          .string()
          .meta({ description: 'The IPv4 address of the device.\n', examples: ['100.x.y.z'] })
          .exactOptional(),
        ipv6: z
          .string()
          .meta({
            description: 'The IPv6 address of the device.\n',
            examples: ['fd7a:115c:x::y:z'],
          })
          .exactOptional(),
        includeExitNode: z
          .boolean()
          .meta({
            description:
              'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'Information about the device being shared.\n' })
      .exactOptional(),
    sharer: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of the user who created the share invite.\n',
            examples: ['22012'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'The display name of the user who created the share invite.\n',
            examples: ['Some User'],
          })
          .exactOptional(),
        loginName: z
          .string()
          .meta({
            description: 'The email address of the user who created the share invite.\n',
            examples: ['someuser@example.com'],
          })
          .exactOptional(),
        profilePicURL: z
          .string()
          .meta({
            description: 'The profile pic URL for the user who created the share invite.\n',
            examples: [''],
          })
          .exactOptional(),
      })
      .meta({ description: 'The user who create the device share invite.\n' })
      .exactOptional(),
    acceptedBy: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The ID of the user who accepted the share invite.\n',
            examples: ['33233'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'The display name of the user who accepted the share invite.\n',
            examples: ['Another User'],
          })
          .exactOptional(),
        loginName: z
          .string()
          .meta({
            description: 'The email address of the user who accepted the share invite.\n',
            examples: ['anotheruser@example2.com'],
          })
          .exactOptional(),
        profilePicURL: z
          .string()
          .meta({
            description: 'The profile pic URL for the user who accepted the share invite.\n',
            examples: [''],
          })
          .exactOptional(),
      })
      .meta({ description: 'The user accepting the device share invite.\n' })
      .exactOptional(),
  }),
})

export const getPostureIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) }),
  response: PostureIntegrationSchema,
})

export const deletePostureIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) }),
})

export const patchPostureIntegrationsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ examples: ['p56wQiqrn7mfDEVEL'] }) }),
  json: PostureIntegrationSchema,
  response: PostureIntegrationSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  response: UserSchema,
})

export const postUsersUserIdRoleHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  json: z.object({
    role: z
      .enum(['owner', 'member', 'admin', 'it-admin', 'network-admin', 'billing-admin', 'auditor'])
      .meta({
        description:
          'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
        examples: ['member'],
      })
      .exactOptional(),
  }),
})

export const postUsersUserIdApproveHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postUsersUserIdSuspendHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postUsersUserIdRestoreHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const postUsersUserIdDeleteHandler = defineHandler({
  param: z.object({ userId: z.string() }),
})

export const getWebhooksEndpointIdHandler = defineHandler({
  param: z.object({ endpointId: z.string() }),
  response: WebhookSchema,
})

export const deleteWebhooksEndpointIdHandler = defineHandler({
  param: z.object({ endpointId: z.string() }),
})

export const patchWebhooksEndpointIdHandler = defineHandler({
  param: z.object({ endpointId: z.string() }),
  json: z.object({ subscriptions: SubscriptionsSchema.exactOptional() }),
  response: WebhookSchema,
})

export const postWebhooksEndpointIdTestHandler = defineHandler({
  param: z.object({ endpointId: z.string() }),
})

export const postWebhooksEndpointIdRotateHandler = defineHandler({
  param: z.object({ endpointId: z.string() }),
  response: WebhookSchema,
})

export const getOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: z.object({ organization: z.string().meta({ examples: ['-'] }) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: ListOrganizationTailnetsResponseSchema,
})

export const postOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: z.object({ organization: z.string().meta({ examples: ['-'] }) }),
  json: CreateOrganizationTailnetRequestSchema,
  response: CreateOrganizationTailnetResponseSchema,
})
