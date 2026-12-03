import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const corporateHandler = new Hono()
  .post(
    '/corporate/group',
    sValidator(
      'json',
      z.object({
        groupName: z
          .string()
          .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] }),
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/unlink/:groupId/subAccounts',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'json',
      z.object({
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'List of sub-account ids', examples: [[423432, 234323, 87678]] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/group/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/corporate/group/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        groupName: z
          .string()
          .meta({ description: 'The name of the group of sub-accounts', examples: ['My group'] })
          .exactOptional(),
        subAccountIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/corporate/group/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/corporate/groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporate/invited/users',
    sValidator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/ip', (c) => { throw new Error('Not implemented') })
  .get('/corporate/masterAccount', (c) => { throw new Error('Not implemented') })
  .post(
    '/corporate/ssoToken',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'User email of admin account',
            examples: ['vipin+ent-user@brevo.com'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount',
    sValidator(
      'query',
      z.object({
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount',
    sValidator(
      'json',
      z
        .object({
          companyName: z.string().meta({ description: 'Set the name of the sub-account company' }),
          email: z.string().meta({ description: 'Email address for the organization' }),
          groupIds: z
            .array(z.string())
            .meta({ description: 'Set the group(s) for the sub-account' })
            .exactOptional(),
          language: z
            .enum(['en', 'fr', 'it', 'es', 'pt', 'de'])
            .meta({ description: 'Set the language of the sub-account' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({ description: 'Set the timezone of the sub-account' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              companyName: 'Test Sub-account',
              email: 'test-sub@example.com',
              groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
              language: 'fr',
              timezone: 'Europe/Paris',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ip/associate',
    sValidator(
      'json',
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
        ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/ip/dissociate',
    sValidator(
      'json',
      z.object({
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
            examples: [[234322, 325553, 893432]],
          }),
        ip: z.string().meta({ description: 'IP address', examples: ['103.11.32.88'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/key',
    sValidator(
      'json',
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
        name: z.string().meta({ description: 'Name of the API key', examples: ['My Api Key'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ssoToken',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'User email of sub-account organization',
            examples: ['vipin+subaccount@brevo.com'],
          })
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the sub-account organization', examples: [3232323] }),
        target: z
          .enum([
            'automation',
            'email_campaign',
            'contacts',
            'landing_pages',
            'email_transactional',
            'senders',
            'sms_campaign',
            'sms_transactional',
          ])
          .meta({
            description:
              '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
            examples: ['contacts'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
            examples: ['https://app.brevo.com/senders/domain/list'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/subAccount/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/applications/toggle',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z
        .object({
          analytics: z
            .boolean()
            .meta({
              description:
                "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
            })
            .exactOptional(),
          automation: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Automation on the\nsub-account',
            })
            .exactOptional(),
          conversations: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Conversations on the\nsub-account',
            })
            .exactOptional(),
          crm: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Sales CRM on the sub-account',
            })
            .exactOptional(),
          'email-campaigns': z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Email Campaigns on the\nsub-account',
            })
            .exactOptional(),
          'facebook-ads': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
            })
            .exactOptional(),
          inbox: z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
            })
            .exactOptional(),
          'landing-pages': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Landing pages on the\nsub-account',
            })
            .exactOptional(),
          meetings: z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Meetings on the sub-account',
            })
            .exactOptional(),
          'sms-campaigns': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
            })
            .exactOptional(),
          'transactional-emails': z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Transactional Email on the\nsub-account',
            })
            .exactOptional(),
          'transactional-sms': z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Transactional SMS on the\nsub-account',
            })
            .exactOptional(),
          'web-push': z
            .boolean()
            .meta({
              description: 'Set this field to enable or disable Web Push on the sub-account',
            })
            .exactOptional(),
          whatsapp: z
            .boolean()
            .meta({
              description:
                'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
            })
            .exactOptional(),
        })
        .meta({
          description: 'List of enable/disable applications on the sub-account',
          examples: [
            {
              'landing-pages': true,
              meetings: true,
              'sms-campaigns': false,
              'web-push': false,
              whatsapp: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/plan',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'json',
      z
        .object({
          credits: z
            .object({
              email: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                })
                .exactOptional(),
              externalFeeds: z
                .number()
                .meta({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                })
                .exactOptional(),
              sms: z
                .float32()
                .meta({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                })
                .exactOptional(),
              whatsapp: z
                .float32()
                .meta({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                })
                .exactOptional(),
              wpSubscribers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                })
                .exactOptional(),
            })
            .meta({ description: 'Credit details to update' })
            .exactOptional(),
          features: z
            .object({
              inbox: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of inboxes / Not required on ENTv2' })
                .exactOptional(),
              landingPage: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of landing pages' })
                .exactOptional(),
              salesUsers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Number of sales and service users | only available in ENT-V2',
                })
                .exactOptional(),
              users: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of multi-users' })
                .exactOptional(),
            })
            .meta({ description: 'Features details to update' })
            .exactOptional(),
        })
        .meta({
          description: 'Details of the plan to be changed',
          examples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { inbox: 10, landingPage: 20, salesUsers: 6, users: 15 },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccounts/plan',
    sValidator(
      'json',
      z
        .object({
          credits: z
            .object({
              email: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                })
                .exactOptional(),
              externalFeeds: z
                .number()
                .meta({
                  description:
                    'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                })
                .exactOptional(),
              sms: z
                .float32()
                .meta({
                  description:
                    'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                })
                .exactOptional(),
              whatsapp: z
                .float32()
                .meta({
                  description:
                    'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                })
                .exactOptional(),
              wpSubscribers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                })
                .exactOptional(),
            })
            .meta({ description: 'Credit details to update' })
            .exactOptional(),
          features: z
            .object({
              landingPage: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of landing pages' })
                .exactOptional(),
              salesUsers: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Number of sales and service users | only available in ENT-V2',
                })
                .exactOptional(),
              users: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of multi-users' })
                .exactOptional(),
            })
            .meta({ description: 'Features details to update' })
            .exactOptional(),
          subAccountIds: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            )
            .meta({ description: 'List of sub-account ids' })
            .exactOptional(),
        })
        .meta({
          description: 'Details of the plan to be changed',
          examples: [
            {
              credits: {
                email: 5000,
                externalFeeds: 1,
                sms: 2000,
                whatsapp: 100,
                wpSubscribers: -1,
              },
              features: { landingPage: 20, salesUsers: 6, users: 15 },
              subAccountIds: [4534345, 987893, 876785],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/user/invitation/send',
    sValidator(
      'json',
      z.object({
        all_features_access: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'All access to the features', examples: [true] }),
        email: z
          .email()
          .meta({
            description: 'Email address for the organization',
            examples: ['inviteuser@example.com'],
          }),
        groupIds: z
          .array(z.string().meta({ description: 'Group Id' }))
          .meta({
            description: 'Ids of Group',
            examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
          })
          .exactOptional(),
        privileges: z.array(
          z
            .object({
              feature: z
                .enum([
                  'my_plan',
                  'api',
                  'user_management',
                  'app_management',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'analytics',
                  'security',
                ])
                .meta({ description: 'Feature name', examples: ['user_management'] })
                .exactOptional(),
              permissions: z
                .array(
                  z
                    .enum([
                      'all',
                      'none',
                      'create',
                      'edit_delete',
                      'download_data',
                      'create_alerts',
                    ])
                    .meta({
                      examples: [
                        "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                      ],
                    }),
                )
                .meta({ description: 'Permissions for a given feature' })
                .exactOptional(),
            })
            .meta({
              description: 'Privileges given to the user',
              examples: [
                [
                  { feature: 'my_plan', permissions: ['all'] },
                  { feature: 'api', permissions: ['none'] },
                  { feature: 'user_management', permissions: ['all'] },
                  { feature: 'app_management', permissions: ['all'] },
                  { feature: 'sub_organization_groups', permissions: ['create', 'edit_delete'] },
                  { feature: 'create_sub_organizations', permissions: ['all'] },
                  { feature: 'manage_sub_organizations', permissions: ['all'] },
                  {
                    feature: 'analytics',
                    permissions: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                  },
                  { feature: 'security', permissions: ['all'] },
                ],
              ],
            }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/invitation/:action/:email',
    sValidator('param', z.object({ action: z.enum(['resend', 'cancel']), email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/user/revoke/:email',
    sValidator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/user/:email/permissions',
    sValidator('param', z.object({ email: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/:email/permissions',
    sValidator('param', z.object({ email: z.string() })),
    sValidator(
      'json',
      z.object({
        all_features_access: z
          .union([z.literal(true), z.literal(false)])
          .meta({ description: 'All access to the features', examples: [true] }),
        privileges: z.array(
          z
            .object({
              feature: z
                .enum([
                  'user_management',
                  'api',
                  'my_plan',
                  'apps_management',
                  'analytics',
                  'sub_organization_groups',
                  'create_sub_organizations',
                  'manage_sub_organizations',
                  'security',
                ])
                .meta({ description: 'feature name', examples: ['user_management'] })
                .exactOptional(),
              permissions: z
                .array(
                  z.enum([
                    'all',
                    'none',
                    'create',
                    'edit_delete',
                    'create_alerts',
                    'download_data',
                    'my_looks',
                    'explore_create',
                  ]),
                )
                .meta({ description: 'Permission for the feature', examples: [['all']] })
                .exactOptional(),
            })
            .meta({ description: 'Permission on features' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
