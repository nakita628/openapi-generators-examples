import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeviceSchema = type({
  'addresses?': type('string[]').describe(
    'A list of Tailscale IP addresses for the device,\nincluding both IPv4 (formatted as 100.x.y.z)\nand IPv6 (formatted as fd7a:115c:a1e0:a:b:c:d:e) addresses.\n',
  ),
  'id?': type('string').describe(
    'The legacy identifier for a device; you\ncan supply this value wherever {deviceId} is indicated in the\nendpoint. Note that although "id" is still accepted, "nodeId" is\npreferred.\n',
  ),
  'nodeId?': type('string').describe(
    'The preferred identifier for a device;\nsupply this value wherever {deviceId} is indicated in the endpoint.\n',
  ),
  'user?': type('string').describe(
    'The user who registered the node. For untagged nodes,\n this user is the device owner.\n',
  ),
  'name?': type('string').describe(
    'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
  ),
  'hostname?': type('string').describe(
    'The machine name in the admin console.\nLearn more about machine names at https://tailscale.com/docs/concepts/machine-names.\n',
  ),
  'clientVersion?': type('string').describe(
    'The version of the Tailscale client\nsoftware; this is empty for external devices.\n',
  ),
  'updateAvailable?': type('boolean').describe(
    "'true' if a Tailscale client version\nupgrade is available. This value is empty for external devices.\n",
  ),
  'os?': type('string').describe('The operating system that the device is running.\n'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date on which the device was added\nto the tailnet; this is empty for external devices.\n',
  ),
  'connectedToControl?': type('boolean').describe(
    'Indicates if the device recently maintained a TCP connection to the Tailscale control server.\n',
  ),
  'lastSeen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When the device was last connected to the Tailscale control server. Omitted if the device has never been online or `connectedToControl` is true.\n',
  ),
  'keyExpiryDisabled?': type('boolean').describe(
    "'true' if the keys for the device will not expire.\nLearn more at https://tailscale.com/docs/features/access-control/key-expiry.\n",
  ),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The expiration date of the device's auth key.\nLearn more about key expiry at https://tailscale.com/docs/features/access-control/key-expiry.\n",
  ),
  'authorized?': type('boolean').describe(
    "'true' if the device has been authorized to join the tailnet; otherwise, 'false'.\nLearn more about device authorization at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
  ),
  'isExternal?': type('boolean').describe(
    "'true', indicates that a device is not a member of the tailnet, but is shared in to the tailnet;\nif 'false', the device is a member of the tailnet.\nLearn more about node sharing at https://tailscale.com/docs/features/sharing.\n",
  ),
  'multipleConnections?': type('boolean').describe(
    "'true', indicates that multiple devices are currently connected using the same node key, which is usually a sign of node state being copied between machines.\nIf only one device is connected using this node's key, the field is omitted.\nIf the number of live connections goes back to 0 or 1, this field is also omitted, meaning it's not sticky. In case an attacker steals node state from a legitimate node, they can mask their activities by not connecting concurrently with the legitimate node.\n",
  ),
  'machineKey?': type('string').describe(
    'For internal use and is not required for any API operations.\nThis value is empty for external devices.\n',
  ),
  'nodeKey?': type('string').describe(
    'Mostly for internal use, required for select operations, such as adding a node to a locked tailnet.\nLearn about tailnet locks at https://tailscale.com/docs/features/tailnet-lock.\n',
  ),
  'blocksIncomingConnections?': type('boolean').describe(
    '\'true\' if the device is not allowed to accept any connections over Tailscale, including pings.\nLearn more in the "Allow incoming connections" section of https://tailscale.com/docs/features/client/manage-preferences.\n',
  ),
  'enabledRoutes?': type('string[]').describe(
    'The subnet routes for this device that have been approved by a tailnet admin.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
  ),
  'advertisedRoutes?': type('string[]').describe(
    'The subnets this device requests to expose.\nLearn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.\n',
  ),
  'clientConnectivity?': type({
    'endpoints?': type('string[]').describe(
      "Client's magicsock UDP IP:port endpoints (IPv4 or IPv6).\n",
    ),
    'mappingVariesByDestIP?': type('boolean').describe(
      "'true' if the host's NAT mappings vary based on the destination IP.\n",
    ),
    'latency?': type({
      '[string]': type({
        'preferred?': type('boolean').describe(
          "'true' for the node's preferred DERP server for incoming traffic.\n",
        ),
        'latencyMs?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Current latency to DERP server.\n'),
      }),
    }).describe('Map of DERP server locations and their current latency.'),
    'clientSupports?': type({
      'hairPinning?': type('boolean | null').describe(
        'This information is no longer tracked and will always be null.\n',
      ),
      'ipv6?': type('boolean | null').describe(
        "'true' if the device OS supports IPv6,\nregardless of whether IPv6 internet connectivity is available.\n",
      ),
      'pcp?': type('boolean | null').describe(
        "'true' if PCP port-mapping service exists on your router.\n",
      ),
      'pmp?': type('boolean | null').describe(
        "'true' if NAT-PMP port-mapping service exists on your router.\n",
      ),
      'udp?': type('boolean | null').describe(
        "'true' if UDP traffic is enabled on the current network;\nif 'false', Tailscale may be unable to make direct connections, and will rely on our DERP servers.\n",
      ),
      'upnp?': type('boolean | null').describe(
        "'true' if UPnP port-mapping service exists on your router.\n",
      ),
    }).describe('Identifies features supported by the client.\n'),
  }).describe(
    "clientConnectivity provides a report on the device's current physical network conditions.\n",
  ),
  'tags?': type('string[]').describe(
    'Lets you assign an identity to a device that is separate from human users, and use it as part of an ACL to restrict access.\nOnce a device is tagged, the tag is the owner of that device.\nA single node can have multiple tags assigned.\nThis value is empty for external devices.\nLearn more about tags at https://tailscale.com/docs/features/tags.\n',
  ),
  'tailnetLockError?': type('string').describe(
    'Indicates an issue with the tailnet lock node-key signature on this device.\nThis field is only populated when tailnet lock is enabled.\n',
  ),
  'tailnetLockKey?': type('string').describe(
    "The node's tailnet lock key.\nEvery node generates a tailnet lock key (so the value will be present) even if tailnet lock is not enabled.\nLearn more about tailnet lock at https://tailscale.com/docs/features/tailnet-lock.\n",
  ),
  'sshEnabled?': type('boolean').describe(
    "'true' if Tailscale SSH is enabled on this device.\nLearn more about Tailscale SSH at https://tailscale.com/docs/features/tailscale-ssh.\n",
  ),
  'postureIdentity?': type({ 'serialNumbers?': 'string[]', 'disabled?': 'boolean' }).describe(
    'Contains extra identifiers from the device when the tailnet it is connected to has device posture identification collection enabled.\nIf the device has not opted-in to posture identification collection, this will contain {"disabled": true}.\nLearn more about posture identity at https://tailscale.com/docs/features/access-control/device-management/how-to/manage-identity.\n',
  ),
  'postureStatus?': type({
    'passing?': type('boolean').describe('Reports whether the device is passing this posture.'),
    'impacting?': type('boolean').describe(
      'Whether the status of this posture affects the connectivity of the device.',
    ),
    'failingAssertions?': type('string[]').describe(
      'List of posture assertions the device is failing. Empty if the device is passing.',
    ),
  }).describe('Reports the status of a single posture for a device.\n'),
  'isEphemeral?': type('boolean').describe(
    "'true' if the device is ephemeral.\nLearn more about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n",
  ),
  'distro?': type({
    'name?': type('string').describe(
      'The operating system distribution that the device is running.\n',
    ),
    'version?': type('string').describe(
      'The operating system distribution version that the device is running.\n',
    ),
    'codeName?': type('string').describe(
      'The operating system distribution code name that the device is running.\n',
    ),
  }).describe('distro provides details of the operating system distribution, if available.\n'),
}).describe(
  'A Tailscale device (sometimes referred to as *node* or *machine*), is any computer or mobile device that joins a tailnet.\n\nEach device has a unique ID (`nodeId` in the schema below) that is used to identify the device in API calls.\nThis ID can be found by going to the [Machines](https://login.tailscale.com/admin/machines) page in the admin console,\nselecting the relevant device, then finding the ID in the Machine Details section.\nYou can also [list all devices](#tag/devices/get/tailnet/{tailnet}/devices) in the tailnet to get their `nodeId` values.\n',
)

