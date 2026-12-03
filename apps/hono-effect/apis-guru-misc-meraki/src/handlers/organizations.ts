import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const organizationsHandler = new Hono()
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['completed', 'failed', 'pending'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.Array(
            Schema.Struct({
              body: Schema.Struct({})
                .pipe(Schema.withDecodingDefault(Effect.succeed({})))
                .annotate({ description: 'The body of the action' }),
              operation: Schema.String.annotate({ description: 'The operation to be used' }),
              resource: Schema.String.annotate({
                description: 'Unique identifier for the resource to be acted on',
              }),
            }),
          ).annotate({
            description:
              "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          }),
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            }),
          ),
          synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            }),
          ),
          synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ confirmed: true, synchronous: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticationMethod: Schema.optionalKey(
            Schema.Literals(['Cisco SecureX Sign-On', 'Email']).annotate({
              description:
                "The method of authentication the user will use to sign in to the Meraki dashboard. Can be one of 'Email' or 'Cisco SecureX Sign-On'. The default is Email authentication",
            }),
          ),
          email: Schema.String.annotate({
            description:
              'The email of the dashboard administrator. This attribute can not be updated.',
          }),
          name: Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            }),
          ),
          orgAccess: Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
            description:
              "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          }),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the dashboard administrator has privileges on',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              email: 'miles@meraki.com',
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, adminId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            }),
          ),
          orgAccess: Schema.optionalKey(
            Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the dashboard administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the dashboard administrator has privileges on',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, adminId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          adminId: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.String),
          responseCode: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sourceIp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({ description: 'The key of the license' }),
                mode: Schema.optionalKey(
                  Schema.Literals(['addDevices', 'renew']).annotate({
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  }),
                ),
              }),
            ).annotate({ description: 'The licenses that should be claimed' }),
          ),
          orders: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The numbers of the orders that should be claimed',
            }),
          ),
          serials: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The serials of the devices that should be claimed',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the new organization' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'My organization' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switchProfiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          adminId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/deviceStatuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.annotate({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          }),
          name: Schema.String.annotate({ description: 'The name of the VoIP provider' }),
        }).annotate({
          jsonSchemaExamples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the VoIP provider' }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ address: '123.123.123.1', name: 'Sample VoIP Provider' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeLicenseInfo: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenseState',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          deviceSerial: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            Schema.Literals([
              'active',
              'expired',
              'expiring',
              'recentlyQueued',
              'unused',
              'unusedActive',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseId: Schema.String.annotate({
            description: 'The ID of the SM license to assign seats from',
          }),
          networkId: Schema.String.annotate({
            description: 'The ID of the SM network to assign the seats to',
          }),
          seatCount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
          }),
        }).annotate({
          jsonSchemaExamples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destOrganizationId: Schema.String.annotate({
            description: 'The ID of the organization to move the SM seats to',
          }),
          licenseId: Schema.String.annotate({
            description: 'The ID of the SM license to move the seats from',
          }),
          seatCount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
          }),
        }).annotate({
          jsonSchemaExamples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseIdToRenew: Schema.String.annotate({
            description:
              'The ID of the SM license to renew. This license must already be assigned to an SM network',
          }),
          unusedLicenseId: Schema.String.annotate({
            description:
              "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
          }),
        }).annotate({ jsonSchemaExamples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, licenseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ configTemplateId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyFromNetworkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            }),
          ),
          disableMyMerakiCom: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Disables the local device status pages (<a target='_blank' href='http://my.meraki.com/'>my.meraki.com, </a><a target='_blank' href='http://ap.meraki.com/'>ap.meraki.com, </a><a target='_blank' href='http://switch.meraki.com/'>switch.meraki.com, </a><a target='_blank' href='http://wired.meraki.com/'>wired.meraki.com</a>). Optional (defaults to false)",
            }),
          ),
          disableRemoteStatusPage: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Disables access to the device status page (<a target='_blank'>http://[device's LAN IP])</a>. Optional. Can only be set if disableMyMerakiCom is set to false",
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the new network' }),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A space-separated list of tags to be applied to the network',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
          type: Schema.String.annotate({
            description:
              'The type of the new network. Valid types are wireless, appliance, switch, systemsManager, camera, cellularGateway, environmental, or a space-separated list of those for a combined network.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enrollmentString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            }),
          ),
          name: Schema.String.annotate({ description: 'The name of the combined network' }),
          networkIds: Schema.Array(Schema.String).annotate({
            description:
              'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
          }),
        }).annotate({
          jsonSchemaExamples: [{ name: 'Long Island Office', networkIds: ['N_1234', 'N_5678'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description: 'The list of networks that the SAML administrator has privileges on',
            }),
          ),
          orgAccess: Schema.String.annotate({
            description: 'The privilege of the SAML administrator on the organization',
          }),
          role: Schema.String.annotate({ description: 'The role of the SAML administrator' }),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the SAML administrator has privleges on',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              role: 'myrole',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the network',
                }),
                id: Schema.String.annotate({ description: 'The network ID' }),
              }),
            ).annotate({
              description: 'The list of networks that the SAML administrator has privileges on',
            }),
          ),
          orgAccess: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The privilege of the SAML administrator on the organization',
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The role of the SAML administrator' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                access: Schema.String.annotate({
                  description: 'The privilege of the SAML administrator on the tag',
                }),
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
              }),
            ).annotate({
              description: 'The list of tags that the SAML administrator has privleges on',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              networks: [{ access: 'full', id: 'N_24329156' }],
              orgAccess: 'none',
              tags: [{ access: 'read-only', tag: 'west' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/security/intrusionSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/security/intrusionSettings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          whitelistedRules: Schema.Array(
            Schema.Struct({
              message: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                }),
              ),
              ruleId: Schema.String.annotate({
                description:
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              }),
            }),
          ).annotate({ description: 'Sets a list of specific SNORT signatures to allow' }),
        }).annotate({
          jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/securityEvents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/thirdPartyVPNPeers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          peers: Schema.Array(
            Schema.Struct({
              ikeVersion: Schema.Literals(['1', '2'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
                .annotate({
                  description:
                    "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                }),
              ipsecPolicies: Schema.optionalKey(
                Schema.Struct({
                  childAuthAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    }),
                  ),
                  childCipherAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                    }),
                  ),
                  childLifetime: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The lifetime of the Phase 2 SA in seconds.',
                    }),
                  ),
                  childPfsGroup: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                    }),
                  ),
                  ikeAuthAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    }),
                  ),
                  ikeCipherAlgo: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                    }),
                  ),
                  ikeDiffieHellmanGroup: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                    }),
                  ),
                  ikeLifetime: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The lifetime of the Phase 1 SA in seconds.',
                    }),
                  ),
                  ikePrfAlgo: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals(['default', 'prfmd5', 'prfsha1', 'prfsha256']),
                    ).annotate({
                      description:
                        "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                    }),
                  ),
                }).annotate({
                  description:
                    'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                }),
              ),
              ipsecPoliciesPreset: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "One of the following available presets: 'default', 'aws', 'azure'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                }),
              ),
              name: Schema.String.annotate({ description: 'The name of the VPN peer' }),
              networkTags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                }),
              ),
              privateSubnets: Schema.Array(Schema.String).annotate({
                description: 'The list of the private subnets of the VPN peer',
              }),
              publicIp: Schema.String.annotate({ description: 'The public IP of the VPN peer' }),
              remoteId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                }),
              ),
              secret: Schema.String.annotate({
                description: 'The shared secret with the VPN peer',
              }),
            }),
          ).annotate({ description: 'The list of VPN peers' }),
        }).annotate({
          jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinksLossAndLatency',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2'])),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/vpnFirewallRules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/vpnFirewallRules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
                srcCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                syslogEnabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of the firewall rules (not including the default rule)',
            }),
          ),
          syslogDefaultRule: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
