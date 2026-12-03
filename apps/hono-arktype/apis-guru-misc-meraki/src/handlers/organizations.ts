import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('query', type({ 'status?': "'completed' | 'failed' | 'pending'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        actions: type(
          type({
            'body?': type({}).describe('The body of the action'),
            operation: type('string').describe('The operation to be used'),
            resource: type('string').describe('Unique identifier for the resource to be acted on'),
          }),
        )
          .array()
          .describe(
            "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          ),
        'confirmed?': type('boolean').describe(
          'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
        ),
        'synchronous?': type('boolean').describe(
          'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', type({ organizationId: 'string', actionBatchId: 'string' })),
    sValidator(
      'json',
      type({
        'confirmed?': type('boolean').describe(
          'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
        ),
        'synchronous?': type('boolean').describe(
          'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', type({ organizationId: 'string', actionBatchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'authenticationMethod?': type("'Cisco SecureX Sign-On' | 'Email'").describe(
          "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
        ),
        email: type('string').describe(
          'The email of the dashboard administrator. This attribute can not be updated.',
        ),
        name: type('string').describe('The name of the dashboard administrator'),
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the dashboard administrator has privileges on'),
        orgAccess: type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        ),
        'tags?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the tag',
            ),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the dashboard administrator has privileges on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', type({ organizationId: 'string', adminId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the dashboard administrator'),
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the dashboard administrator has privileges on'),
        'orgAccess?': type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        ),
        'tags?': type(
          type({
            access: type('string').describe(
              'The privilege of the dashboard administrator on the tag',
            ),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the dashboard administrator has privileges on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', type({ organizationId: 'string', adminId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    sValidator('param', type({ organizationId: 'string' })),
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
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'adminId?': 'string',
        'path?': 'string',
        'method?': 'string',
        'responseCode?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sourceIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    sValidator('param', type({ organizationId: 'string' })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'licenses?': type(
          type({
            key: type('string').describe('The key of the license'),
            'mode?': type("'addDevices' | 'renew'").describe(
              "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
            ),
          }),
        )
          .array()
          .describe('The licenses that should be claimed'),
        'orders?': type('string[]').describe('The numbers of the orders that should be claimed'),
        'serials?': type('string[]').describe('The serials of the devices that should be claimed'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', type({ name: type('string').describe('The name of the new organization') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', type({ organizationId: 'string', configTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switchProfiles',
    sValidator('param', type({ organizationId: 'string', configTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    sValidator('param', type({ organizationId: 'string' })),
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
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkId?': 'string',
        'adminId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/deviceStatuses',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'configurationUpdatedAfter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        address: type('string').describe(
          'The IP address (IPv4 only) or hostname of the media server to monitor',
        ),
        name: type('string').describe('The name of the VoIP provider'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator('param', type({ organizationId: 'string', monitoredMediaServerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator('param', type({ organizationId: 'string', monitoredMediaServerId: 'string' })),
    sValidator(
      'json',
      type({
        'address?': type('string').describe(
          'The IP address (IPv4 only) or hostname of the media server to monitor',
        ),
        'name?': type('string').describe('The name of the VoIP provider'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator('param', type({ organizationId: 'string', monitoredMediaServerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'includeLicenseInfo?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenseState',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'deviceSerial?': 'string',
        'networkId?': 'string',
        'state?':
          "'active' | 'expired' | 'expiring' | 'recentlyQueued' | 'unused' | 'unusedActive'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        licenseId: type('string').describe('The ID of the SM license to assign seats from'),
        networkId: type('string').describe('The ID of the SM network to assign the seats to'),
        seatCount: type('number.integer').describe(
          'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        destOrganizationId: type('string').describe(
          'The ID of the organization to move the SM seats to',
        ),
        licenseId: type('string').describe('The ID of the SM license to move the seats from'),
        seatCount: type('number.integer').describe(
          'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        licenseIdToRenew: type('string').describe(
          'The ID of the SM license to renew. This license must already be assigned to an SM network',
        ),
        unusedLicenseId: type('string').describe(
          "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', type({ organizationId: 'string', licenseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('query', type({ 'configTemplateId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'copyFromNetworkId?': type('string').describe(
          "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
        ),
        'disableMyMerakiCom?': type('boolean').describe(
          "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
        ),
        'disableRemoteStatusPage?': type('boolean').describe(
          "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
        ),
        name: type('string').describe('The name of the new network'),
        'tags?': type('string').describe(
          'A space-separated list of tags to be applied to the network',
        ),
        'timeZone?': type('string').describe(
          "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        ),
        type: type('string').describe(
          'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'enrollmentString?': type('string').describe(
          "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
        ),
        name: type('string').describe('The name of the combined network'),
        networkIds: type('string[]').describe(
          'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the SAML administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the SAML administrator has privileges on'),
        orgAccess: type('string').describe(
          'The privilege of the SAML administrator on the organization',
        ),
        role: type('string').describe('The role of the SAML administrator'),
        'tags?': type(
          type({
            access: type('string').describe('The privilege of the SAML administrator on the tag'),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the SAML administrator has privleges on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', type({ organizationId: 'string', samlRoleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', type({ organizationId: 'string', samlRoleId: 'string' })),
    sValidator(
      'json',
      type({
        'networks?': type(
          type({
            access: type('string').describe(
              'The privilege of the SAML administrator on the network',
            ),
            id: type('string').describe('The network ID'),
          }),
        )
          .array()
          .describe('The list of networks that the SAML administrator has privileges on'),
        'orgAccess?': type('string').describe(
          'The privilege of the SAML administrator on the organization',
        ),
        'role?': type('string').describe('The role of the SAML administrator'),
        'tags?': type(
          type({
            access: type('string').describe('The privilege of the SAML administrator on the tag'),
            tag: type('string').describe('The name of the tag'),
          }),
        )
          .array()
          .describe('The list of tags that the SAML administrator has privleges on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/security/intrusionSettings',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/security/intrusionSettings',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        whitelistedRules: type(
          type({
            'message?': type('string').describe(
              'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
            ),
            ruleId: type('string').describe(
              'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
            ),
          }),
        )
          .array()
          .describe('Sets a list of specific SNORT signatures to allow'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/securityEvents',
    sValidator('param', type({ organizationId: 'string' })),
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
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        peers: type(
          type({
            'ikeVersion?': type("'1' | '2'").describe(
              "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
            ),
            'ipsecPolicies?': type({
              'childAuthAlgo?': type('string[]').describe(
                "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
              ),
              'childCipherAlgo?': type('string[]').describe(
                "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
              ),
              'childLifetime?': type('number.integer').describe(
                'The lifetime of the Phase 2 SA in seconds.',
              ),
              'childPfsGroup?': type('string[]').describe(
                "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
              ),
              'ikeAuthAlgo?': type('string[]').describe(
                "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
              ),
              'ikeCipherAlgo?': type('string[]').describe(
                "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
              ),
              'ikeDiffieHellmanGroup?': type('string[]').describe(
                "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
              ),
              'ikeLifetime?': type('number.integer').describe(
                'The lifetime of the Phase 1 SA in seconds.',
              ),
              'ikePrfAlgo?': type("'default' | 'prfmd5' | 'prfsha1' | 'prfsha256'")
                .array()
                .describe(
                  "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                ),
            }).describe(
              'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
            ),
            'ipsecPoliciesPreset?': type('string').describe(
              "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
            ),
            name: type('string').describe('The name of the VPN peer'),
            'networkTags?': type('string[]').describe(
              "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
            ),
            privateSubnets: type('string[]').describe(
              'The list of the private subnets of the VPN peer',
            ),
            publicIp: type('string').describe('The public IP of the VPN peer'),
            'remoteId?': type('string').describe(
              '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
            ),
            secret: type('string').describe('The shared secret with the VPN peer'),
          }),
        )
          .array()
          .describe('The list of VPN peers'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinksLossAndLatency',
    sValidator('param', type({ organizationId: 'string' })),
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
        'uplink?': "'cellular' | 'wan1' | 'wan2'",
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/vpnFirewallRules',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/vpnFirewallRules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            'syslogEnabled?': type('boolean').describe(
              'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
            ),
          }),
        )
          .array()
          .describe('An ordered array of the firewall rules (not including the default rule)'),
        'syslogDefaultRule?': type('boolean').describe(
          "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