export type Device = typeof DeviceSchema.infer

export const ErrorSchema = type({ message: 'string' })

export type Error = typeof ErrorSchema.infer

export const DeviceRoutesSchema = type({
  'advertisedRoutes?': type('string[]').describe('The subnets this device requests to expose.\n'),
  'enabledRoutes?': type('string[]').describe(
    'The subnet routes for this device that have been approved by a tailnet admin.\n',
  ),
})

export type DeviceRoutes = typeof DeviceRoutesSchema.infer

export const DevicePostureAttributesSchema = type({
  'attributes?': type({ '[string]': 'string | number | boolean' }).describe(
    'Contains all the posture attributes assigned to a node.\nAttribute values can be strings, numbers or booleans.\n',
  ),
  'expiries?': type({
    '[string]': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Expiry time for a given posture attribute.'),
  }).describe('Contains the expiry time for each posture attribute, if set.\n'),
})

export type DevicePostureAttributes = typeof DevicePostureAttributesSchema.infer

export const DeviceInviteSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the invite.\nSupply this value wherever {deviceInviteId} is indicated in the endpoint.\n',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time of the invite.\n'),
  'tailnetId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the tailnet to which the shared device belongs.\n'),
  'deviceId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the device being shared.\n'),
  'sharerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who created the share invite.\n'),
  'multiUse?': type('boolean').describe(
    'Specifies whether this device invite can be accepted\nmore than once.\n',
  ),
  'allowExitNode?': type('boolean').describe(
    'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
  ),
  'email?': type('string').describe(
    'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
  ),
  'lastEmailSentAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
  ),
  'inviteUrl?': type('string').describe(
    'The link to accept the invite.\nAnyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n',
  ),
  'accepted?': type('boolean').describe('`true` when the share invite has been accepted.\n'),
  'acceptedBy?': type({
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The ID of the user who accepted the share invite.\n'),
    'loginName?': type('string').describe(
      'The login name of the user who accepted the share invite.\n',
    ),
    'profilePicUrl?': type('string').describe(
      'The profile pic URL for the user who accepted the share invite.\n',
    ),
  }).describe(
    'Set when the invite has been accepted.\nIt holds information about the user who accepted the share invite.\n',
  ),
}).describe(
  "A device invite is an invitation that shares a device with an external\nuser (a user not in the device's tailnet).\n\nEach device invite has a unique ID that is used to identify the invite\nin API calls. You can find all device invite IDs for a particular device\nby [listing all device invites](#tag/deviceinvites/POST/device/{deviceId}/device-invites)\nfor a device.\n",
)

export type DeviceInvite = typeof DeviceInviteSchema.infer

export const UserInviteSchema = type({
  id: type('string').describe(
    'The unique identifier for the invite.\nSupply this value wherever `userInviteId` is indicated in the endpoint.\n',
  ),
  role: type(
    "'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'",
  ).describe('The tailnet user role to assign to the invited user upon accepting the invite.\n'),
  tailnetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the tailnet to which the user was invited.\n'),
  inviterId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who created the invite.\n'),
  'email?': type('string').describe(
    'The email to which the invite was sent.\nIf empty, the invite was not emailed to anyone,\nbut the inviteUrl can be shared manually.\n',
  ),
  'lastEmailSentAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The last time the invite was attempted to be sent to Email.\nOnly ever set if `email` is not empty.\n',
  ),
  'inviteUrl?': type('string').describe(
    "Included when `email` is not part of the tailnet's domain,\nor when `email` is empty. It is the link to accept the invite.\n\nWhen included, anyone with this link can accept the invite.\nIt is not restricted to the person to which the invite was emailed.\n\nWhen `email` is part of the tailnet's domain (has the same @domain.com\nsuffix as the tailnet), the user can join the tailnet automatically by\nlogging in with their domain email at https://login.tailscale.com/start.\nThey'll be assigned the specified `role` upon signing in for the first\ntime.\n",
  ),
}).describe(
  'A user invite is an active invitation that lets a user join a tailnet\nwith a preassigned [user role](https://tailscale.com/docs/reference/user-roles).\n\nEach user invite has a unique ID that is used to identify the invite\nin API calls. You can find all user invite IDs for a particular tailnet\nby [listing user invites](#tag/userinvites/get/tailnet/{tailnet}/user-invites).\n',
)

export type UserInvite = typeof UserInviteSchema.infer

export const ConfigurationAuditLogSchema = type({
  eventTime: type('string').describe('Timestamp of the audit log event, in RFC 3339 format.'),
  type: type("'CONFIG'").describe('The type of log (always "CONFIG").'),
  'deferredAt?': type('string').describe(
    'Timestamp recording the time that the audit log rate limiter enqueued the record to be logged at a future time, in RFC 3339 format.',
  ),
  eventGroupID: type('string').describe(
    'Identifier assigned to one or more audit log events, all of which are the result of a single operation.',
  ),
  origin: type(
    "'ADMIN_CONSOLE' | 'CONFIG_API' | 'CONTROL' | 'IDENTITY_PROVIDER' | 'NODE' | 'SUPPORT_REQUEST' | 'STRIPE' | 'SECURITY_NOTIFICATION' | 'LEGAL_NOTIFICATION' | 'BORDER0_API'",
  ).describe(
    'The initiator of the action that generated the event, typically an API or user interface, like the Tailscale admin panel.',
  ),
  actor: type({
    'id?': type('string').describe('The ID (user ID or node ID) of the actor.'),
    'type?': type(
      "'USER' | 'NODE' | 'AUTOMATED_WORKER' | 'OAUTH_CLIENT' | 'SCIM' | 'MULLVAD' | 'LOGSTREAM' | 'SECRET_SCANNER' | 'PAM_CONNECTOR' | 'PAM_SERVICE_ACCOUNT'",
    ).describe('The entity type of the actor.'),
    'loginName?': type('string').describe('The login name of the actor at time of the action.'),
    'displayName?': type('string').describe('The display name of the actor at time of the action.'),
    'tags?': type('string[]').describe(
      'Indicates the tags owning a node. Its value is only set if `type` is `NODE`.',
    ),
  }).describe('The person who caused the action related to this event.'),
  target: type({
    'id?': type('string').describe(
      'The unique ID (user id, tailnet SID, or node id) of the target.',
    ),
    'name?': type('string').describe('Name of the entity at time of the action.'),
    'type?': type(
      "'TAILNET' | 'USER' | 'GROUP' | 'NODE' | 'API_KEY' | 'INVITE' | 'SHARE' | 'BILLING' | 'ADMIN_CONSOLE' | 'WEB_INTERFACE' | 'WEBHOOK_ENDPOINT' | 'FAILED_REQUEST'",
    ).describe('The entity type of Target.'),
    'isEphemeral?': type('boolean').describe(
      'Indicates whether the target is ephemeral. Its value should only be set if `type` is `NODE``.',
    ),
    'property?': type
      .enumerated(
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
      )
      .describe(
        "The property name on this target which was updated by the event. When empty, the event didn't update any fields on this target.",
      ),
  }).describe("The object of this event's action."),
  action: type
    .enumerated(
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
    )
    .describe('The type of change attempted against the `target`.'),
  'old?': type(
    type(type(type(type('string').or('number')).or('number.integer')).or('boolean')).or(
      'unknown[]',
    ),
  )
    .or(type({}))
    .describe('The value of `target.property`` prior to the event.'),
  'new?': type(
    type(type(type(type('string').or('number')).or('number.integer')).or('boolean')).or(
      'unknown[]',
    ),
  )
    .or(type({}))
    .describe('The value of `target.property` after the event.'),
  'actionDetails?': type('string').describe(
    'Additional information about the event, such as a client-provided reason, if it exists.',
  ),
  'error?': type('string').describe(
    'Provided when the configuration change failed to be completed. It is a user-presentable reason for the failure.',
  ),
})

export type ConfigurationAuditLog = typeof ConfigurationAuditLogSchema.infer

