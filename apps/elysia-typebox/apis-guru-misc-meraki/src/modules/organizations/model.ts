import { t, type UnwrapSchema } from 'elysia'

export const OrganizationsModel = {
  getOrganizationsResponse200: t.Array(t.Object({})),
  getOrganizationParams: t.Object({ organizationId: t.String() }),
  getOrganizationResponse200: t.Object({}),
  getOrganizationActionBatchesParams: t.Object({ organizationId: t.String() }),
  getOrganizationActionBatchesQuery: t.Object({
    status: t.Optional(t.UnionEnum(['completed', 'failed', 'pending'], { default: undefined })),
  }),
  getOrganizationActionBatchesResponse200: t.Array(t.Object({})),
  createOrganizationActionBatchParams: t.Object({ organizationId: t.String() }),
  createOrganizationActionBatchBody: t.Object(
    {
      actions: t.Array(
        t.Object({
          body: t.Optional(t.Object({}, { description: 'The body of the action', default: {} })),
          operation: t.String({ description: 'The operation to be used' }),
          resource: t.String({ description: 'Unique identifier for the resource to be acted on' }),
        }),
        {
          description:
            "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
        },
      ),
      confirmed: t.Optional(
        t.Boolean({
          description:
            'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
        }),
      ),
      synchronous: t.Optional(
        t.Boolean({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
        }),
      ),
    },
    {
      example: {
        actions: [
          {
            body: { name: 'Group 1' },
            operation: 'create',
            resource: '/networks/L_XXXXX/groupPolicies',
          },
        ],
        confirmed: true,
        synchronous: false,
      },
    },
  ),
  createOrganizationActionBatchResponse201: t.Object({}),
  updateOrganizationActionBatchParams: t.Object({
    organizationId: t.String(),
    actionBatchId: t.String(),
  }),
  updateOrganizationActionBatchBody: t.Object(
    {
      confirmed: t.Optional(
        t.Boolean({
          description:
            'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
        }),
      ),
      synchronous: t.Optional(
        t.Boolean({
          description:
            'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
        }),
      ),
    },
    { example: { confirmed: true, synchronous: false } },
  ),
  updateOrganizationActionBatchResponse200: t.Object({}),
  deleteOrganizationActionBatchParams: t.Object({
    organizationId: t.String(),
    actionBatchId: t.String(),
  }),
  getOrganizationAdminsParams: t.Object({ organizationId: t.String() }),
  getOrganizationAdminsResponse200: t.Array(t.Object({})),
  createOrganizationAdminParams: t.Object({ organizationId: t.String() }),
  createOrganizationAdminBody: t.Object(
    {
      authenticationMethod: t.Optional(
        t.UnionEnum(['Cisco SecureX Sign-On', 'Email'], {
          description:
            "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
          default: undefined,
        }),
      ),
      email: t.String({
        description: 'The email of the dashboard administrator. This attribute can not be updated.',
      }),
      name: t.String({ description: 'The name of the dashboard administrator' }),
      networks: t.Optional(
        t.Array(
          t.Object({
            access: t.String({
              description: 'The privilege of the dashboard administrator on the network',
            }),
            id: t.String({ description: 'The network ID' }),
          }),
          {
            description: 'The list of networks that the dashboard administrator has privileges on',
          },
        ),
      ),
      orgAccess: t.UnionEnum(['enterprise', 'full', 'none', 'read-only'], {
        description:
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        default: undefined,
      }),
      tags: t.Optional(
        t.Array(
          t.Object({
            access: t.String({
              description: 'The privilege of the dashboard administrator on the tag',
            }),
            tag: t.String({ description: 'The name of the tag' }),
          }),
          { description: 'The list of tags that the dashboard administrator has privileges on' },
        ),
      ),
    },
    {
      example: {
        email: 'miles@meraki.com',
        name: 'Miles Meraki',
        orgAccess: 'none',
        tags: [{ access: 'read-only', tag: 'west' }],
      },
    },
  ),
  createOrganizationAdminResponse201: t.Object({}),
  updateOrganizationAdminParams: t.Object({ organizationId: t.String(), adminId: t.String() }),
  updateOrganizationAdminBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of the dashboard administrator' })),
      networks: t.Optional(
        t.Array(
          t.Object({
            access: t.String({
              description: 'The privilege of the dashboard administrator on the network',
            }),
            id: t.String({ description: 'The network ID' }),
          }),
          {
            description: 'The list of networks that the dashboard administrator has privileges on',
          },
        ),
      ),
      orgAccess: t.Optional(
        t.UnionEnum(['enterprise', 'full', 'none', 'read-only'], {
          description:
            "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          default: undefined,
        }),
      ),
      tags: t.Optional(
        t.Array(
          t.Object({
            access: t.String({
              description: 'The privilege of the dashboard administrator on the tag',
            }),
            tag: t.String({ description: 'The name of the tag' }),
          }),
          { description: 'The list of tags that the dashboard administrator has privileges on' },
        ),
      ),
    },
    {
      example: {
        name: 'Miles Meraki',
        orgAccess: 'none',
        tags: [{ access: 'read-only', tag: 'west' }],
      },
    },
  ),
  updateOrganizationAdminResponse200: t.Object({}),
  deleteOrganizationAdminParams: t.Object({ organizationId: t.String(), adminId: t.String() }),
  getOrganizationApiRequestsParams: t.Object({ organizationId: t.String() }),
  getOrganizationApiRequestsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    adminId: t.Optional(t.String()),
    path: t.Optional(t.String()),
    method: t.Optional(t.String()),
    responseCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sourceIp: t.Optional(t.String()),
  }),
  getOrganizationApiRequestsResponse200: t.Array(t.Object({})),
  getOrganizationApiRequestsOverviewParams: t.Object({ organizationId: t.String() }),
  getOrganizationApiRequestsOverviewQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
  }),
  getOrganizationApiRequestsOverviewResponse200: t.Object({}),
  claimIntoOrganizationParams: t.Object({ organizationId: t.String() }),
  claimIntoOrganizationBody: t.Object(
    {
      licenses: t.Optional(
        t.Array(
          t.Object({
            key: t.String({ description: 'The key of the license' }),
            mode: t.Optional(
              t.UnionEnum(['addDevices', 'renew'], {
                description:
                  "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                default: undefined,
              }),
            ),
          }),
          { description: 'The licenses that should be claimed' },
        ),
      ),
      orders: t.Optional(
        t.Array(t.String(), { description: 'The numbers of the orders that should be claimed' }),
      ),
      serials: t.Optional(
        t.Array(t.String(), { description: 'The serials of the devices that should be claimed' }),
      ),
    },
    {
      example: {
        licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
        orders: ['4CXXXXXXX'],
        serials: ['Q234-ABCD-5678'],
      },
    },
  ),
  claimIntoOrganizationResponse200: t.Object({}),
  cloneOrganizationParams: t.Object({ organizationId: t.String() }),
  cloneOrganizationBody: t.Object(
    { name: t.String({ description: 'The name of the new organization' }) },
    { example: { name: 'My organization' } },
  ),
  cloneOrganizationResponse201: t.Object({}),
  getOrganizationConfigTemplatesParams: t.Object({ organizationId: t.String() }),
  getOrganizationConfigTemplatesResponse200: t.Array(t.Object({})),
  deleteOrganizationConfigTemplateParams: t.Object({
    organizationId: t.String(),
    configTemplateId: t.String(),
  }),
  getOrganizationConfigTemplateSwitchProfilesParams: t.Object({
    organizationId: t.String(),
    configTemplateId: t.String(),
  }),
  getOrganizationConfigTemplateSwitchProfilesResponse200: t.Array(t.Object({})),
  getOrganizationConfigurationChangesParams: t.Object({ organizationId: t.String() }),
  getOrganizationConfigurationChangesQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    networkId: t.Optional(t.String()),
    adminId: t.Optional(t.String()),
  }),
  getOrganizationConfigurationChangesResponse200: t.Array(t.Object({})),
  getOrganizationDeviceStatusesParams: t.Object({ organizationId: t.String() }),
  getOrganizationDeviceStatusesResponse200: t.Array(t.Object({})),
  getOrganizationDevicesParams: t.Object({ organizationId: t.String() }),
  getOrganizationDevicesQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    configurationUpdatedAfter: t.Optional(t.String()),
  }),
  getOrganizationDevicesResponse200: t.Array(t.Object({})),
  getOrganizationInsightMonitoredMediaServersParams: t.Object({ organizationId: t.String() }),
  getOrganizationInsightMonitoredMediaServersResponse200: t.Array(t.Object({})),
  createOrganizationInsightMonitoredMediaServerParams: t.Object({ organizationId: t.String() }),
  createOrganizationInsightMonitoredMediaServerBody: t.Object(
    {
      address: t.String({
        description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
      }),
      name: t.String({ description: 'The name of the VoIP provider' }),
    },
    { example: { address: '123.123.123.1', name: 'Sample VoIP Provider' } },
  ),
  createOrganizationInsightMonitoredMediaServerResponse201: t.Object({}),
  getOrganizationInsightMonitoredMediaServerParams: t.Object({
    organizationId: t.String(),
    monitoredMediaServerId: t.String(),
  }),
  getOrganizationInsightMonitoredMediaServerResponse200: t.Object({}),
  updateOrganizationInsightMonitoredMediaServerParams: t.Object({
    organizationId: t.String(),
    monitoredMediaServerId: t.String(),
  }),
  updateOrganizationInsightMonitoredMediaServerBody: t.Object(
    {
      address: t.Optional(
        t.String({
          description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
        }),
      ),
      name: t.Optional(t.String({ description: 'The name of the VoIP provider' })),
    },
    { example: { address: '123.123.123.1', name: 'Sample VoIP Provider' } },
  ),
  updateOrganizationInsightMonitoredMediaServerResponse200: t.Object({}),
  deleteOrganizationInsightMonitoredMediaServerParams: t.Object({
    organizationId: t.String(),
    monitoredMediaServerId: t.String(),
  }),
  getOrganizationInventoryParams: t.Object({ organizationId: t.String() }),
  getOrganizationInventoryQuery: t.Object({ includeLicenseInfo: t.Optional(t.Boolean()) }),
  getOrganizationInventoryResponse200: t.Array(t.Object({})),
  getOrganizationLicenseStateParams: t.Object({ organizationId: t.String() }),
  getOrganizationLicenseStateResponse200: t.Object({}),
  getOrganizationLicensesParams: t.Object({ organizationId: t.String() }),
  getOrganizationLicensesQuery: t.Object({
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
    deviceSerial: t.Optional(t.String()),
    networkId: t.Optional(t.String()),
    state: t.Optional(
      t.UnionEnum(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive'], {
        default: undefined,
      }),
    ),
  }),
  getOrganizationLicensesResponse200: t.Array(t.Object({})),
  assignOrganizationLicensesSeatsParams: t.Object({ organizationId: t.String() }),
  assignOrganizationLicensesSeatsBody: t.Object(
    {
      licenseId: t.String({ description: 'The ID of the SM license to assign seats from' }),
      networkId: t.String({ description: 'The ID of the SM network to assign the seats to' }),
      seatCount: t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
      }),
    },
    { example: { licenseId: '1234', networkId: 'N_24329156', seatCount: 20 } },
  ),
  assignOrganizationLicensesSeatsResponse200: t.Object({}),
  moveOrganizationLicensesSeatsParams: t.Object({ organizationId: t.String() }),
  moveOrganizationLicensesSeatsBody: t.Object(
    {
      destOrganizationId: t.String({
        description: 'The ID of the organization to move the SM seats to',
      }),
      licenseId: t.String({ description: 'The ID of the SM license to move the seats from' }),
      seatCount: t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
      }),
    },
    { example: { destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 } },
  ),
  moveOrganizationLicensesSeatsResponse200: t.Object({}),
  renewOrganizationLicensesSeatsParams: t.Object({ organizationId: t.String() }),
  renewOrganizationLicensesSeatsBody: t.Object(
    {
      licenseIdToRenew: t.String({
        description:
          'The ID of the SM license to renew. This license must already be assigned to an SM network',
      }),
      unusedLicenseId: t.String({
        description:
          "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
      }),
    },
    { example: { licenseIdToRenew: '123', unusedLicenseId: '1234' } },
  ),
  renewOrganizationLicensesSeatsResponse200: t.Object({}),
  getOrganizationLicenseParams: t.Object({ organizationId: t.String(), licenseId: t.String() }),
  getOrganizationLicenseResponse200: t.Object({}),
  getOrganizationNetworksParams: t.Object({ organizationId: t.String() }),
  getOrganizationNetworksQuery: t.Object({ configTemplateId: t.Optional(t.String()) }),
  getOrganizationNetworksResponse200: t.Array(t.Object({})),
  createOrganizationNetworkParams: t.Object({ organizationId: t.String() }),
  createOrganizationNetworkBody: t.Object(
    {
      copyFromNetworkId: t.Optional(
        t.String({
          description:
            "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
        }),
      ),
      disableMyMerakiCom: t.Optional(
        t.Boolean({
          description:
            "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        }),
      ),
      disableRemoteStatusPage: t.Optional(
        t.Boolean({
          description:
            "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        }),
      ),
      name: t.String({ description: 'The name of the new network' }),
      tags: t.Optional(
        t.String({ description: 'A space-separated list of tags to be applied to the network' }),
      ),
      timeZone: t.Optional(
        t.String({
          description:
            "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        }),
      ),
      type: t.String({
        description:
          'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
      }),
    },
    {
      example: {
        disableMyMerakiCom: false,
        name: 'Main Office',
        tags: ' tag1 tag2 ',
        timeZone: 'America/Los_Angeles',
        type: 'appliance switch camera',
      },
    },
  ),
  createOrganizationNetworkResponse201: t.Object({}),
  combineOrganizationNetworksParams: t.Object({ organizationId: t.String() }),
  combineOrganizationNetworksBody: t.Object(
    {
      enrollmentString: t.Optional(
        t.String({
          description:
            "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
        }),
      ),
      name: t.String({ description: 'The name of the combined network' }),
      networkIds: t.Array(t.String(), {
        description:
          'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
      }),
    },
    { example: { name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] } },
  ),
  combineOrganizationNetworksResponse200: t.Object({}),
  getOrganizationOpenapiSpecParams: t.Object({ organizationId: t.String() }),
  getOrganizationOpenapiSpecResponse200: t.Object({}),
  getOrganizationSamlRolesParams: t.Object({ organizationId: t.String() }),
  getOrganizationSamlRolesResponse200: t.Array(t.Object({})),
  createOrganizationSamlRoleParams: t.Object({ organizationId: t.String() }),
  createOrganizationSamlRoleBody: t.Object(
    {
      networks: t.Optional(
        t.Array(
          t.Object({
            access: t.String({
              description: 'The privilege of the SAML administrator on the network',
            }),
            id: t.String({ description: 'The network ID' }),
          }),
          { description: 'The list of networks that the SAML administrator has privileges on' },
        ),
      ),
      orgAccess: t.String({
        description: 'The privilege of the SAML administrator on the organization',
      }),
      role: t.String({ description: 'The role of the SAML administrator' }),
      tags: t.Optional(
        t.Array(
          t.Object({
            access: t.String({ description: 'The privilege of the SAML administrator on the tag' }),
            tag: t.String({ description: 'The name of the tag' }),
          }),
          { description: 'The list of tags that the SAML administrator has privleges on' },
        ),
      ),
    },
    {
      example: {
        networks: [{ access: 'full', id: 'N_24329156' }],
        orgAccess: 'none',
        role: 'myrole',
        tags: [{ access: 'read-only', tag: 'west' }],
      },
    },
  ),
  createOrganizationSamlRoleResponse201: t.Object({}),
  getOrganizationSamlRoleParams: t.Object({ organizationId: t.String(), samlRoleId: t.String() }),
  getOrganizationSamlRoleResponse200: t.Object({}),
  updateOrganizationSamlRoleParams: t.Object({
    organizationId: t.String(),
    samlRoleId: t.String(),
  }),
  updateOrganizationSamlRoleBody: t.Object(
    {
      networks: t.Optional(
        t.Array(
          t.Object({
            access: t.String({
              description: 'The privilege of the SAML administrator on the network',
            }),
            id: t.String({ description: 'The network ID' }),
          }),
          { description: 'The list of networks that the SAML administrator has privileges on' },
        ),
      ),
      orgAccess: t.Optional(
        t.String({ description: 'The privilege of the SAML administrator on the organization' }),
      ),
      role: t.Optional(t.String({ description: 'The role of the SAML administrator' })),
      tags: t.Optional(
        t.Array(
          t.Object({
            access: t.String({ description: 'The privilege of the SAML administrator on the tag' }),
            tag: t.String({ description: 'The name of the tag' }),
          }),
          { description: 'The list of tags that the SAML administrator has privleges on' },
        ),
      ),
    },
    {
      example: {
        networks: [{ access: 'full', id: 'N_24329156' }],
        orgAccess: 'none',
        tags: [{ access: 'read-only', tag: 'west' }],
      },
    },
  ),
  updateOrganizationSamlRoleResponse200: t.Object({}),
  getOrganizationSecurityIntrusionSettingsParams: t.Object({ organizationId: t.String() }),
  getOrganizationSecurityIntrusionSettingsResponse200: t.Object({}),
  updateOrganizationSecurityIntrusionSettingsParams: t.Object({ organizationId: t.String() }),
  updateOrganizationSecurityIntrusionSettingsBody: t.Object(
    {
      whitelistedRules: t.Array(
        t.Object({
          message: t.Optional(
            t.String({
              description:
                'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
            }),
          ),
          ruleId: t.String({
            description:
              'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
          }),
        }),
        { description: 'Sets a list of specific SNORT signatures to allow' },
      ),
    },
    {
      example: {
        whitelistedRules: [
          { message: 'SQL sa login failed', ruleId: 'meraki:intrusion/snort/GID/01/SID/688' },
          {
            message: 'MALWARE-OTHER Trackware myway speedbar runtime detection - switch engines',
            ruleId: 'meraki:intrusion/snort/GID/01/SID/5805',
          },
        ],
      },
    },
  ),
  updateOrganizationSecurityIntrusionSettingsResponse200: t.Object({}),
  getOrganizationSecurityEventsParams: t.Object({ organizationId: t.String() }),
  getOrganizationSecurityEventsQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    startingAfter: t.Optional(t.String()),
    endingBefore: t.Optional(t.String()),
  }),
  getOrganizationSecurityEventsResponse200: t.Array(t.Object({})),
  getOrganizationSnmpParams: t.Object({ organizationId: t.String() }),
  getOrganizationSnmpResponse200: t.Object({}),
  getOrganizationThirdPartyVPNPeersParams: t.Object({ organizationId: t.String() }),
  getOrganizationThirdPartyVPNPeersResponse200: t.Array(t.Object({})),
  updateOrganizationThirdPartyVPNPeersParams: t.Object({ organizationId: t.String() }),
  updateOrganizationThirdPartyVPNPeersBody: t.Object(
    {
      peers: t.Array(
        t.Object({
          ikeVersion: t.Optional(
            t.UnionEnum(['1', '2'], {
              description:
                "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
              default: '1',
            }),
          ),
          ipsecPolicies: t.Optional(
            t.Object(
              {
                childAuthAlgo: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                  }),
                ),
                childCipherAlgo: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                  }),
                ),
                childLifetime: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The lifetime of the Phase 2 SA in seconds.',
                  }),
                ),
                childPfsGroup: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                  }),
                ),
                ikeAuthAlgo: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                  }),
                ),
                ikeCipherAlgo: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                  }),
                ),
                ikeDiffieHellmanGroup: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                  }),
                ),
                ikeLifetime: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The lifetime of the Phase 1 SA in seconds.',
                  }),
                ),
                ikePrfAlgo: t.Optional(
                  t.Array(
                    t.UnionEnum(['default', 'prfmd5', 'prfsha1', 'prfsha256'], {
                      default: undefined,
                    }),
                    {
                      description:
                        "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                    },
                  ),
                ),
              },
              {
                description:
                  'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
              },
            ),
          ),
          ipsecPoliciesPreset: t.Optional(
            t.String({
              description:
                "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
            }),
          ),
          name: t.String({ description: 'The name of the VPN peer' }),
          networkTags: t.Optional(
            t.Array(t.String(), {
              description:
                "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
            }),
          ),
          privateSubnets: t.Array(t.String(), {
            description: 'The list of the private subnets of the VPN peer',
          }),
          publicIp: t.String({ description: 'The public IP of the VPN peer' }),
          remoteId: t.Optional(
            t.String({
              description:
                '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
            }),
          ),
          secret: t.String({ description: 'The shared secret with the VPN peer' }),
        }),
        { description: 'The list of VPN peers' },
      ),
    },
    {
      example: {
        peers: [
          {
            ikeVersion: '2',
            ipsecPolicies: {
              childAuthAlgo: ['sha1'],
              childCipherAlgo: ['aes128'],
              childLifetime: 28800,
              childPfsGroup: ['disabled'],
              ikeAuthAlgo: ['sha1'],
              ikeCipherAlgo: ['tripledes'],
              ikeDiffieHellmanGroup: ['group2'],
              ikeLifetime: 28800,
              ikePrfAlgo: ['prfsha1'],
            },
            name: 'My peer 1',
            networkTags: ['all'],
            privateSubnets: ['192.168.1.0/24', '192.168.128.0/24'],
            publicIp: '123.123.123.1',
            secret: 'asdf1234',
          },
          {
            ikeVersion: '1',
            ipsecPoliciesPreset: 'default',
            name: 'My peer 2',
            networkTags: ['none'],
            privateSubnets: ['192.168.2.0/24', '192.168.129.0/24'],
            publicIp: '123.123.123.2',
            remoteId: 'miles@meraki.com',
            secret: 'asdf56785678567856785678',
          },
        ],
      },
    },
  ),
  updateOrganizationThirdPartyVPNPeersResponse200: t.Array(t.Object({})),
  getOrganizationUplinksLossAndLatencyParams: t.Object({ organizationId: t.String() }),
  getOrganizationUplinksLossAndLatencyQuery: t.Object({
    t0: t.Optional(t.String()),
    t1: t.Optional(t.String()),
    timespan: t.Optional(t.Number({ format: 'float' })),
    uplink: t.Optional(t.UnionEnum(['cellular', 'wan1', 'wan2'], { default: undefined })),
    ip: t.Optional(t.String()),
  }),
  getOrganizationUplinksLossAndLatencyResponse200: t.Array(t.Object({})),
  getOrganizationVpnFirewallRulesParams: t.Object({ organizationId: t.String() }),
  getOrganizationVpnFirewallRulesResponse200: t.Array(t.Object({})),
  updateOrganizationVpnFirewallRulesParams: t.Object({ organizationId: t.String() }),
  updateOrganizationVpnFirewallRulesBody: t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            comment: t.Optional(t.String({ description: 'Description of the rule (optional)' })),
            destCidr: t.String({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
            }),
            destPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: t.UnionEnum(['allow', 'deny'], {
              description: "'allow' or 'deny' traffic specified by this rule",
              default: undefined,
            }),
            protocol: t.UnionEnum(['any', 'icmp', 'icmp6', 'tcp', 'udp'], {
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              default: undefined,
            }),
            srcCidr: t.String({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
            }),
            srcPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: t.Optional(
              t.Boolean({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
          {
            description: 'An ordered array of the firewall rules (not including the default rule)',
          },
        ),
      ),
      syslogDefaultRule: t.Optional(
        t.Boolean({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        }),
      ),
    },
    {
      example: {
        rules: [
          {
            comment: 'Allow TCP traffic to subnet with HTTP servers.',
            destCidr: '192.168.1.0/24',
            destPort: '443',
            policy: 'allow',
            protocol: 'tcp',
            srcCidr: 'Any',
            srcPort: 'Any',
            syslogEnabled: false,
          },
        ],
      },
    },
  ),
  updateOrganizationVpnFirewallRulesResponse200: t.Array(t.Object({})),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
