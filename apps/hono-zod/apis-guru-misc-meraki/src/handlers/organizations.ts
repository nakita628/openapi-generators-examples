import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({ status: z.enum(['completed', 'failed', 'pending']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          actions: z
            .array(
              z.object({
                body: z
                  .object({})
                  .default({})
                  .meta({ description: 'The body of the action' })
                  .exactOptional(),
                operation: z.string().meta({ description: 'The operation to be used' }),
                resource: z
                  .string()
                  .meta({ description: 'Unique identifier for the resource to be acted on' }),
              }),
            )
            .meta({
              description:
                "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
            }),
          confirmed: z
            .boolean()
            .meta({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            })
            .exactOptional(),
          synchronous: z
            .boolean()
            .meta({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', z.object({ organizationId: z.string(), actionBatchId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          confirmed: z
            .boolean()
            .meta({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            })
            .exactOptional(),
          synchronous: z
            .boolean()
            .meta({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ confirmed: true, synchronous: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', z.object({ organizationId: z.string(), actionBatchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          authenticationMethod: z
            .enum(['Cisco SecureX Sign-On', 'Email'])
            .meta({
              description:
                "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description:
                'The email of the dashboard administrator. This attribute can not be updated.',
            }),
          name: z.string().meta({ description: 'The name of the dashboard administrator' }),
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({
                    description: 'The privilege of the dashboard administrator on the network',
                  }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .enum(['enterprise', 'full', 'none', 'read-only'])
            .meta({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            }),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({
              description: 'The list of tags that the dashboard administrator has privileges on',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              email: 'miles@meraki.com',
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', z.object({ organizationId: z.string(), adminId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the dashboard administrator' })
            .exactOptional(),
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({
                    description: 'The privilege of the dashboard administrator on the network',
                  }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .enum(['enterprise', 'full', 'none', 'read-only'])
            .meta({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            })
            .exactOptional(),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the dashboard administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({
              description: 'The list of tags that the dashboard administrator has privileges on',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', z.object({ organizationId: z.string(), adminId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
        path: z.string().exactOptional(),
        method: z.string().exactOptional(),
        responseCode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sourceIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          licenses: z
            .array(
              z.object({
                key: z.string().meta({ description: 'The key of the license' }),
                mode: z
                  .enum(['addDevices', 'renew'])
                  .meta({
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The licenses that should be claimed' })
            .exactOptional(),
          orders: z
            .array(z.string())
            .meta({ description: 'The numbers of the orders that should be claimed' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices that should be claimed' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'The name of the new organization' }) })
        .meta({ examples: [{ name: 'My organization' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switchProfiles',
    sValidator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/deviceStatuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          address: z
            .string()
            .meta({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          name: z.string().meta({ description: 'The name of the VoIP provider' }),
        })
        .meta({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          address: z
            .string()
            .meta({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the VoIP provider' }).exactOptional(),
        })
        .meta({ examples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('query', z.object({ includeLicenseInfo: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenseState',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        state: z
          .enum(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          licenseId: z
            .string()
            .meta({ description: 'The ID of the SM license to assign seats from' }),
          networkId: z
            .string()
            .meta({ description: 'The ID of the SM network to assign the seats to' }),
          seatCount: z
            .int()
            .meta({
              description:
                'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
            }),
        })
        .meta({ examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          destOrganizationId: z
            .string()
            .meta({ description: 'The ID of the organization to move the SM seats to' }),
          licenseId: z
            .string()
            .meta({ description: 'The ID of the SM license to move the seats from' }),
          seatCount: z
            .int()
            .meta({
              description:
                'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
            }),
        })
        .meta({ examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          licenseIdToRenew: z
            .string()
            .meta({
              description:
                'The ID of the SM license to renew. This license must already be assigned to an SM network',
            }),
          unusedLicenseId: z
            .string()
            .meta({
              description:
                "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
            }),
        })
        .meta({ examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', z.object({ organizationId: z.string(), licenseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('query', z.object({ configTemplateId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          copyFromNetworkId: z
            .string()
            .meta({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            })
            .exactOptional(),
          disableMyMerakiCom: z
            .boolean()
            .meta({
              description:
                "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            })
            .exactOptional(),
          disableRemoteStatusPage: z
            .boolean()
            .meta({
              description:
                "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the new network' }),
          tags: z
            .string()
            .meta({ description: 'A space-separated list of tags to be applied to the network' })
            .exactOptional(),
          timeZone: z
            .string()
            .meta({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
            }),
        })
        .meta({
          examples: [
            {
              disableMyMerakiCom: false,
              name: 'Main Office',
              tags: ' tag1 tag2 ',
              timeZone: 'America/Los_Angeles',
              type: 'appliance switch camera',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enrollmentString: z
            .string()
            .meta({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the combined network' }),
          networkIds: z
            .array(z.string())
            .meta({
              description:
                'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
            }),
        })
        .meta({ examples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the network' }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description: 'The list of networks that the SAML administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .string()
            .meta({ description: 'The privilege of the SAML administrator on the organization' }),
          role: z.string().meta({ description: 'The role of the SAML administrator' }),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              role: 'myrole',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', z.object({ organizationId: z.string(), samlRoleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', z.object({ organizationId: z.string(), samlRoleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          networks: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the network' }),
                id: z.string().meta({ description: 'The network ID' }),
              }),
            )
            .meta({
              description: 'The list of networks that the SAML administrator has privileges on',
            })
            .exactOptional(),
          orgAccess: z
            .string()
            .meta({ description: 'The privilege of the SAML administrator on the organization' })
            .exactOptional(),
          role: z
            .string()
            .meta({ description: 'The role of the SAML administrator' })
            .exactOptional(),
          tags: z
            .array(
              z.object({
                access: z
                  .string()
                  .meta({ description: 'The privilege of the SAML administrator on the tag' }),
                tag: z.string().meta({ description: 'The name of the tag' }),
              }),
            )
            .meta({ description: 'The list of tags that the SAML administrator has privleges on' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/security/intrusionSettings',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/security/intrusionSettings',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          whitelistedRules: z
            .array(
              z.object({
                message: z
                  .string()
                  .meta({
                    description:
                      'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                  })
                  .exactOptional(),
                ruleId: z
                  .string()
                  .meta({
                    description:
                      'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
                  }),
              }),
            )
            .meta({ description: 'Sets a list of specific SNORT signatures to allow' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/securityEvents',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          peers: z
            .array(
              z.object({
                ikeVersion: z
                  .enum(['1', '2'])
                  .default('1')
                  .meta({
                    description:
                      "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                  })
                  .exactOptional(),
                ipsecPolicies: z
                  .object({
                    childAuthAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      })
                      .exactOptional(),
                    childCipherAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                      })
                      .exactOptional(),
                    childLifetime: z
                      .int()
                      .meta({ description: 'The lifetime of the Phase 2 SA in seconds.' })
                      .exactOptional(),
                    childPfsGroup: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                      })
                      .exactOptional(),
                    ikeAuthAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      })
                      .exactOptional(),
                    ikeCipherAlgo: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                      })
                      .exactOptional(),
                    ikeDiffieHellmanGroup: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                      })
                      .exactOptional(),
                    ikeLifetime: z
                      .int()
                      .meta({ description: 'The lifetime of the Phase 1 SA in seconds.' })
                      .exactOptional(),
                    ikePrfAlgo: z
                      .array(z.enum(['default', 'prfmd5', 'prfsha1', 'prfsha256']))
                      .meta({
                        description:
                          "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                  })
                  .exactOptional(),
                ipsecPoliciesPreset: z
                  .string()
                  .meta({
                    description:
                      "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of the VPN peer' }),
                networkTags: z
                  .array(z.string())
                  .meta({
                    description:
                      "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                  })
                  .exactOptional(),
                privateSubnets: z
                  .array(z.string())
                  .meta({ description: 'The list of the private subnets of the VPN peer' }),
                publicIp: z.string().meta({ description: 'The public IP of the VPN peer' }),
                remoteId: z
                  .string()
                  .meta({
                    description:
                      '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                  })
                  .exactOptional(),
                secret: z.string().meta({ description: 'The shared secret with the VPN peer' }),
              }),
            )
            .meta({ description: 'The list of VPN peers' }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinksLossAndLatency',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        uplink: z.enum(['cellular', 'wan1', 'wan2']).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/vpnFirewallRules',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/vpnFirewallRules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                policy: z
                  .enum(['allow', 'deny'])
                  .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
                protocol: z
                  .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                  .meta({
                    description:
                      "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                  }),
                srcCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                  }),
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                syslogEnabled: z
                  .boolean()
                  .meta({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            })
            .exactOptional(),
          syslogDefaultRule: z
            .boolean()
            .meta({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