export const ConnectionCountsSchema = type({
  'proto?': type(
    "'ah' | 'dccp' | 'egp' | 'esp' | 'gre' | 'icmp' | 'igmp' | 'igp' | 'ipv4' | 'ipv6-icmp' | 'sctp' | 'tcp' | 'udp'",
  ).describe('IP protocol name (or number if no name used).'),
  'src?': type('string').describe('Source addr:port.'),
  'dst?': type('string').describe('Destination addr:port.'),
  'txPkts?': type('number.integer').describe('Number of packets sent.'),
  'txBytes?': type('number.integer').describe('Number of bytes sent.'),
  'rxPkts?': type('number.integer').describe('Number of packets received.'),
  'rxBytes?': type('number.integer').describe('Number of bytes received.'),
})

export type ConnectionCounts = typeof ConnectionCountsSchema.infer

export const NetworkFlowLogSchema = type({
  'logged?': type('string').describe('Timestamp of the flow log, in RFC 3339 format.'),
  'nodeId?': type('string').describe('Identifier of the node.'),
  'start?': type('string').describe('Time at which flow started, in RFC 3339 format.'),
  'end?': type('string').describe('Time at which flow ended, in RFC 3339 format.'),
  'virtualTraffic?': type(ConnectionCountsSchema).array(),
  'subnetTraffic?': type(ConnectionCountsSchema).array(),
  'exitTraffic?': type(ConnectionCountsSchema).array(),
  'physicalTraffic?': type(ConnectionCountsSchema).array(),
})

export type NetworkFlowLog = typeof NetworkFlowLogSchema.infer

export const LogTypeSchema = type("'configuration' | 'network'").describe(
  'The type of log for logging endpoints.\n',
)

export type LogType = typeof LogTypeSchema.infer

export const LogstreamEndpointPublishingStatusSchema = type({
  lastActivity: type('string').describe(
    'Timestamp of the most recent publishing activity, in RFC 3339 format.',
  ),
  lastError: type('string').describe('The most recent error (if any).'),
  maxBodySize: type('number.integer').describe('The size of the largest single request body.'),
  numBytesSent: type('number.integer').describe('Total bytes published across all requests.'),
  numEntriesSent: type('number.integer').describe('The total number of entries published.'),
  numSpoofedEntries: type('number.integer').describe(
    'The number of spoofed entries published. A spoofed entry is one that failed to validate because we did not see receive a matching flow log from the other side of the connection.',
  ),
  numTotalRequests: type('number.integer').describe(
    'The total number of requests made to the streaming endpoint.',
  ),
  numFailedRequests: type('number.integer').describe(
    'The total number of requests to the streaming endpoint that have failed.',
  ),
  rateBytesSent: type('number').describe(
    'The exponentially weighted moving average rate at which data is being streamed to the endpoint, in bytes per second.',
  ),
  rateEntriesSent: type('number').describe(
    'The exponentially weighted moving average rate at which entries are being sent to the endpoint, in entries per second.',
  ),
  rateTotalRequests: type('number').describe(
    'The exponentially weighted moving average rate at which requests are being made to the endpoint, in requests per second.',
  ),
  rateFailedRequests: type('number').describe(
    'The exponentially weighted moving average rate at which requests are failing, in requests per second.',
  ),
}).describe('Latest status of log stream publishing for a specific type of log.')

export type LogstreamEndpointPublishingStatus = typeof LogstreamEndpointPublishingStatusSchema.infer

export const LogstreamEndpointConfigurationSchema = type({
  'logType?': LogTypeSchema.describe('The type of log that is streamed to this endpoint.'),
  'destinationType?': type(
    "'splunk' | 'elastic' | 'panther' | 'cribl' | 'crowdstrike' | 'datadog' | 'axiom' | 's3'",
  ).describe('The type of system to which logs are being streamed.'),
  'url?': type('string').describe(
    'The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint.',
  ),
  'user?': type('string').describe(
    'The username with which log streams to this endpoint are authenticated.',
  ),
  'uploadPeriodMinutes?': type('number.integer <= 1440').describe(
    'An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made.',
  ),
  'compressionFormat?': type("'zstd' | 'gzip' | 'none'").describe(
    'The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`.',
  ),
  'token?': type('string').describe(
    'The token/password with which log streams to this endpoint should be authenticated.',
  ),
  's3Bucket?': type('string').describe(
    'The S3 bucket name. Required if the destinationType is `s3`.',
  ),
  's3Region?': type('string').describe(
    'The region in which the S3 bucket is located. Required if the destinationType is `s3`.',
  ),
  's3KeyPrefix?': type('string').describe(
    'An optional S3 key prefix to prepend to the auto-generated S3 key name.',
  ),
  's3AuthenticationType?': type("'accesskey' | 'rolearn'").describe(
    'What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html).',
  ),
  's3AccessKeyId?': type('string').describe(
    'The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
  ),
  's3SecretAccessKey?': type('string').describe(
    'The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`.',
  ),
  's3RoleArn?': type('string').describe(
    'The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`.',
  ),
  's3ExternalId?': type('string').describe(
    'The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id).',
  ),
  'gcsBucket?': type('string').describe(
    'The GCS bucket name. Required if the destinationType is `gcs`.',
  ),
  'gcsKeyPrefix?': type('string').describe(
    'An optional GCS key prefix to append to the GCS bucket name.',
  ),
  'gcsScopes?': type('string[]').describe(
    'The GCS scopes needed to be able to write to the GCS bucket.',
  ),
  'gcsCredentials?': type('string').describe(
    'The JSON workload identity credentials from GCS needed for accessing the GCS account.',
  ),
}).describe('The current configuration of a log streaming endpoint.')

export type LogstreamEndpointConfiguration = typeof LogstreamEndpointConfigurationSchema.infer

export const AwsExternalIdSchema = type({
  'externalId?': type('string').describe(
    'The external id that Tailscale will supply to AWS when authenticating using role-based authentication.',
  ),
  'tailscaleAwsAccountId?': type('string').describe(
    'The AWS account id that Tailscale will supply to AWS when authenticating using role-based authentication.',
  ),
}).describe('An external ID for use in authenticating to AWS using role-based authentication.')

export type AwsExternalId = typeof AwsExternalIdSchema.infer

export const DnsPreferencesSchema = type({
  magicDNS: type('boolean').describe('Whether MagicDNS is active for this tailnet.\n'),
})

export type DnsPreferences = typeof DnsPreferencesSchema.infer

export const DnsSearchPathsSchema = type({
  searchPaths: type('string[]').describe('The search domains for the given tailnet.\n'),
})

export type DnsSearchPaths = typeof DnsSearchPathsSchema.infer

export const SplitDnsSchema = type({ '[string]': 'string[] | null' }).describe(
  'Map of domain names to lists of nameservers or to `null`.\n',
)

export type SplitDns = typeof SplitDnsSchema.infer

export const DnsConfigurationResolverSchema = type({
  'address?': type('string').describe('IPv4 or IPv6 address of the DNS resolver.\n'),
  'useWithExitNode?': type('boolean').describe(
    'If true, this resolver should still be used when a device is configured to use a Tailscale exit node. Requires Tailscale v1.88.1 or later.\n',
  ),
})

export type DnsConfigurationResolver = typeof DnsConfigurationResolverSchema.infer

export const DnsConfigurationPreferencesSchema = type({
  'overrideLocalDNS?': type('boolean').describe(
    'If true, resolvers in `nameservers` override the local OS DNS configuration; if false, local resolvers are used.\n',
  ),
  'magicDNS?': type('boolean').describe('Whether MagicDNS is enabled for this tailnet.\n'),
})

export type DnsConfigurationPreferences = typeof DnsConfigurationPreferencesSchema.infer

export const DnsConfigurationSchema = type({
  'nameservers?': type(DnsConfigurationResolverSchema)
    .array()
    .describe(
      'Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.\n',
    ),
  'splitDNS?': type({
    '[string]': type(type(DnsConfigurationResolverSchema).array()).or('null'),
  }).describe(
    'Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.\n',
  ),
  'searchPaths?': type('string[]').describe('Search domain paths to apply.\n'),
  'preferences?': DnsConfigurationPreferencesSchema,
})

export type DnsConfiguration = typeof DnsConfigurationSchema.infer

