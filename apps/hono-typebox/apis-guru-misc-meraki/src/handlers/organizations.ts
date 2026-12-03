import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('completed'), Type.Literal('failed'), Type.Literal('pending')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          actions: Type.Array(
            Type.Object({
              body: Type.Optional(
                Type.Object({}, { description: 'The body of the action', default: {} }),
              ),
              operation: Type.String({ description: 'The operation to be used' }),
              resource: Type.String({
                description: 'Unique identifier for the resource to be acted on',
              }),
            }),
            {
              description:
                "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
            },
          ),
          confirmed: Type.Optional(
            Type.Boolean({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            }),
          ),
          synchronous: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            }),
          ),
        },
        {
          examples: [
            {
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
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), actionBatchId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          confirmed: Type.Optional(
            Type.Boolean({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            }),
          ),
          synchronous: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            }),
          ),
        },
        { examples: [{ confirmed: true, synchronous: false }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), actionBatchId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          authenticationMethod: Type.Optional(
            Type.Union([Type.Literal('Cisco SecureX Sign-On'), Type.Literal('Email')], {
              description:
                "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
            }),
          ),
          email: Type.String({
            description:
              'The email of the dashboard administrator. This attribute can not be updated.',
          }),
          name: Type.String({ description: 'The name of the dashboard administrator' }),
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
                id: Type.String({ description: 'The network ID' }),
              }),
              {
                description:
                  'The list of networks that the dashboard administrator has privileges on',
              },
            ),
          ),
          orgAccess: Type.Union(
            [
              Type.Literal('enterprise'),
              Type.Literal('full'),
              Type.Literal('none'),
              Type.Literal('read-only'),
            ],
            {
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            },
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the dashboard administrator on the tag',
                }),
                tag: Type.String({ description: 'The name of the tag' }),
              }),
              {
                description: 'The list of tags that the dashboard administrator has privileges on',
              },
            ),
          ),
        },
        {
          examples: [
            {
              email: 'miles@meraki.com',
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), adminId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The name of the dashboard administrator' }),
          ),
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
                id: Type.String({ description: 'The network ID' }),
              }),
              {
                description:
                  'The list of networks that the dashboard administrator has privileges on',
              },
            ),
          ),
          orgAccess: Type.Optional(
            Type.Union(
              [
                Type.Literal('enterprise'),
                Type.Literal('full'),
                Type.Literal('none'),
                Type.Literal('read-only'),
              ],
              {
                description:
                  "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
              },
            ),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the dashboard administrator on the tag',
                }),
                tag: Type.String({ description: 'The name of the tag' }),
              }),
              {
                description: 'The list of tags that the dashboard administrator has privileges on',
              },
            ),
          ),
        },
        {
          examples: [
            {
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), adminId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        adminId: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        method: Type.Optional(Type.String()),
        responseCode: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sourceIp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          licenses: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.String({ description: 'The key of the license' }),
                mode: Type.Optional(
                  Type.Union([Type.Literal('addDevices'), Type.Literal('renew')], {
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  }),
                ),
              }),
              { description: 'The licenses that should be claimed' },
            ),
          ),
          orders: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The numbers of the orders that should be claimed',
            }),
          ),
          serials: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The serials of the devices that should be claimed',
            }),
          ),
        },
        {
          examples: [
            {
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'The name of the new organization' }) },
        { examples: [{ name: 'My organization' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switchProfiles',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkId: Type.Optional(Type.String()),
        adminId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/deviceStatuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        configurationUpdatedAfter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          address: Type.String({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          }),
          name: Type.String({ description: 'The name of the VoIP provider' }),
        },
        { examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          address: Type.Optional(
            Type.String({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the VoIP provider' })),
        },
        { examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeLicenseInfo: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenseState',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        deviceSerial: Type.Optional(Type.String()),
        networkId: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('active'),
            Type.Literal('expired'),
            Type.Literal('expiring'),
            Type.Literal('recentlyQueued'),
            Type.Literal('unused'),
            Type.Literal('unusedActive'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          licenseId: Type.String({ description: 'The ID of the SM license to assign seats from' }),
          networkId: Type.String({
            description: 'The ID of the SM network to assign the seats to',
          }),
          seatCount: Type.Integer({
            description:
              'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
          }),
        },
        { examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          destOrganizationId: Type.String({
            description: 'The ID of the organization to move the SM seats to',
          }),
          licenseId: Type.String({
            description: 'The ID of the SM license to move the seats from',
          }),
          seatCount: Type.Integer({
            description:
              'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
          }),
        },
        { examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          licenseIdToRenew: Type.String({
            description:
              'The ID of the SM license to renew. This license must already be assigned to an SM network',
          }),
          unusedLicenseId: Type.String({
            description:
              "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
          }),
        },
        { examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), licenseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ configTemplateId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          copyFromNetworkId: Type.Optional(
            Type.String({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            }),
          ),
          disableMyMerakiCom: Type.Optional(
            Type.Boolean({
              description:
                "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            }),
          ),
          disableRemoteStatusPage: Type.Optional(
            Type.Boolean({
              description:
                "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            }),
          ),
          name: Type.String({ description: 'The name of the new network' }),
          tags: Type.Optional(
            Type.String({
              description: 'A space-separated list of tags to be applied to the network',
            }),
          ),
          timeZone: Type.Optional(
            Type.String({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
          type: Type.String({
            description:
              'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
          }),
        },
        {
          examples: [
            {
              disableMyMerakiCom: false,
              name: 'Main Office',
              tags: ' tag1 tag2 ',
              timeZone: 'America/Los_Angeles',
              type: 'appliance switch camera',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enrollmentString: Type.Optional(
            Type.String({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            }),
          ),
          name: Type.String({ description: 'The name of the combined network' }),
          networkIds: Type.Array(Type.String(), {
            description:
              'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
          }),
        },
        { examples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the SAML administrator on the network',
                }),
                id: Type.String({ description: 'The network ID' }),
              }),
              { description: 'The list of networks that the SAML administrator has privileges on' },
            ),
          ),
          orgAccess: Type.String({
            description: 'The privilege of the SAML administrator on the organization',
          }),
          role: Type.String({ description: 'The role of the SAML administrator' }),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the SAML administrator on the tag',
                }),
                tag: Type.String({ description: 'The name of the tag' }),
              }),
              { description: 'The list of tags that the SAML administrator has privleges on' },
            ),
          ),
        },
        {
          examples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              role: 'myrole',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), samlRoleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), samlRoleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the SAML administrator on the network',
                }),
                id: Type.String({ description: 'The network ID' }),
              }),
              { description: 'The list of networks that the SAML administrator has privileges on' },
            ),
          ),
          orgAccess: Type.Optional(
            Type.String({
              description: 'The privilege of the SAML administrator on the organization',
            }),
          ),
          role: Type.Optional(Type.String({ description: 'The role of the SAML administrator' })),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                access: Type.String({
                  description: 'The privilege of the SAML administrator on the tag',
                }),
                tag: Type.String({ description: 'The name of the tag' }),
              }),
              { description: 'The list of tags that the SAML administrator has privleges on' },
            ),
          ),
        },
        {
          examples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/security/intrusionSettings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/security/intrusionSettings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          whitelistedRules: Type.Array(
            Type.Object({
              message: Type.Optional(
                Type.String({
                  description:
                    'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                }),
              ),
              ruleId: Type.String({
                description:
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              }),
            }),
            { description: 'Sets a list of specific SNORT signatures to allow' },
          ),
        },
        {
          examples: [
            {
              whitelistedRules: [
                { message: 'SQL sa login failed', ruleId: 'meraki:intrusion/snort/GID/01/SID/688' },
                {
                  message:
                    'MALWARE-OTHER Trackware myway speedbar runtime detection - switch engines',
                  ruleId: 'meraki:intrusion/snort/GID/01/SID/5805',
                },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/securityEvents',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          peers: Type.Array(
            Type.Object({
              ikeVersion: Type.Optional(
                Type.Union([Type.Literal('1'), Type.Literal('2')], {
                  description:
                    "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                  default: '1',
                }),
              ),
              ipsecPolicies: Type.Optional(
                Type.Object(
                  {
                    childAuthAlgo: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      }),
                    ),
                    childCipherAlgo: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                      }),
                    ),
                    childLifetime: Type.Optional(
                      Type.Integer({ description: 'The lifetime of the Phase 2 SA in seconds.' }),
                    ),
                    childPfsGroup: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                      }),
                    ),
                    ikeAuthAlgo: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      }),
                    ),
                    ikeCipherAlgo: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                      }),
                    ),
                    ikeDiffieHellmanGroup: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                      }),
                    ),
                    ikeLifetime: Type.Optional(
                      Type.Integer({ description: 'The lifetime of the Phase 1 SA in seconds.' }),
                    ),
                    ikePrfAlgo: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('default'),
                          Type.Literal('prfmd5'),
                          Type.Literal('prfsha1'),
                          Type.Literal('prfsha256'),
                        ]),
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
              ipsecPoliciesPreset: Type.Optional(
                Type.String({
                  description:
                    "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                }),
              ),
              name: Type.String({ description: 'The name of the VPN peer' }),
              networkTags: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                }),
              ),
              privateSubnets: Type.Array(Type.String(), {
                description: 'The list of the private subnets of the VPN peer',
              }),
              publicIp: Type.String({ description: 'The public IP of the VPN peer' }),
              remoteId: Type.Optional(
                Type.String({
                  description:
                    '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                }),
              ),
              secret: Type.String({ description: 'The shared secret with the VPN peer' }),
            }),
            { description: 'The list of VPN peers' },
          ),
        },
        {
          examples: [
            {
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
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinksLossAndLatency',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        uplink: Type.Optional(
          Type.Union([Type.Literal('cellular'), Type.Literal('wan1'), Type.Literal('wan2')]),
        ),
        ip: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/vpnFirewallRules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/vpnFirewallRules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.Optional(
                  Type.String({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Type.String({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                }),
                destPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Type.Union(
                  [
                    Type.Literal('any'),
                    Type.Literal('icmp'),
                    Type.Literal('icmp6'),
                    Type.Literal('tcp'),
                    Type.Literal('udp'),
                  ],
                  {
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  },
                ),
                srcCidr: Type.String({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                }),
                srcPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
              {
                description:
                  'An ordered array of the firewall rules (not including the default rule)',
              },
            ),
          ),
          syslogDefaultRule: Type.Optional(
            Type.Boolean({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        },
        {
          examples: [
            {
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
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
