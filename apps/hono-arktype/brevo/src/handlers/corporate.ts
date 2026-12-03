import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const corporateHandler = new Hono()
  .post(
    '/corporate/group',
    sValidator(
      'json',
      type({
        groupName: type('string').describe('The name of the group of sub-accounts'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be included in the group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/unlink/:groupId/subAccounts',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'json',
      type({
        subAccountIds: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of sub-account ids'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/group/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/corporate/group/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'groupName?': type('string').describe('The name of the group of sub-accounts'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be included in the group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/corporate/group/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/corporate/groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporate/invited/users',
    sValidator(
      'query',
      type({
        'type?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/ip', (c) => { throw new Error('Not implemented') })
  .get('/corporate/masterAccount', (c) => { throw new Error('Not implemented') })
  .post(
    '/corporate/ssoToken',
    sValidator('json', type({ email: type('string').describe('User email of admin account') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount',
    sValidator(
      'query',
      type({
        offset: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        limit: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount',
    sValidator(
      'json',
      type({
        companyName: type('string').describe('Set the name of the sub-account company'),
        email: type('string').describe('Email address for the organization'),
        'groupIds?': type('string[]').describe('Set the group(s) for the sub-account'),
        'language?': type("'en' | 'fr' | 'it' | 'es' | 'pt' | 'de'").describe(
          'Set the language of the sub-account',
        ),
        'timezone?': type('string').describe('Set the timezone of the sub-account'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ip/associate',
    sValidator(
      'json',
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be associated with the IP\naddress'),
        ip: type('string').describe('IP address'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/ip/dissociate',
    sValidator(
      'json',
      type({
        ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
        ip: type('string').describe('IP address'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/key',
    sValidator(
      'json',
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the sub-account organization'),
        name: type('string').describe('Name of the API key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ssoToken',
    sValidator(
      'json',
      type({
        'email?': type('string').describe('User email of sub-account organization'),
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the sub-account organization'),
        'target?': type(
          "'automation' | 'email_campaign' | 'contacts' | 'landing_pages' | 'email_transactional' | 'senders' | 'sms_campaign' | 'sms_transactional'",
        ).describe(
          '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
        ),
        'url?': type('string').describe(
          'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/subAccount/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/applications/toggle',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'analytics?': type('boolean').describe(
          "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
        ),
        'automation?': type('boolean').describe(
          'Set this field to enable or disable Automation on the\nsub-account',
        ),
        'conversations?': type('boolean').describe(
          'Set this field to enable or disable Conversations on the\nsub-account',
        ),
        'crm?': type('boolean').describe(
          'Set this field to enable or disable Sales CRM on the sub-account',
        ),
        'email-campaigns?': type('boolean').describe(
          'Set this field to enable or disable Email Campaigns on the\nsub-account',
        ),
        'facebook-ads?': type('boolean').describe(
          'Set this field to enable or disable Facebook ads on the\nsub-account',
        ),
        'inbox?': type('boolean').describe(
          'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
        ),
        'landing-pages?': type('boolean').describe(
          'Set this field to enable or disable Landing pages on the\nsub-account',
        ),
        'meetings?': type('boolean').describe(
          'Set this field to enable or disable Meetings on the sub-account',
        ),
        'sms-campaigns?': type('boolean').describe(
          'Set this field to enable or disable SMS Marketing on the\nsub-account',
        ),
        'transactional-emails?': type('boolean').describe(
          'Set this field to enable or disable Transactional Email on the\nsub-account',
        ),
        'transactional-sms?': type('boolean').describe(
          'Set this field to enable or disable Transactional SMS on the\nsub-account',
        ),
        'web-push?': type('boolean').describe(
          'Set this field to enable or disable Web Push on the sub-account',
        ),
        'whatsapp?': type('boolean').describe(
          'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
        ),
      }).describe('List of enable/disable applications on the sub-account'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/plan',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'credits?': type({
          'email?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            ),
          'externalFeeds?': type('number').describe(
            'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
          ),
          'sms?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
          'whatsapp?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            ),
          'wpSubscribers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            ),
        }).describe('Credit details to update'),
        'features?': type({
          'inbox?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of inboxes / Not required on ENTv2'),
          'landingPage?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of landing pages'),
          'salesUsers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of sales and service users | only available in ENT-V2'),
          'users?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of multi-users'),
        }).describe('Features details to update'),
      }).describe('Details of the plan to be changed'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccounts/plan',
    sValidator(
      'json',
      type({
        'credits?': type({
          'email?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
            ),
          'externalFeeds?': type('number').describe(
            'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
          ),
          'sms?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only'),
          'whatsapp?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
            ),
          'wpSubscribers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
            ),
        }).describe('Credit details to update'),
        'features?': type({
          'landingPage?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of landing pages'),
          'salesUsers?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of sales and service users | only available in ENT-V2'),
          'users?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of multi-users'),
        }).describe('Features details to update'),
        'subAccountIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('List of sub-account ids'),
      }).describe('Details of the plan to be changed'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/user/invitation/send',
    sValidator(
      'json',
      type({
        all_features_access: type('true | false').describe('All access to the features'),
        email: type('string.email').describe('Email address for the organization'),
        'groupIds?': type(type('string').describe('Group Id')).array().describe('Ids of Group'),
        privileges: type(
          type({
            'feature?': type(
              "'my_plan' | 'api' | 'user_management' | 'app_management' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'analytics' | 'security'",
            ).describe('Feature name'),
            'permissions?': type(
              "'all' | 'none' | 'create' | 'edit_delete' | 'download_data' | 'create_alerts'",
            )
              .array()
              .describe('Permissions for a given feature'),
          }).describe('Privileges given to the user'),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/invitation/:action/:email',
    sValidator('param', type({ action: "'resend' | 'cancel'", email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/user/revoke/:email',
    sValidator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/user/:email/permissions',
    sValidator('param', type({ email: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/:email/permissions',
    sValidator('param', type({ email: 'string' })),
    sValidator(
      'json',
      type({
        all_features_access: type('true | false').describe('All access to the features'),
        privileges: type(
          type({
            'feature?': type(
              "'user_management' | 'api' | 'my_plan' | 'apps_management' | 'analytics' | 'sub_organization_groups' | 'create_sub_organizations' | 'manage_sub_organizations' | 'security'",
            ).describe('feature name'),
            'permissions?': type(
              "'all' | 'none' | 'create' | 'edit_delete' | 'create_alerts' | 'download_data' | 'my_looks' | 'explore_create'",
            )
              .array()
              .describe('Permission for the feature'),
          }).describe('Permission on features'),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