export const KeyCapabilitiesSchema = type({
  'devices?': type({
    'create?': type({
      'reusable?': type('boolean').describe(
        'reusable for auth keys only; reusable auth keys can be used multiple times to register different devices.\nLearn more about reusable auth keys at https://tailscale.com/docs/features/access-control/auth-keys#types-of-auth-keys.\n',
      ),
      'ephemeral?': type('boolean').describe(
        'ephemeral for auth keys only; ephemeral keys are used to connect and then clean up short-lived devices.\nLearn about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.\n',
      ),
      'preauthorized?': type('boolean').describe(
        "preauthorized for auth keys only; these are also referred to as \"pre-approved\" keys. 'true' means that devices\nregistered with this key won't require additional approval from a tailnet admin.\nLearn about device approval at https://tailscale.com/docs/features/access-control/device-management/device-approval.\n",
      ),
      'tags?': type('string[]').describe(
        "tags are the tags that will be set on devices registered with this key.\nLearn about tags at https://tailscale.com/docs/features/tags.\n\nWhether tags are required or optional depends on the owner of the auth key:\n- When creating an auth key owned by the tailnet (using OAuth), it must have tags. The auth tags specified for that new auth key must exactly match the tags that are on the OAuth client used to create that auth key (or they must be tags that are owned by the tags that are on the OAuth client used to create the auth key).\n- When creating an auth key owned by a user (using a user's access token), tags are optional.\n",
      ),
      'nodeAttributes?': type({ '[string]': 'string | number.integer | boolean' }).describe(
        'nodeAttributes are custom device posture attributes that will be set on devices registered with this key.\nAttribute keys must be in the `custom:` namespace, and values must be strings, integers, or booleans.\nAt most 100 attributes may be set.\nLearn about device posture attributes at https://tailscale.com/docs/features/device-posture.\n\nCreating an auth key with node attributes requires permission to write device posture attributes.\n',
      ),
    }).describe("`create` specifies the key's permissions when creating devices.\n"),
  }).describe(
    "`devices` specifies the key's permissions over devices.\nThis field is only populated for auth keys.\n",
  ),
}).describe('`capabilities` is a mapping of resources to permissible actions.\n')

export type KeyCapabilities = typeof KeyCapabilitiesSchema.infer

export const KeySchema = type({
  'id?': 'string',
  'key?': type('string').describe('The secret key material (only populated at creation time).'),
  'keyType?': type("'auth' | 'client' | 'api' | 'federated'").describe(
    'The type of key. Can be one of "auth", "client", "federated", or "api".\n- "auth" refers to machine auth keys.\n- "client" refers to OAuth clients.\n- "federated" refers to federated identities.\n- "api" refers to personal API access tokens or tokens generated using an OAuth client or federated identity.\n',
  ),
  'expirySeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Duration in seconds until the key expires.\nOnly applies to auth keys.\n'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'revoked?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'capabilities?': KeyCapabilitiesSchema,
  'scopes?': type('string[]').describe(
    'A list of scopes granted to the key.\n\nOnly applies to OAuth clients, API access tokens, and federated identities.\n',
  ),
  'tags?': type('string[]').describe(
    'A list of tags associated to the trust credential. \nAuth keys created with this client must have these exact tags, or tags owned by the client\'s tags. \nMandatory if the scopes include "devices:core" or "auth_keys". \n\nOnly applies to OAuth clients and federated identities.\n',
  ),
  'description?': 'string',
  'invalid?': type('boolean').describe(
    'Response for a revoked (deleted) or expired key will have an `invalid` field set to true.\n',
  ),
  'userId?': type('string').describe(
    'ID of the user who created this key, empty for keys created by trust credentials.\n',
  ),
  'audience?': type('string').describe(
    'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
  ),
  'issuer?': type('string.url').describe(
    'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
  ),
  'subject?': type('string').describe(
    'The pattern used when matching against the `sub` claim from an OIDC identity token.\nThis pattern can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
  ),
  'customClaimRules?': type({ '[string]': 'string' }).describe(
    'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
  ),
}).describe('An API access token or Auth Key.\n')

export type Key = typeof KeySchema.infer

export const PostureIntegrationSchema = type({
  'provider?': type(
    "'falcon' | 'intune' | 'jamfpro' | 'kandji' | 'kolide' | 'sentinelone'",
  ).describe(
    'The device posture provider.\n\nRequired on POST requests, ignored on PATCH requests.\n',
  ),
  'cloudId?': type('string').describe(
    "Identifies which of the provider's clouds to integrate with.\n\n- For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`.\n- For Microsoft Intune, it will be one of `global` or `us-gov`. \n- For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`.\n- For Kolide, this is left blank.\n",
  ),
  'clientId?': type('string').describe(
    "Unique identifier for your client.\n\n- For Microsoft Intune, it will be your application's UUID.\n- For CrowdStrike Falcon and Jamf Pro, it will be your client id.\n- For Kandji, Kolide and Sentinel One, this is left blank.\n",
  ),
  'tenantId?': type('string').describe(
    'The Microsoft Intune directory (tenant) ID. For other providers, this is left blank.',
  ),
  'clientSecret?': type('string').describe(
    'The secret (auth key, token, etc.) used to authenticate with the provider.\n\nRequired when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.\n',
  ),
  'id?': type('string').describe(
    'A unique identifier for the integration (generated by the system).',
  ),
  'configUpdated?': type('string').describe(
    'Timestamp of the last time this configuration was updated, in RFC 3339 format.',
  ),
  'status?': type({
    'lastSync?': type('string').describe(
      'Timestamp of the last synchronization with the device posture provider, in RFC 3339 format.',
    ),
    'error?': type('string').describe(
      'If the last synchronization failed, this shows the error message associated with the failed synchronization.',
    ),
    'providerHostCount?': type('number.integer').describe(
      'The number of devices known to the provider.',
    ),
    'matchedCount?': type('number.integer').describe(
      'The number of Tailscale nodes that were matched with provider.',
    ),
    'possibleMatchedCount?': type('number.integer').describe(
      'The number of Tailscale nodes with identifiers for matching.',
    ),
  }).describe('Most recent status for this integration.'),
}).describe('A configured PostureIntegration.')

export type PostureIntegration = typeof PostureIntegrationSchema.infer

export const UserSchema = type({
  'id?': type('string').describe(
    'The unique identifier for the user.\nSupply this value wherever {userId} is indicated in an endpoint.\n',
  ),
  'displayName?': type('string').describe('The name of the user.\n'),
  'loginName?': type('string').describe('The emailish login name of the user.\n'),
  'profilePicUrl?': type('string').describe('The profile pic URL for the user.\n'),
  'tailnetId?': type('string').describe('The tailnet that owns the user.\n'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the user joined their tailnet.\n'),
  'type?': type("'member' | 'shared'").describe(
    'The type of relation this user has to the tailnet associated with the request.\n',
  ),
  'role?': type(
    "'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'",
  ).describe('The role of the user. Learn more about [user roles](/docs/reference/user-roles).\n'),
  'status?': type(
    "'active' | 'idle' | 'suspended' | 'needs-approval' | 'over-billing-limit'",
  ).describe('The status of the user.\n'),
  'deviceCount?': type('number.integer').describe('Number of devices the user owns.\n'),
  'lastSeen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "The later of either:\n- The last time any of the user's nodes were connected to the network.\n- The last time the user authenticated to any tailscale service, including the admin panel.\n",
  ),
  'currentlyConnected?': type('boolean').describe(
    '`true` when the user has a node currently connected to the control server.\n',
  ),
}).describe('Representation of a user within a tailnet.\n')

export type User = typeof UserSchema.infer

export const ContactSchema = type({
  'email?': type('string').describe("The contact's email address."),
  'fallbackEmail?': type('string').describe(
    "The email address used when contact's email address has not been verified.",
  ),
  'needsVerification?': type('boolean').describe(
    "Indicates whether the contact's email address still needs to be verified.",
  ),
}).describe('A tailnet contact.')

export type Contact = typeof ContactSchema.infer

