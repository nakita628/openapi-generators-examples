import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const corporateHandler = new Hono()
  .post(
    '/corporate/group',
    sValidator(
      'json',
      v.object({
        groupName: v.pipe(
          v.string(),
          v.description('The name of the group of sub-accounts'),
          v.metadata({ examples: ['My group'] }),
        ),
        subAccountIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Pass the list of sub-account Ids to be included in the group'),
            v.metadata({ examples: [[234322, 325553, 893432]] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/group/unlink/:groupId/subAccounts',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'json',
      v.object({
        subAccountIds: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('List of sub-account ids'),
          v.metadata({ examples: [[423432, 234323, 87678]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/group/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/corporate/group/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          groupName: v.pipe(
            v.string(),
            v.description('The name of the group of sub-accounts'),
            v.metadata({ examples: ['My group'] }),
          ),
          subAccountIds: v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Pass the list of sub-account Ids to be included in the group'),
            v.metadata({ examples: [[234322, 325553, 893432]] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/corporate/group/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/corporate/groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/corporate/invited/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/corporate/ip', (c) => { throw new Error('Not implemented') })
  .get('/corporate/masterAccount', (c) => { throw new Error('Not implemented') })
  .post(
    '/corporate/ssoToken',
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.string(),
          v.description('User email of admin account'),
          v.metadata({ examples: ['vipin+ent-user@brevo.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount',
    sValidator(
      'json',
      v.pipe(
        v.object({
          companyName: v.pipe(v.string(), v.description('Set the name of the sub-account company')),
          email: v.pipe(v.string(), v.description('Email address for the organization')),
          groupIds: v.optional(
            v.pipe(v.array(v.string()), v.description('Set the group(s) for the sub-account')),
          ),
          language: v.optional(
            v.pipe(
              v.picklist(['en', 'fr', 'it', 'es', 'pt', 'de']),
              v.description('Set the language of the sub-account'),
            ),
          ),
          timezone: v.optional(
            v.pipe(v.string(), v.description('Set the timezone of the sub-account')),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ip/associate',
    sValidator(
      'json',
      v.object({
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Pass the list of sub-account Ids to be associated with the IP\naddress'),
          v.metadata({ examples: [[234322, 325553, 893432]] }),
        ),
        ip: v.pipe(
          v.string(),
          v.description('IP address'),
          v.metadata({ examples: ['103.11.32.88'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/ip/dissociate',
    sValidator(
      'json',
      v.object({
        ids: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Pass the list of sub-account Ids to be dissociated from the IP\naddress'),
          v.metadata({ examples: [[234322, 325553, 893432]] }),
        ),
        ip: v.pipe(
          v.string(),
          v.description('IP address'),
          v.metadata({ examples: ['103.11.32.88'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/key',
    sValidator(
      'json',
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the sub-account organization'),
          v.metadata({ examples: [3232323] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the API key'),
          v.metadata({ examples: ['My Api Key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/subAccount/ssoToken',
    sValidator(
      'json',
      v.object({
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('User email of sub-account organization'),
            v.metadata({ examples: ['vipin+subaccount@brevo.com'] }),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the sub-account organization'),
          v.metadata({ examples: [3232323] }),
        ),
        target: v.optional(
          v.pipe(
            v.picklist([
              'automation',
              'email_campaign',
              'contacts',
              'landing_pages',
              'email_transactional',
              'senders',
              'sms_campaign',
              'sms_transactional',
            ]),
            v.description(
              '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
            ),
            v.metadata({ examples: ['contacts'] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
            ),
            v.metadata({ examples: ['https://app.brevo.com/senders/domain/list'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/subAccount/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/subAccount/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/applications/toggle',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            analytics: v.pipe(
              v.boolean(),
              v.description(
                "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
              ),
            ),
            automation: v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Automation on the\nsub-account'),
            ),
            conversations: v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Conversations on the\nsub-account',
              ),
            ),
            crm: v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Sales CRM on the sub-account'),
            ),
            'email-campaigns': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Email Campaigns on the\nsub-account',
              ),
            ),
            'facebook-ads': v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Facebook ads on the\nsub-account'),
            ),
            inbox: v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
              ),
            ),
            'landing-pages': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Landing pages on the\nsub-account',
              ),
            ),
            meetings: v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Meetings on the sub-account'),
            ),
            'sms-campaigns': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable SMS Marketing on the\nsub-account',
              ),
            ),
            'transactional-emails': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Transactional Email on the\nsub-account',
              ),
            ),
            'transactional-sms': v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Transactional SMS on the\nsub-account',
              ),
            ),
            'web-push': v.pipe(
              v.boolean(),
              v.description('Set this field to enable or disable Web Push on the sub-account'),
            ),
            whatsapp: v.pipe(
              v.boolean(),
              v.description(
                'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
              ),
            ),
          }),
        ),
        v.description('List of enable/disable applications on the sub-account'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccount/:id/plan',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            credits: v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                    ),
                  ),
                  externalFeeds: v.pipe(
                    v.number(),
                    v.description(
                      'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                    ),
                  ),
                  sms: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                    ),
                  ),
                  whatsapp: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                    ),
                  ),
                  wpSubscribers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                    ),
                  ),
                }),
              ),
              v.description('Credit details to update'),
            ),
            features: v.pipe(
              v.partial(
                v.object({
                  inbox: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of inboxes / Not required on ENTv2'),
                  ),
                  landingPage: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of landing pages'),
                  ),
                  salesUsers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of sales and service users | only available in ENT-V2'),
                  ),
                  users: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of multi-users'),
                  ),
                }),
              ),
              v.description('Features details to update'),
            ),
          }),
        ),
        v.description('Details of the plan to be changed'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/subAccounts/plan',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            credits: v.pipe(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
                    ),
                  ),
                  externalFeeds: v.pipe(
                    v.number(),
                    v.description(
                      'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
                    ),
                  ),
                  sms: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
                    ),
                  ),
                  whatsapp: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
                    ),
                  ),
                  wpSubscribers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(
                      'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
                    ),
                  ),
                }),
              ),
              v.description('Credit details to update'),
            ),
            features: v.pipe(
              v.partial(
                v.object({
                  landingPage: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of landing pages'),
                  ),
                  salesUsers: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of sales and service users | only available in ENT-V2'),
                  ),
                  users: v.pipe(
                    v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description('Number of multi-users'),
                  ),
                }),
              ),
              v.description('Features details to update'),
            ),
            subAccountIds: v.pipe(
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
              v.description('List of sub-account ids'),
            ),
          }),
        ),
        v.description('Details of the plan to be changed'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/user/invitation/send',
    sValidator(
      'json',
      v.object({
        all_features_access: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('All access to the features'),
          v.metadata({ examples: [true] }),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address for the organization'),
          v.metadata({ examples: ['inviteuser@example.com'] }),
        ),
        groupIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.description('Group Id'))),
            v.description('Ids of Group'),
            v.metadata({
              examples: [['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a']],
            }),
          ),
        ),
        privileges: v.array(
          v.pipe(
            v.partial(
              v.object({
                feature: v.pipe(
                  v.picklist([
                    'my_plan',
                    'api',
                    'user_management',
                    'app_management',
                    'sub_organization_groups',
                    'create_sub_organizations',
                    'manage_sub_organizations',
                    'analytics',
                    'security',
                  ]),
                  v.description('Feature name'),
                  v.metadata({ examples: ['user_management'] }),
                ),
                permissions: v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
                        'all',
                        'none',
                        'create',
                        'edit_delete',
                        'download_data',
                        'create_alerts',
                      ]),
                      v.metadata({
                        examples: [
                          "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                        ],
                      }),
                    ),
                  ),
                  v.description('Permissions for a given feature'),
                ),
              }),
            ),
            v.description('Privileges given to the user'),
            v.metadata({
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
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/invitation/:action/:email',
    sValidator('param', v.object({ action: v.picklist(['resend', 'cancel']), email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/corporate/user/revoke/:email',
    sValidator('param', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/user/:email/permissions',
    sValidator('param', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/corporate/user/:email/permissions',
    sValidator('param', v.object({ email: v.string() })),
    sValidator(
      'json',
      v.object({
        all_features_access: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('All access to the features'),
          v.metadata({ examples: [true] }),
        ),
        privileges: v.array(
          v.pipe(
            v.partial(
              v.object({
                feature: v.pipe(
                  v.picklist([
                    'user_management',
                    'api',
                    'my_plan',
                    'apps_management',
                    'analytics',
                    'sub_organization_groups',
                    'create_sub_organizations',
                    'manage_sub_organizations',
                    'security',
                  ]),
                  v.description('feature name'),
                  v.metadata({ examples: ['user_management'] }),
                ),
                permissions: v.pipe(
                  v.array(
                    v.picklist([
                      'all',
                      'none',
                      'create',
                      'edit_delete',
                      'create_alerts',
                      'download_data',
                      'my_looks',
                      'explore_create',
                    ]),
                  ),
                  v.description('Permission for the feature'),
                  v.metadata({ examples: [['all']] }),
                ),
              }),
            ),
            v.description('Permission on features'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
