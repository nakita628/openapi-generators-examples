import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetSsoTokenSchema } from '../components'

const t = initTRPC.create()

export const corporateRouter = t.router({
  postCorporateGroup: t.procedure
    .input(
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateGroupUnlinkGroupIdSubAccounts: t.procedure
    .input(
      type({
        groupId: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateGroupId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'group?': type({
          'createdAt?': type('string').describe('Group creation date'),
          'groupName?': type('string').describe('Name of the group'),
          'id?': type('string').describe('Group id'),
        }),
        'sub-accounts?': type(
          type({
            'companyName?': type('string').describe('Name of the sub-account organzation'),
            'createdAt?': type('string').describe('Creation date of the sub-account organzation'),
            'id?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the sub-account organzation'),
          }),
        ).array(),
        'users?': type(
          type({
            'email?': type('string').describe('Email address of the user'),
            'firstName?': type('string').describe('First name of the user'),
            'lastName?': type('string').describe('Last name of the user'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateGroupId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateGroupId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCorporateGroups: t.procedure
    .output(
      type(
        type({
          'groupName?': type('string').describe('The name of the group of sub-accounts'),
          'id?': type('string').describe('Unique id of the group'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateInvitedUsers: t.procedure
    .input(type({ 'type?': 'string', 'offset?': 'number.integer', 'limit?': 'number.integer' }))
    .output(
      type({
        'users?': type(
          type({
            email: type('string').describe('Email address of the user.'),
            feature_access: type({
              'analytics?': type('string[]').describe('Analytics dashboard accessibility'),
              'api_keys?': type('string[]').describe('Api keys accessiblity.'),
              'apps_management?': type('string[]').describe(
                'Apps management accessiblity | Not available in\nENTv2',
              ),
              'create_sub_organizations?': type('string[]').describe(
                'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
              ),
              'manage_sub_organizations?': type('string[]').describe(
                'Authorization to manage and access sub-organizations\nin the admin account.',
              ),
              'my_plan?': type('string[]').describe('My plan accessiblity.'),
              'sub_organization_groups?': type('string[]').describe(
                'Group creation, modification or deletion\naccessibility',
              ),
              'user_management?': type('string[]').describe('User management accessiblity.'),
            }).describe(
              'Feature accessiblity given to the user. (Required only\nif status is active)',
            ),
            groups: type({
              'id?': type('string').describe('group id'),
              'name?': type('string').describe('group name'),
            }).describe('Admin user groups list'),
            is_owner: type('string').describe(
              'Flag for indicating is user owner of the organization.',
            ),
            status: type('string').describe('Status of the invited user.'),
          }),
        )
          .array()
          .describe('Get invited users list'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateIp: t.procedure
    .output(
      type(type({ 'domain?': 'string', 'ip?': 'string', 'transactional?': 'boolean' })).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateMasterAccount: t.procedure
    .output(
      type({
        'billingInfo?': type({
          'address?': type({
            'countryCode?': type('string').describe('Country code'),
            'locality?': type('string').describe('Locality'),
            'postalCode?': type('string').describe('Postal code'),
            'stateCode?': type('string').describe('State code'),
            'streetAddress?': type('string').describe('Street address'),
          }).describe('Billing address of master account'),
          'companyName?': type('string').describe('Company name of master account'),
          'email?': type('string').describe('Billing email id of master account'),
          'name?': type({
            'familyName?': type('string').describe('Last name for billing'),
            'givenName?': type('string').describe('First name for billing'),
          }).describe('Billing name of master account holder'),
        }).describe('Billing details of the master account organization'),
        'companyName?': type('string').describe('Company name of master account organization'),
        'currencyCode?': type('string').describe(
          'Currency code of the master account organization',
        ),
        'email?': type('string').describe('Email id of master account'),
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unique identifier of the master account organization'),
        'planInfo?': type({
          'currencyCode?': type('string').describe('Plan currency'),
          'features?': type(
            type({
              'name?': type('string').describe('Name of the feature'),
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity provided in the plan'),
              'quantityWithOverages?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                ),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity remaining in the plan'),
              'unitValue?': type('string').describe('Unit value of the feature'),
              'used?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity consumed by master'),
              'usedOverages?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                ),
            }),
          )
            .array()
            .describe('List of provided features in the plan'),
          'nextBillingAt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Timestamp of next billing date'),
          'planPeriod?': type("'month' | 'year'").describe('Plan period type'),
          'price?': type('number').describe('Plan amount'),
          'subAccounts?': type('number.integer').describe('Number of sub-accounts'),
        }).describe('Plan details'),
        'timezone?': type('string').describe('Timezone of the master account organization'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSsoToken: t.procedure
    .input(type({ email: type('string').describe('User email of admin account') }))
    .output(GetSsoTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateSubAccount: t.procedure
    .input(type({ offset: 'number.integer', limit: 'number.integer' }))
    .output(
      type({
        'count?': type('number.integer').describe('Total number of subaccounts'),
        'subAccounts?': type(
          type({
            active: type('boolean').describe('Whether the sub-account is active or not'),
            companyName: type('string').describe('Name of the sub-account company'),
            createdAt: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Timestamp when the sub-account was created'),
            groups: type(
              type({
                'id?': type('string').describe('Group identifier'),
                'name?': type('string').describe('Name of the group'),
              }),
            )
              .array()
              .describe('Group details'),
            id: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('id of the sub-account'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccount: t.procedure
    .input(
      type({
        companyName: type('string').describe('Set the name of the sub-account company'),
        email: type('string').describe('Email address for the organization'),
        'groupIds?': type('string[]').describe('Set the group(s) for the sub-account'),
        'language?': type("'en' | 'fr' | 'it' | 'es' | 'pt' | 'de'").describe(
          'Set the language of the sub-account',
        ),
        'timezone?': type('string').describe('Set the timezone of the sub-account'),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the sub-account created'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountIpAssociate: t.procedure
    .input(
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
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIpDissociate: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountKey: t.procedure
    .input(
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
    )
    .output(
      type({
        key: type('string').describe('API key'),
        status: type('string').describe('Status of the API operation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateSubAccountSsoToken: t.procedure
    .input(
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
    )
    .output(GetSsoTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporateSubAccountId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'companyName?': type('string').describe('Sub-account company name'),
        'email?': type('string').describe('Email id of the sub-account organization'),
        'groups?': type(
          type({
            'id?': type('string').describe('Group id'),
            'name?': type('string').describe('Name of the group'),
          }),
        )
          .array()
          .describe('List of groups associated with the sub-account'),
        'name?': type('string').describe('Name of the sub-account user'),
        'planInfo?': type({
          'credits?': type({
            'emails?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of email messaging limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available email messaging limits for use'),
            }).describe('Email credits remaining on the sub-account'),
            'externalFeeds?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of externalFeeds messaging limits\nprovided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available externalFeeds messaging limits for use'),
            }).describe('externalFeeds credits remaining on the sub-account'),
            'sms?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of SMS messaging limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available SMS messaging limits for use'),
            }).describe('SMS credits remaining on the sub-account'),
            'whatsapp?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of whatsapp messaging limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available whatsapp messaging limits for use'),
            }).describe('Whatsapp credits remaining on the sub-account'),
            'wpSubscribers?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of Push sending limits provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available Push sending limits for use'),
            }).describe('Push credits remaining on the sub-account'),
          }).describe('Credits quota and remaining credits on the sub-account'),
          'features?': type({
            'inbox?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of inbox provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available inboxes for use'),
            }).describe('Inbox details / Not applicable on ENTv2'),
            'landingPage?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of landing pages provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available landing pages for use'),
            }).describe('Landing page details / Not applicable on ENTv2'),
            'salesUsers?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of sales users provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available sales users for use'),
            }).describe('Sales and service users to use phone, sales and\nconversations'),
            'users?': type({
              'quantity?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Quantity of marketing users provided'),
              'remaining?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Available marketing users for use'),
            }).describe('Marketing users to manage the marketing channels'),
          }).describe('Features available on the sub-account'),
          'planType?': type('string').describe('type of the plan'),
        }).describe('Sub-account plan details'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateSubAccountId: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIdApplicationsToggle: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountIdPlan: t.procedure
    .input(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateSubAccountsPlan: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporateUserInvitationSend: t.procedure
    .input(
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
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateUserInvitationActionEmail: t.procedure
    .input(type({ action: "'resend' | 'cancel'", email: 'string' }))
    .output(type({ 'message?': type('string').describe('Action success message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCorporateUserRevokeEmail: t.procedure.input(type({ email: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCorporateUserEmailPermissions: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type({
        email: type('string').describe('Email address of the user.'),
        feature_access: type({
          'analytics?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on analytics'),
          'api_keys?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on api keys'),
          'apps_management?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on apps management'),
          'create_sub_organizations?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on create sub-accounts'),
          'manage_sub_organizations?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on manage sub-accounts'),
          'my_plan?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on my plan'),
          'sub_organization_groups?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on groups'),
          'user_management?': type(type('string').describe('Permission details'))
            .array()
            .describe('Permission on user management'),
        }).describe('Granular feature permissions given to the user.'),
        groups: type(
          type({
            'id?': type('string').describe('group identifier'),
            'name?': type('string').describe('Group name'),
          }).describe('Groups details'),
        ).array(),
        status: type('string').describe('Status of the invited user.'),
      }).describe('Check admin user permissions'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCorporateUserEmailPermissions: t.procedure
    .input(
      type({
        email: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