export const WebhookSchema = type({
  'endpointId?': type('string').describe('ID of the webhook endpoint.\n'),
  'endpointUrl?': type('string').describe(
    'The endpoint that events are sent to from Tailscale via POST requests.\n',
  ),
  'providerType?': type("'slack' | 'mattermost' | 'googlechat' | 'discord'").describe(
    'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
  ),
  'creatorLoginName?': type('string').describe(
    'The login name for the creator of the webhook endpoint.\nIn some cases, such as webhooks created with an OAuth client, this can be blank.\n',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the webhook endpoint was created.\n'),
  'lastModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the webhook endpoint was last modified.\n'),
  'subscriptions?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
    ),
  'secret?': type('string').describe(
    'The webhook secret associated with the endpoint.\nOnly populated on creation or when the secret is rotated.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n',
  ),
})

export type Webhook = typeof WebhookSchema.infer

export const ProviderTypeSchema = type(
  "'slack' | 'mattermost' | 'googlechat' | 'discord'",
).describe(
  'The provider type for the webhook destination, or an empty string if none are applicable.\nOutgoing webhook events are sent in the format expected by the provider type if non-empty.\n',
)

export type ProviderType = typeof ProviderTypeSchema.infer

export const SubscriptionsSchema = type(
  type.enumerated(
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
  ),
)
  .array()
  .describe(
    'The list of subscribed events that trigger POST requests to the configured endpoint URL.\nLearn more about [webhook events](/docs/features/webhooks#events).\n',
  )

export type Subscriptions = typeof SubscriptionsSchema.infer

export const TailnetSettingsSchema = type({
  'aclsExternallyManagedOn?': type('boolean | null').describe(
    'Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.\n',
  ),
  'aclsExternalLink?': type('string.url').describe(
    'Link to the external tailnet policy definition or management solution for this tailnet.\n',
  ),
  'adminConsoleSessionTimeoutMinutes?': type(
    'number.integer >= 0 & number.integer <= 43200',
  ).describe(
    'The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet.\nSetting it to 0 disables the timeout.\n',
  ),
  'devicesApprovalOn?': type('boolean | null').describe(
    'Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.\n',
  ),
  'devicesAutoUpdatesOn?': type('boolean | null').describe(
    'Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.\n',
  ),
  'devicesKeyDurationDays?': type('number.integer >= 1 & number.integer <= 180').describe(
    'The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.\n',
  ),
  'usersApprovalOn?': type('boolean | null').describe(
    'Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.\n',
  ),
  'usersRoleAllowedToJoinExternalTailnets?': type("'none' | 'admin' | 'member'").describe(
    'Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).\n',
  ),
  'networkFlowLoggingOn?': type('boolean | null').describe(
    'Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.\n',
  ),
  'regionalRoutingOn?': type('boolean | null').describe(
    'Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet.\nA PATCH request should prefer setting `routeSelection`.\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
  ),
  'routeSelection?': type(
    "'active-passive-failover' | 'regional-routing' | 'regional-routing-failover' | 'magicroute'",
  ).describe(
    'The [route selection](/docs/features/route-selection) algorithm used by the tailnet:\n* `active-passive-failover` - Active-passive failover (formerly known as "Failover")\n* `regional-routing` - Regional routing\n* `regional-routing-failover` - Regional routing with in-region failover\n* `magicroute` - MagicRoute\n\nA PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.\n',
  ),
  'postureIdentityCollectionOn?': type('boolean | null').describe(
    'Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.\n',
  ),
  'httpsEnabled?': type('boolean | null').describe(
    'Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.\n',
  ),
}).describe('Settings for a tailnet.\n')

export type TailnetSettings = typeof TailnetSettingsSchema.infer

export const VIPServiceInfoSchema = type({
  'name?': type('string').describe('The unique name of the Service.'),
  'displayName?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'An optional human-readable label for the Service, shown in the Tailscale admin console\nand to clients with access to the Service.\nMust be 64 characters or fewer.\n',
    ),
  'addrs?': type('string[]').describe(
    'The IP addresses assigned to the Service: the IPv4 followed by the IPv6.\n',
  ),
  'comment?': type('string').describe('An optional comment for the Service.'),
  'ports?': type('string[]').describe(
    'A list of protocol:port pairs to be exposed by the Service.\n\nThe only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.\n',
  ),
  'tags?': type('string[]').describe('A list of optional tags associated with the Service.'),
}).describe(
  'An information summary for a Service.\n\nEach Service has a unique name within the tailnet, one IPv4 and one IPv6 address, optional comment, list of ports, \nand optional tags.\n',
)

export type VIPServiceInfo = typeof VIPServiceInfoSchema.infer

export const VIPServiceInfoPutSchema = type(
  type({
    'addrs?': type('string[]').describe(
      'The IP addresses assigned to the Service.\n\n- For new Services: either unset or a single IPv4 to assign the Service.\n- For existing Services: an IPv4 and an IPv6. The IPv4 can be updated, but not the IPv6.\n',
    ),
  }),
).and(VIPServiceInfoSchema)

export type VIPServiceInfoPut = typeof VIPServiceInfoPutSchema.infer

export const ServiceHostInfoSchema = type({
  'stableNodeID?': type('string').describe('The preferred identifier for a device.\n'),
  'approvalLevel?': type("'not-approved' | 'approved:auto' | 'approved:manual'").describe(
    'The approval level of the device hosting the Service.\n',
  ),
  'configured?': type('string').describe(
    'The configuration status of the device hosting the Service.',
  ),
}).describe('An information summary for a device hosting a Service.\n')

export type ServiceHostInfo = typeof ServiceHostInfoSchema.infer

export const VIPServiceApprovalSchema = type({
  'approved?': type('boolean').describe(
    'Indicates whether the Service is approved on the device.\n',
  ),
  'autoApproved?': type('boolean').describe(
    'Indicates whether the Service was auto-approved by an auto-approver.\n',
  ),
}).describe('The approval status of a Service on a specific device.\n')

export type VIPServiceApproval = typeof VIPServiceApprovalSchema.infer

export const OAuthAppSchema = type({
  'id?': type('string').describe('The unique identifier for the OAuth app.\n'),
  'name?': type('string')
    .and(/^[a-zA-Z0-9._-]+$/)
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
    ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('A human-readable description of the OAuth app.\nMust be at most 300 characters.\n'),
  'redirectURIs?': type('string[]').describe(
    'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
  ),
  'scopes?': type('string[]').describe(
    'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
  ),
  'allowedNodeAttributes?': type('string[]').describe(
    'The list of custom device attributes that the OAuth app is allowed to set.\n',
  ),
  'clientSecret?': type('string').describe(
    'The client secret for the OAuth app.\nOnly populated when the app is created and cannot be retrieved afterwards.\n',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the OAuth app was created.\n'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the OAuth app was last updated.\n'),
})

export type OAuthApp = typeof OAuthAppSchema.infer

