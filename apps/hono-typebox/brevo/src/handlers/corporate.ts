import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const corporateHandler = new Hono()
  .post(
    '/corporate/group',
    tbValidator(
      'json',
      Type.Object({
        groupName: Type.String({
          description: 'The name of the group of sub-accounts',
          examples: ['My group'],
        }),
        subAccountIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/unlink/:groupId/subAccounts',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        subAccountIds: Type.Array(Type.Integer(), {
          description: 'List of sub-account ids',
          examples: [[423432, 234323, 87678]],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/group/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/corporate/group/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        groupName: Type.Optional(
          Type.String({
            description: 'The name of the group of sub-accounts',
            examples: ['My group'],
          }),
        ),
        subAccountIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Pass the list of sub-account Ids to be included in the group',
            examples: [[234322, 325553, 893432]],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/group/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporate/invited/users',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.String()),
        offset: Type.Optional(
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
        limit: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/ip', (c) => { throw new Error('Not implemented') })
  .get('/corporate/masterAccount', (c) => { throw new Error('Not implemented') })
  .post(
    '/corporate/ssoToken',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({
          description: 'User email of admin account',
          examples: ['vipin+ent-user@brevo.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount',
    tbValidator(
      'query',
      Type.Object({
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount',
    tbValidator(
      'json',
      Type.Object(
        {
          companyName: Type.String({ description: 'Set the name of the sub-account company' }),
          email: Type.String({ description: 'Email address for the organization' }),
          groupIds: Type.Optional(
            Type.Array(Type.String(), { description: 'Set the group(s) for the sub-account' }),
          ),
          language: Type.Optional(
            Type.Union(
              [
                Type.Literal('en'),
                Type.Literal('fr'),
                Type.Literal('it'),
                Type.Literal('es'),
                Type.Literal('pt'),
                Type.Literal('de'),
              ],
              { description: 'Set the language of the sub-account' },
            ),
          ),
          timezone: Type.Optional(
            Type.String({ description: 'Set the timezone of the sub-account' }),
          ),
        },
        {
          examples: [
            {
              companyName: 'Test Sub-account',
              email: 'test-sub@example.com',
              groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
              language: 'fr',
              timezone: 'Europe/Paris',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ip/associate',
    tbValidator(
      'json',
      Type.Object({
        ids: Type.Array(Type.Integer(), {
          description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
          examples: [[234322, 325553, 893432]],
        }),
        ip: Type.String({ description: 'IP address', examples: ['103.11.32.88'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/ip/dissociate',
    tbValidator(
      'json',
      Type.Object({
        ids: Type.Array(Type.Integer(), {
          description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
          examples: [[234322, 325553, 893432]],
        }),
        ip: Type.String({ description: 'IP address', examples: ['103.11.32.88'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/key',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Integer({
          description: 'Id of the sub-account organization',
          examples: [3232323],
        }),
        name: Type.String({ description: 'Name of the API key', examples: ['My Api Key'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ssoToken',
    tbValidator(
      'json',
      Type.Object({
        email: Type.Optional(
          Type.String({
            description: 'User email of sub-account organization',
            examples: ['vipin+subaccount@brevo.com'],
          }),
        ),
        id: Type.Integer({
          description: 'Id of the sub-account organization',
          examples: [3232323],
        }),
        target: Type.Optional(
          Type.Union(
            [
              Type.Literal('automation'),
              Type.Literal('email_campaign'),
              Type.Literal('contacts'),
              Type.Literal('landing_pages'),
              Type.Literal('email_transactional'),
              Type.Literal('senders'),
              Type.Literal('sms_campaign'),
              Type.Literal('sms_transactional'),
            ],
            {
              description:
                '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
              examples: ['contacts'],
            },
          ),
        ),
        url: Type.Optional(
          Type.String({
            description:
              'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
            examples: ['https://app.brevo.com/senders/domain/list'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/subAccount/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/applications/toggle',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          analytics: Type.Optional(
            Type.Boolean({
              description:
                "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
            }),
          ),
          automation: Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable Automation on the\nsub-account',
            }),
          ),
          conversations: Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable Conversations on the\nsub-account',
            }),
          ),
          crm: Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable Sales CRM on the sub-account',
            }),
          ),
          'email-campaigns': Type.Optional(
            Type.Boolean({
              description:
                'Set this field to enable or disable Email Campaigns on the\nsub-account',
            }),
          ),
          'facebook-ads': Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
            }),
          ),
          inbox: Type.Optional(
            Type.Boolean({
              description:
                'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
            }),
          ),
          'landing-pages': Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable Landing pages on the\nsub-account',
            }),
          ),
          meetings: Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable Meetings on the sub-account',
            }),
          ),
          'sms-campaigns': Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
            }),
          ),
          'transactional-emails': Type.Optional(
            Type.Boolean({
              description:
                'Set this field to enable or disable Transactional Email on the\nsub-account',
            }),
          ),
          'transactional-sms': Type.Optional(
            Type.Boolean({
              description:
                'Set this field to enable or disable Transactional SMS on the\nsub-account',
            }),
          ),
          'web-push': Type.Optional(
            Type.Boolean({
              description: 'Set this field to enable or disable Web Push on the sub-account',
            }),
          ),
          whatsapp: Type.Optional(
            Type.Boolean({
              description:
                'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/plan',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          credits: Type.Optional(
            Type.Object(
              {
                email: Type.Optional(
                  Type.Integer({
                    description:
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                  }),
                ),
                externalFeeds: Type.Optional(
                  Type.Number({
                    description:
                      'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                  }),
                ),
                sms: Type.Optional(
                  Type.Number({
                    description:
                      'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                  }),
                ),
                whatsapp: Type.Optional(
                  Type.Number({
                    description:
                      'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                  }),
                ),
                wpSubscribers: Type.Optional(
                  Type.Integer({
                    description:
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                  }),
                ),
              },
              { description: 'Credit details to update' },
            ),
          ),
          features: Type.Optional(
            Type.Object(
              {
                inbox: Type.Optional(
                  Type.Integer({ description: 'Number of inboxes / Not required on ENTv2' }),
                ),
                landingPage: Type.Optional(
                  Type.Integer({ description: 'Number of landing pages' }),
                ),
                salesUsers: Type.Optional(
                  Type.Integer({
                    description: 'Number of sales and service users | only available in ENT-V2',
                  }),
                ),
                users: Type.Optional(Type.Integer({ description: 'Number of multi-users' })),
              },
              { description: 'Features details to update' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccounts/plan',
    tbValidator(
      'json',
      Type.Object(
        {
          credits: Type.Optional(
            Type.Object(
              {
                email: Type.Optional(
                  Type.Integer({
                    description:
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                  }),
                ),
                externalFeeds: Type.Optional(
                  Type.Number({
                    description:
                      'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                  }),
                ),
                sms: Type.Optional(
                  Type.Number({
                    description:
                      'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                  }),
                ),
                whatsapp: Type.Optional(
                  Type.Number({
                    description:
                      'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                  }),
                ),
                wpSubscribers: Type.Optional(
                  Type.Integer({
                    description:
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                  }),
                ),
              },
              { description: 'Credit details to update' },
            ),
          ),
          features: Type.Optional(
            Type.Object(
              {
                landingPage: Type.Optional(
                  Type.Integer({ description: 'Number of landing pages' }),
                ),
                salesUsers: Type.Optional(
                  Type.Integer({
                    description: 'Number of sales and service users | only available in ENT-V2',
                  }),
                ),
                users: Type.Optional(Type.Integer({ description: 'Number of multi-users' })),
              },
              { description: 'Features details to update' },
            ),
          ),
          subAccountIds: Type.Optional(
            Type.Array(Type.Integer(), { description: 'List of sub-account ids' }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/user/invitation/send',
    tbValidator(
      'json',
      Type.Object({
        all_features_access: Type.Union([Type.Literal(true), Type.Literal(false)], {
          description: 'All access to the features',
          examples: [true],
        }),
        email: Type.String({
          format: 'email',
          description: 'Email address for the organization',
          examples: ['inviteuser@example.com'],
        }),
        groupIds: Type.Optional(
          Type.Array(Type.String({ description: 'Group Id' }), {
            description: 'Ids of Group',
            examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
          }),
        ),
        privileges: Type.Array(
          Type.Object(
            {
              feature: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('my_plan'),
                    Type.Literal('api'),
                    Type.Literal('user_management'),
                    Type.Literal('app_management'),
                    Type.Literal('sub_organization_groups'),
                    Type.Literal('create_sub_organizations'),
                    Type.Literal('manage_sub_organizations'),
                    Type.Literal('analytics'),
                    Type.Literal('security'),
                  ],
                  { description: 'Feature name', examples: ['user_management'] },
                ),
              ),
              permissions: Type.Optional(
                Type.Array(
                  Type.Union(
                    [
                      Type.Literal('all'),
                      Type.Literal('none'),
                      Type.Literal('create'),
                      Type.Literal('edit_delete'),
                      Type.Literal('download_data'),
                      Type.Literal('create_alerts'),
                    ],
                    {
                      examples: [
                        "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                      ],
                    },
                  ),
                  { description: 'Permissions for a given feature' },
                ),
              ),
            },
            {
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
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/invitation/:action/:email',
    tbValidator(
      'param',
      Type.Object({
        action: Type.Union([Type.Literal('resend'), Type.Literal('cancel')]),
        email: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/user/revoke/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/user/:email/permissions',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/:email/permissions',
    tbValidator('param', Type.Object({ email: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        all_features_access: Type.Union([Type.Literal(true), Type.Literal(false)], {
          description: 'All access to the features',
          examples: [true],
        }),
        privileges: Type.Array(
          Type.Object(
            {
              feature: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('user_management'),
                    Type.Literal('api'),
                    Type.Literal('my_plan'),
                    Type.Literal('apps_management'),
                    Type.Literal('analytics'),
                    Type.Literal('sub_organization_groups'),
                    Type.Literal('create_sub_organizations'),
                    Type.Literal('manage_sub_organizations'),
                    Type.Literal('security'),
                  ],
                  { description: 'feature name', examples: ['user_management'] },
                ),
              ),
              permissions: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Literal('all'),
                    Type.Literal('none'),
                    Type.Literal('create'),
                    Type.Literal('edit_delete'),
                    Type.Literal('create_alerts'),
                    Type.Literal('download_data'),
                    Type.Literal('my_looks'),
                    Type.Literal('explore_create'),
                  ]),
                  { description: 'Permission for the feature', examples: [['all']] },
                ),
              ),
            },
            { description: 'Permission on features' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