export const NameSchema = type('string')
  .and(/^[a-zA-Z0-9._-]+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe(
    'The name of the OAuth app.\nMust be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.\n',
  )

export type Name = typeof NameSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .describe('A human-readable description of the OAuth app.\nMust be at most 300 characters.\n')

export type Description = typeof DescriptionSchema.infer

export const RedirectURIsSchema = type('string[]').describe(
  'The list of permitted redirect URIs for the OAuth authorization code flow.\nAt least one redirect URI is required.\n\nEach URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`,\nwhich may use any scheme. Raw IP address hosts are not permitted.\n',
)

export type RedirectURIs = typeof RedirectURIsSchema.infer

export const ScopesSchema = type('string[]').describe(
  'The list of OAuth scopes granted to the app.\nMust be non-empty.\nLearn more about [OAuth clients and scopes](/docs/features/oauth-clients).\n',
)

export type Scopes = typeof ScopesSchema.infer

export const AllowedNodeAttributesSchema = type('string[]').describe(
  'The list of custom device attributes that the OAuth app is allowed to set.\n',
)

export type AllowedNodeAttributes = typeof AllowedNodeAttributesSchema.infer

export const OrganizationTailnetSchema = type({
  'id?': type('string').describe('A stable, globally unique identifier for the tailnet.'),
  'displayName?': type('string').describe("The tailnet's display name."),
  'orgId?': type('string').describe('A stable, globally unique identifier for the organization.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC3339 timestamp of when the tailnet was created.'),
})

export type OrganizationTailnet = typeof OrganizationTailnetSchema.infer

export const ListOrganizationTailnetsResponseSchema = type({
  'tailnets?': type(OrganizationTailnetSchema).array().describe('Tailnets in the organization.'),
  'cursor?': type('string').describe('Opaque pagination cursor for the next page.'),
  'totalCount?': type('number.integer').describe('Total number of tailnets in the organization.'),
})

export type ListOrganizationTailnetsResponse = typeof ListOrganizationTailnetsResponseSchema.infer

export const CreateOrganizationTailnetRequestSchema = type({
  displayName: type('string').describe(
    'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
  ),
})

export type CreateOrganizationTailnetRequest = typeof CreateOrganizationTailnetRequestSchema.infer

export const TailnetOAuthClientSchema = type({
  'id?': type('string').describe('A stable, globally unique identifier for the OAuth client.'),
  'secret?': type('string').describe('The OAuth client secret.'),
}).describe(
  'OAuth client credentials with the `all` scope for the newly created tailnet. The secret is returned only once.\n',
)

export type TailnetOAuthClient = typeof TailnetOAuthClientSchema.infer

export const CreateOrganizationTailnetResponseSchema = type({
  'id?': type('string').describe('A stable, globally unique identifier for the tailnet.'),
  'displayName?': type('string').describe('The tailnet name provided in the request.'),
  'orgId?': type('string').describe('A stable, globally unique identifier for the organization.'),
  'dnsName?': type('string').describe(
    'The DNS suffix used to construct fully qualified domain names for devices in this tailnet.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC3339 timestamp of when the tailnet was created.'),
  'oauthClient?': TailnetOAuthClientSchema,
  'alreadyExists?': type('boolean').describe('True if the requested tailnet already exists.'),
})

export type CreateOrganizationTailnetResponse = typeof CreateOrganizationTailnetResponseSchema.infer

export const TailnetParamsSchema = type('string')
export const FieldsParamsSchema = type("'all' | 'default'")
export const DeviceIdParamsSchema = type('string')
export const AttributeKeyParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)
export const UserInviteIdParamsSchema = type('string')
export const DeviceInviteIdParamsSchema = type('string')
export const StartParamsSchema = type('string')
export const EndParamsSchema = type('string')
export const ActorParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const TargetParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const EventParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    type.enumerated(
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
    ),
  ).array(),
)
export const LogTypeParamsSchema = LogTypeSchema
export const AllParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const KeyIdParamsSchema = type('string')
export const AcceptHeaderParamParamsSchema = type('string')
export const IdParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const ContactTypeParamsSchema = type("'account' | 'support' | 'security'")
export const EndpointIdParamsSchema = type('string')
export const ServiceNameParamsSchema = type('string')
export const AppIdParamsSchema = type('string')
export const OrganizationParamsSchema = type('string')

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
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': "'all' | 'default'", '<field>=<value> filters?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'devices?': type(DeviceSchema).array() })['~standard'] },
})

export const deleteTailnetTailnetHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
})

export const patchTailnetTailnetDeviceAttributesHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'nodes?': type({
        '[string]': type({
          '[string]': type(
            type({
              value: type('string | number | boolean').describe('Attribute value.\n'),
              'expiry?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Optional expiry time for the attribute.\nIf set, Tailscale automatically removes the attribute within\na few minutes after the specified time.\n',
              ),
            }),
          )
            .or('null')
            .describe(
              'Attribute configuration with value and optional expiry, or `null` to delete the attribute.\n',
            ),
        }).describe('A mapping of attribute name → attribute configuration for this device.\n'),
      }).describe('A mapping of deviceId → posture attributes.\n'),
      'comment?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'An optional comment indicating why attributes are being set,\nwhich will be added to the audit log.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': type('null')['~standard'] },
})

export const getTailnetTailnetUserInvitesHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': type(UserInviteSchema).array()['~standard'] },
})

export const postTailnetTailnetUserInvitesHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'role?': type(
          "'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'",
        ).describe('Optionally specifies a user role to assign the invited user.\n'),
        'email?': type('string').describe(
          'Optionally specifies the email to send the created invite.\nIf not set, the endpoint generates and returns an invite URL, but does not email it out.\n',
        ),
      }),
    ).array()['~standard'],
  },
  response: { '~standard': type(UserInviteSchema).array()['~standard'] },
})

export const getTailnetTailnetLoggingConfigurationHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'actor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'target?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'event?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'version?': type('string').describe('Version of audit logs response.'),
      'tailnet?': type('string').describe(
        'The tailnet on which the logged configuration changes were made.',
      ),
      'logs?': type(ConfigurationAuditLogSchema)
        .array()
        .describe('Matching log entries, ordered chronologically.'),
    }).describe("A structured response for all of a Tailnet's audit logs over a period of time.")[
      '~standard'
    ],
  },
})

export const getTailnetTailnetLoggingNetworkHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'logs?': type(NetworkFlowLogSchema)
        .array()
        .describe('Matching log entries, ordered chronologically.'),
    }).describe(
      "A structured response for all of a Tailnet's network flow logs over a period of time.",
    )['~standard'],
  },
})

export const getTailnetTailnetLoggingLogTypeStreamStatusHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', logType: LogTypeSchema })['~standard'] },
  response: { '~standard': LogstreamEndpointPublishingStatusSchema['~standard'] },
})

export const getTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', logType: LogTypeSchema })['~standard'] },
  response: { '~standard': LogstreamEndpointConfigurationSchema['~standard'] },
})

export const putTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', logType: LogTypeSchema })['~standard'] },
  json: { '~standard': LogstreamEndpointConfigurationSchema['~standard'] },
})

export const deleteTailnetTailnetLoggingLogTypeStreamHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', logType: LogTypeSchema })['~standard'] },
})

export const postTailnetTailnetAwsExternalIdHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'reusable?': type('boolean').describe(
        'If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account.',
      ),
    })['~standard'],
  },
  response: { '~standard': AwsExternalIdSchema['~standard'] },
})

export const postTailnetTailnetAwsExternalIdIdValidateAwsTrustPolicyHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'roleArn?': type('string').describe(
        'ARN of the AWS IAM role to validate with this external ID.',
      ),
    })['~standard'],
  },
})

export const getTailnetTailnetDnsNameserversHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'dns?': type('string[]').describe('DNS nameservers.\n') })['~standard'],
  },
})

export const postTailnetTailnetDnsNameserversHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'dns?': type('string[]').describe('DNS nameservers.\n') })['~standard'],
  },
  response: {
    '~standard': type({
      'dns?': type('string[]').describe('DNS nameservers.\n'),
      'magicDNS?': type('boolean').describe('Whether MagicDNS is active for this tailnet.\n'),
    })['~standard'],
  },
})

export const getTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': DnsPreferencesSchema['~standard'] },
})

export const postTailnetTailnetDnsPreferencesHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: { '~standard': DnsPreferencesSchema['~standard'] },
  response: { '~standard': DnsPreferencesSchema['~standard'] },
})

export const getTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': DnsSearchPathsSchema['~standard'] },
})

export const postTailnetTailnetDnsSearchpathsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: { '~standard': DnsSearchPathsSchema['~standard'] },
  response: { '~standard': DnsSearchPathsSchema['~standard'] },
})

export const getTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': SplitDnsSchema['~standard'] },
})

export const putTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: { '~standard': SplitDnsSchema['~standard'] },
  response: { '~standard': SplitDnsSchema['~standard'] },
})

export const patchTailnetTailnetDnsSplitDnsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: { '~standard': SplitDnsSchema['~standard'] },
  response: { '~standard': SplitDnsSchema['~standard'] },
})

export const getTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': DnsConfigurationSchema['~standard'] },
})

export const postTailnetTailnetDnsConfigurationHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: { '~standard': DnsConfigurationSchema['~standard'] },
  response: { '~standard': DnsConfigurationSchema['~standard'] },
})

export const getTailnetTailnetKeysHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  query: {
    '~standard': type({
      all: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'keys?': type(KeySchema).array().describe('A list of the active keys.') })[
      '~standard'
    ],
  },
})

export const postTailnetTailnetKeysHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'keyType?': type("'auth' | 'client' | 'federated'").describe(
        'The type of key to create. Defaults to "auth" if omitted.\n',
      ),
      'description?': type('string').describe(
        'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
      ),
      'capabilities?': KeyCapabilitiesSchema,
      'expirySeconds?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.\n\nOnly applies to auth keys.\n',
        ),
      'scopes?': type('string[]').describe(
        'A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n\nOnly applies to OAuth clients and federated identities.\n',
      ),
      'tags?': type('string[]').describe(
        'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n\nOnly applies to OAuth clients and federated identities.\n',
      ),
      'issuer?': type('string.url').describe(
        'The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.\n\nOnly applies to federated identities.\n',
      ),
      'subject?': type('string').describe(
        'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
      'audience?': type('string').describe(
        'The value used when matching against the `aud` claim from an OIDC identity token.\n\nSpecifying the audience is optional as Tailscale will generate a secure audience at creation time by default.\nIt is recommended to let Tailscale generate the audience unless the identity provider you are integrating with\nrequires a specific audience format.\n\nOnly applies to federated identities.\n',
      ),
      'customClaimRules?': type({ '[string]': 'string' }).describe(
        'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': KeySchema['~standard'] },
})

export const getTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', keyId: 'string' })['~standard'] },
  response: { '~standard': KeySchema['~standard'] },
})

export const putTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', keyId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'keyType?': type("'client' | 'federated'").describe('The type of the key being updated.\n'),
      'description?': type('string').describe(
        'A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.\n',
      ),
      'scopes?': type('string[]').describe(
        'A list of scopes to grant to the key. At least one scope is required.\nSee [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.\n',
      ),
      'tags?': type('string[]').describe(
        'A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential\'s tags.\nMandatory if the scopes include "devices:core" or "auth_keys".\n',
      ),
      'issuer?': type('string.url').describe(
        'The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.\n\nOnly applies to federated identities.\n',
      ),
      'subject?': type('string').describe(
        'The pattern used when matching against the `sub` claim from an OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
      'audience?': type('string').describe(
        'The value used when matching against the `aud` claim from an OIDC identity token.\n\nOnly applies to federated identities.\n',
      ),
      'customClaimRules?': type({ '[string]': 'string' }).describe(
        'A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token.\nPatterns can include `*` characters to match against any character.\n\nOnly applies to federated identities.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': KeySchema['~standard'] },
})

export const deleteTailnetTailnetKeysKeyIdHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', keyId: 'string' })['~standard'] },
})

export const getTailnetTailnetAclHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'accept?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postTailnetTailnetAclHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  header: { '~standard': type({ 'accept?': 'string', 'if-match?': 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postTailnetTailnetAclPreviewHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  query: { '~standard': type({ type: "'user' | 'ipport'", previewFor: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      matches: type(
        type({
          users: type('string[]').describe('Source entities affected by the rule.\n'),
          ports: type('string[]').describe('Destinations that can be accessed.\n'),
          lineNumber: type('number.integer').describe("The rule's location in the policy file.\n"),
        }),
      ).array(),
      type: type('string').describe('Echoes the `type` provided in the request.\n'),
      previewFor: type('string').describe('Echoes the `previewFor` provided in the request.\n'),
    })['~standard'],
  },
})

export const postTailnetTailnetAclValidateHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(
        type({
          src: type('string').describe(
            "Specifies the user identity to test, which can be \na [user's email address](https://tailscale.com/docs/reference/syntax/policy-file#reference-users),\na [group](https://tailscale.com/docs/reference/syntax/policy-file#groups),\na [tag](https://tailscale.com/docs/features/tags),\nor a [host](https://tailscale.com/docs/reference/syntax/policy-file#hosts) that maps to an IP address.\nThe test case runs from the perspective of a device authenticated with the provided identity.\n",
          ),
          'srcPostureAttrs?': type({ '[string]': 'string | number | boolean' }).describe(
            'Specifies the [device posture attributes](https://tailscale.com/docs/reference/syntax/policy-file#proto-1)\nas key-value pairs to use when evaluating posture conditions in access rules.\nYou only need to use this field if the access rules contain \n[device posture conditions](https://tailscale.com/docs/features/device-posture#device-posture-conditions).\n',
          ),
          'proto?': type('string').describe(
            'Specifies the IP protocol for `accept` and `deny` rules,\nsimilar to the `proto` field in [ACL rules](https://tailscale.com/docs/reference/syntax/policy-file#acls).\nWhen omitted, the test checks for either TCP or UDP access.\n',
          ),
          'accept?': type('string[]').describe(
            'Specifies destinations to accept. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, an `accept` destination cannot be `tags:*`.\n',
          ),
          'deny?': type('string[]').describe(
            'Specifies destinations to deny. Each destination in the list is of the form `host:port`\nwhere `port` is a single numeric port and `host` is in the format described in the\n[acl syntax](https://tailscale.com/docs/reference/syntax/policy-file#accept-and-deny-destinations) documentation.\n\nSources in `src` and `destinations` must refer to specific entities and do not support `*` wildcards.\nFor example, a `deny` destination cannot be `tags:*`.\n',
          ),
        }),
      )
        .array()
        .describe('Array of ACL tests.\n'),
    ).or(type('string').describe('The JSON representation of the policy file.\n'))['~standard'],
  },
  response: {
    '~standard': type({ 'message?': 'string', 'data?': type(type({})).array() })['~standard'],
  },
})

export const getTailnetTailnetPostureIntegrationsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'integrations?': type(PostureIntegrationSchema)
        .array()
        .describe('List of PostureIntegrations.'),
    })['~standard'],
  },
})

export const postTailnetTailnetPostureIntegrationsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: { '~standard': PostureIntegrationSchema['~standard'] },
  response: { '~standard': PostureIntegrationSchema['~standard'] },
})

export const getTailnetTailnetUsersHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'member' | 'shared' | 'all'",
      'role?':
        "'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor' | 'all'",
    })['~standard'],
  },
  response: { '~standard': type({ 'users?': type(UserSchema).array() })['~standard'] },
})

export const getTailnetTailnetContactsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'account?': ContactSchema,
      'support?': ContactSchema,
      'security?': ContactSchema,
    })['~standard'],
  },
})

export const patchTailnetTailnetContactsContactTypeHandler = defineHandler({
  param: {
    '~standard': type({ tailnet: 'string', contactType: "'account' | 'support' | 'security'" })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({ email: type('string').describe("The contact's email address.") })[
      '~standard'
    ],
  },
})

export const postTailnetTailnetContactsContactTypeResendVerificationEmailHandler = defineHandler({
  param: {
    '~standard': type({ tailnet: 'string', contactType: "'account' | 'support' | 'security'" })[
      '~standard'
    ],
  },
})

export const getTailnetTailnetWebhooksHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': type({ 'webhooks?': type(WebhookSchema).array() })['~standard'] },
})

export const postTailnetTailnetWebhooksHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type({
      endpointUrl: type('string').describe(
        'The endpoint that events are sent to from Tailscale via POST requests.\n',
      ),
      'providerType?': ProviderTypeSchema,
      subscriptions: SubscriptionsSchema,
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getTailnetTailnetSettingsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': TailnetSettingsSchema['~standard'] },
})

export const patchTailnetTailnetSettingsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: { '~standard': TailnetSettingsSchema['~standard'] },
  response: { '~standard': TailnetSettingsSchema['~standard'] },
})

export const getTailnetTailnetServicesHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'vipServices?': type(VIPServiceInfoSchema).array() })['~standard'],
  },
})

export const getTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', serviceName: 'string' })['~standard'] },
  response: { '~standard': VIPServiceInfoSchema['~standard'] },
})

export const putTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', serviceName: 'string' })['~standard'] },
  json: { '~standard': VIPServiceInfoPutSchema['~standard'] },
  response: { '~standard': VIPServiceInfoSchema['~standard'] },
})

export const deleteTailnetTailnetServicesServiceNameHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', serviceName: 'string' })['~standard'] },
})

export const getTailnetTailnetServicesServiceNameDevicesHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', serviceName: 'string' })['~standard'] },
  response: { '~standard': type({ 'hosts?': type(ServiceHostInfoSchema).array() })['~standard'] },
})

export const getTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: {
    '~standard': type({ tailnet: 'string', serviceName: 'string', deviceId: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': VIPServiceApprovalSchema['~standard'] },
})

export const postTailnetTailnetServicesServiceNameDeviceDeviceIdApprovedHandler = defineHandler({
  param: {
    '~standard': type({ tailnet: 'string', serviceName: 'string', deviceId: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'approved?': type('boolean').describe(
        'Indicates whether to approve or revoke approval for the Service on the device.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': VIPServiceApprovalSchema['~standard'] },
})

export const getTailnetTailnetOauthAppsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  response: { '~standard': type({ 'oauthApps?': type(OAuthAppSchema).array() })['~standard'] },
})

export const postTailnetTailnetOauthAppsHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: NameSchema,
      'description?': DescriptionSchema,
      redirectURIs: RedirectURIsSchema,
      scopes: ScopesSchema,
      'allowedNodeAttributes?': AllowedNodeAttributesSchema,
    })['~standard'],
  },
  response: { '~standard': OAuthAppSchema['~standard'] },
})

export const getTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', appId: 'string' })['~standard'] },
  response: { '~standard': OAuthAppSchema['~standard'] },
})

export const putTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', appId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: NameSchema,
      'description?': DescriptionSchema,
      redirectURIs: RedirectURIsSchema,
      scopes: ScopesSchema,
      'allowedNodeAttributes?': AllowedNodeAttributesSchema,
    })['~standard'],
  },
  response: { '~standard': OAuthAppSchema['~standard'] },
})

export const deleteTailnetTailnetOauthAppsAppIdHandler = defineHandler({
  param: { '~standard': type({ tailnet: 'string', appId: 'string' })['~standard'] },
})

export const getDeviceDeviceIdHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': "'all' | 'default'" })['~standard'] },
  response: { '~standard': DeviceSchema['~standard'] },
})

export const deleteDeviceDeviceIdHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
})

export const postDeviceDeviceIdExpireHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
})

export const getDeviceDeviceIdRoutesHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  response: { '~standard': DeviceRoutesSchema['~standard'] },
})

export const postDeviceDeviceIdRoutesHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'routes?': type('string[]').describe('The new list of enabled subnet routes.\n'),
    })['~standard'],
  },
  response: { '~standard': DeviceRoutesSchema['~standard'] },
})

export const postDeviceDeviceIdAuthorizedHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      authorized: type('boolean').describe(
        '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
      ),
    })['~standard'],
  },
})

export const postDeviceDeviceIdNameHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe(
        'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
      ),
    })['~standard'],
  },
})

export const postDeviceDeviceIdTagsHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'tags?': type('string[]').describe('The new list of tags for the device.\n'),
    })['~standard'],
  },
})

export const postDeviceDeviceIdKeyHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      keyExpiryDisabled: type('boolean').describe(
        "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
      ),
    })['~standard'],
  },
})

export const postDeviceDeviceIdIpHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: {
    '~standard': type({ ipv4: type('string').describe('The new IPv4 address for the device.\n') })[
      '~standard'
    ],
  },
})

export const getDeviceDeviceIdAttributesHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  response: { '~standard': DevicePostureAttributesSchema['~standard'] },
})

export const postDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: 'string',
      attributeKey: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'value?': type('string | number | boolean').describe(
        'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
      ),
      'expiry?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
      ),
      'comment?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': DevicePostureAttributesSchema['~standard'] },
})

export const deleteDeviceDeviceIdAttributesAttributeKeyHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: 'string',
      attributeKey: type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
})

export const getDeviceDeviceIdDeviceInvitesHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  response: { '~standard': type(DeviceInviteSchema).array()['~standard'] },
})

export const postDeviceDeviceIdDeviceInvitesHandler = defineHandler({
  param: { '~standard': type({ deviceId: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'multiUse?': type('boolean').describe(
          'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
        ),
        'allowExitNode?': type('boolean').describe(
          'Whether the invited user can use the device as an exit node when it advertises as one.\n',
        ),
        'email?': type('string').describe(
          "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
        ),
      }),
    ).array()['~standard'],
  },
  response: { '~standard': type(DeviceInviteSchema).array()['~standard'] },
})

export const getUserInvitesUserInviteIdHandler = defineHandler({
  param: { '~standard': type({ userInviteId: 'string' })['~standard'] },
  response: { '~standard': UserInviteSchema['~standard'] },
})

export const deleteUserInvitesUserInviteIdHandler = defineHandler({
  param: { '~standard': type({ userInviteId: 'string' })['~standard'] },
})

export const postUserInvitesUserInviteIdResendHandler = defineHandler({
  param: { '~standard': type({ userInviteId: 'string' })['~standard'] },
})

export const getDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: { '~standard': type({ deviceInviteId: 'string' })['~standard'] },
  response: { '~standard': DeviceInviteSchema['~standard'] },
})

export const deleteDeviceInvitesDeviceInviteIdHandler = defineHandler({
  param: { '~standard': type({ deviceInviteId: 'string' })['~standard'] },
})

export const postDeviceInvitesDeviceInviteIdResendHandler = defineHandler({
  param: { '~standard': type({ deviceInviteId: 'string' })['~standard'] },
})

export const postDeviceInvitesAcceptHandler = defineHandler({
  json: {
    '~standard': type({
      invite: type('string').describe(
        'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'device?': type({
        'id?': type('string').describe('The `nodeId` for the device.\n'),
        'os?': type('string').describe('The operating system that the device is running.\n'),
        'name?': type('string').describe('The name of the device.\n'),
        'fqdn?': type('string').describe(
          'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
        ),
        'ipv4?': type('string').describe('The IPv4 address of the device.\n'),
        'ipv6?': type('string').describe('The IPv6 address of the device.\n'),
        'includeExitNode?': type('boolean').describe(
          'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
        ),
      }).describe('Information about the device being shared.\n'),
      'sharer?': type({
        'id?': type('string').describe('The ID of the user who created the share invite.\n'),
        'displayName?': type('string').describe(
          'The display name of the user who created the share invite.\n',
        ),
        'loginName?': type('string').describe(
          'The email address of the user who created the share invite.\n',
        ),
        'profilePicURL?': type('string').describe(
          'The profile pic URL for the user who created the share invite.\n',
        ),
      }).describe('The user who create the device share invite.\n'),
      'acceptedBy?': type({
        'id?': type('string').describe('The ID of the user who accepted the share invite.\n'),
        'displayName?': type('string').describe(
          'The display name of the user who accepted the share invite.\n',
        ),
        'loginName?': type('string').describe(
          'The email address of the user who accepted the share invite.\n',
        ),
        'profilePicURL?': type('string').describe(
          'The profile pic URL for the user who accepted the share invite.\n',
        ),
      }).describe('The user accepting the device share invite.\n'),
    })['~standard'],
  },
})

export const getPostureIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PostureIntegrationSchema['~standard'] },
})

export const deletePostureIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchPostureIntegrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': PostureIntegrationSchema['~standard'] },
  response: { '~standard': PostureIntegrationSchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postUsersUserIdRoleHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'role?': type(
        "'owner' | 'member' | 'admin' | 'it-admin' | 'network-admin' | 'billing-admin' | 'auditor'",
      ).describe(
        'The role of the user. Learn more about [user roles](/docs/reference/user-roles).\nA pending user cannot be made the owner until they are approved.\n',
      ),
    })['~standard'],
  },
})

export const postUsersUserIdApproveHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postUsersUserIdSuspendHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postUsersUserIdRestoreHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const postUsersUserIdDeleteHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
})

export const getWebhooksEndpointIdHandler = defineHandler({
  param: { '~standard': type({ endpointId: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksEndpointIdHandler = defineHandler({
  param: { '~standard': type({ endpointId: 'string' })['~standard'] },
})

export const patchWebhooksEndpointIdHandler = defineHandler({
  param: { '~standard': type({ endpointId: 'string' })['~standard'] },
  json: { '~standard': type({ 'subscriptions?': SubscriptionsSchema })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const postWebhooksEndpointIdTestHandler = defineHandler({
  param: { '~standard': type({ endpointId: 'string' })['~standard'] },
})

export const postWebhooksEndpointIdRotateHandler = defineHandler({
  param: { '~standard': type({ endpointId: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: { '~standard': type({ organization: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListOrganizationTailnetsResponseSchema['~standard'] },
})

export const postOrganizationsOrganizationTailnetsHandler = defineHandler({
  param: { '~standard': type({ organization: 'string' })['~standard'] },
  json: { '~standard': CreateOrganizationTailnetRequestSchema['~standard'] },
  response: { '~standard': CreateOrganizationTailnetResponseSchema['~standard'] },
})
