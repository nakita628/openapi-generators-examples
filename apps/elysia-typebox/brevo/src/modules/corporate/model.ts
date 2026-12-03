import { t, type UnwrapSchema } from 'elysia'

export const CorporateModel = {
  postCorporateGroupBody: t.Object({
    groupName: t.String({
      example: 'My group',
      description: 'The name of the group of sub-accounts',
    }),
    subAccountIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        example: [234322, 325553, 893432],
        description: 'Pass the list of sub-account Ids to be included in the group',
      }),
    ),
  }),
  postCorporateGroupResponse201: t.Object({ id: t.Optional(t.String()) }),
  putCorporateGroupUnlinkByGroupIdSubAccountsParams: t.Object({ groupId: t.String() }),
  putCorporateGroupUnlinkByGroupIdSubAccountsBody: t.Object({
    subAccountIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [423432, 234323, 87678],
      description: 'List of sub-account ids',
    }),
  }),
  getCorporateGroupByIdParams: t.Object({ id: t.String() }),
  getCorporateGroupByIdResponse200: t.Object({
    group: t.Optional(
      t.Object({
        createdAt: t.Optional(t.String({ description: 'Group creation date' })),
        groupName: t.Optional(t.String({ description: 'Name of the group' })),
        id: t.Optional(t.String({ description: 'Group id' })),
      }),
    ),
    'sub-accounts': t.Optional(
      t.Array(
        t.Object({
          companyName: t.Optional(t.String({ description: 'Name of the sub-account organzation' })),
          createdAt: t.Optional(
            t.String({ description: 'Creation date of the sub-account organzation' }),
          ),
          id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Id of the sub-account organzation',
            }),
          ),
        }),
      ),
    ),
    users: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ description: 'Email address of the user' })),
          firstName: t.Optional(t.String({ description: 'First name of the user' })),
          lastName: t.Optional(t.String({ description: 'Last name of the user' })),
        }),
      ),
    ),
  }),
  putCorporateGroupByIdParams: t.Object({ id: t.String() }),
  putCorporateGroupByIdBody: t.Object({
    groupName: t.Optional(
      t.String({ example: 'My group', description: 'The name of the group of sub-accounts' }),
    ),
    subAccountIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        example: [234322, 325553, 893432],
        description: 'Pass the list of sub-account Ids to be included in the group',
      }),
    ),
  }),
  deleteCorporateGroupByIdParams: t.Object({ id: t.String() }),
  getSubAccountGroupsResponse200: t.Array(
    t.Object({
      groupName: t.Optional(t.String({ description: 'The name of the group of sub-accounts' })),
      id: t.Optional(t.String({ description: 'Unique id of the group' })),
    }),
  ),
  getCorporateInvitedUsersListQuery: t.Object({
    type: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCorporateInvitedUsersListResponse200: t.Object({
    users: t.Optional(
      t.Array(
        t.Object({
          email: t.String({
            example: 'master-user@company.com',
            description: 'Email address of the user.',
          }),
          feature_access: t.Object(
            {
              analytics: t.Optional(
                t.Array(
                  t.String({
                    example: ['download_data', 'create_alerts', 'my_looks', 'explore_create'],
                  }),
                  { description: 'Analytics dashboard accessibility' },
                ),
              ),
              api_keys: t.Optional(
                t.Array(t.String({ example: 'all / none' }), {
                  description: 'Api keys accessiblity.',
                }),
              ),
              apps_management: t.Optional(
                t.Array(t.String({ example: 'all / none' }), {
                  description: 'Apps management accessiblity | Not available in\nENTv2',
                }),
              ),
              create_sub_organizations: t.Optional(
                t.Array(t.String({ example: 'all / none' }), {
                  description:
                    'Authorization to create sub-organization in the\nadmin account. If the user creating the\nsub-organization, belongs to a group, the user must\nchoose a group at the sub-organization creation.',
                }),
              ),
              manage_sub_organizations: t.Optional(
                t.Array(t.String({ example: 'all / none' }), {
                  description:
                    'Authorization to manage and access sub-organizations\nin the admin account.',
                }),
              ),
              my_plan: t.Optional(
                t.Array(t.String({ example: 'all / none' }), {
                  description: 'My plan accessiblity.',
                }),
              ),
              sub_organization_groups: t.Optional(
                t.Array(t.String({ example: ['create', 'edit_delete'] }), {
                  description: 'Group creation, modification or deletion\naccessibility',
                }),
              ),
              user_management: t.Optional(
                t.Array(t.String({ example: 'all / none' }), {
                  description: 'User management accessiblity.',
                }),
              ),
            },
            {
              description:
                'Feature accessiblity given to the user. (Required only\nif status is active)',
            },
          ),
          groups: t.Object(
            {
              id: t.Optional(
                t.String({ example: 'a5c4f22c08d9ed37ef1ca342', description: 'group id' }),
              ),
              name: t.Optional(t.String({ example: 'My group', description: 'group name' })),
            },
            { description: 'Admin user groups list' },
          ),
          is_owner: t.String({
            example: false,
            description: 'Flag for indicating is user owner of the organization.',
          }),
          status: t.String({ example: 'active', description: 'Status of the invited user.' }),
        }),
        { description: 'Get invited users list' },
      ),
    ),
  }),
  getCorporateIpResponse200: t.Array(
    t.Object({
      domain: t.Optional(t.String()),
      ip: t.Optional(t.String()),
      transactional: t.Optional(t.Boolean()),
    }),
  ),
  getCorporateMasterAccountResponse200: t.Object({
    billingInfo: t.Optional(
      t.Object(
        {
          address: t.Optional(
            t.Object(
              {
                countryCode: t.Optional(t.String({ description: 'Country code' })),
                locality: t.Optional(t.String({ description: 'Locality' })),
                postalCode: t.Optional(t.String({ description: 'Postal code' })),
                stateCode: t.Optional(t.String({ description: 'State code' })),
                streetAddress: t.Optional(t.String({ description: 'Street address' })),
              },
              { description: 'Billing address of master account' },
            ),
          ),
          companyName: t.Optional(t.String({ description: 'Company name of master account' })),
          email: t.Optional(t.String({ description: 'Billing email id of master account' })),
          name: t.Optional(
            t.Object(
              {
                familyName: t.Optional(t.String({ description: 'Last name for billing' })),
                givenName: t.Optional(t.String({ description: 'First name for billing' })),
              },
              { description: 'Billing name of master account holder' },
            ),
          ),
        },
        { description: 'Billing details of the master account organization' },
      ),
    ),
    companyName: t.Optional(
      t.String({ description: 'Company name of master account organization' }),
    ),
    currencyCode: t.Optional(
      t.String({ description: 'Currency code of the master account organization' }),
    ),
    email: t.Optional(t.String({ description: 'Email id of master account' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unique identifier of the master account organization',
      }),
    ),
    planInfo: t.Optional(
      t.Object(
        {
          currencyCode: t.Optional(t.String({ description: 'Plan currency' })),
          features: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'Name of the feature' })),
                quantity: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'Quantity provided in the plan',
                  }),
                ),
                quantityWithOverages: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description:
                      'Quantity with overages provided in the plan (only\napplicable on ENTv2)',
                  }),
                ),
                remaining: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'Quantity remaining in the plan',
                  }),
                ),
                unitValue: t.Optional(t.String({ description: 'Unit value of the feature' })),
                used: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'Quantity consumed by master',
                  }),
                ),
                usedOverages: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description:
                      'Quantity consumed by sub-organizations over the\nadmin plan limit (only applicable on ENTv2)',
                  }),
                ),
              }),
              { description: 'List of provided features in the plan' },
            ),
          ),
          nextBillingAt: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'Timestamp of next billing date',
            }),
          ),
          planPeriod: t.Optional(
            t.UnionEnum(['month', 'year'], { description: 'Plan period type', default: undefined }),
          ),
          price: t.Optional(t.Number({ description: 'Plan amount' })),
          subAccounts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of sub-accounts' }),
          ),
        },
        { description: 'Plan details' },
      ),
    ),
    timezone: t.Optional(t.String({ description: 'Timezone of the master account organization' })),
  }),
  getCorporateMasterAccountResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  postCorporateSsoTokenBody: t.Object({
    email: t.String({
      example: 'vipin+ent-user@brevo.com',
      description: 'User email of admin account',
    }),
  }),
  getCorporateSubAccountQuery: t.Object({
    offset: t.Integer({ maximum: 9007199254740991 }),
    limit: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCorporateSubAccountResponse200: t.Object({
    count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of subaccounts' }),
    ),
    subAccounts: t.Optional(
      t.Array(
        t.Object({
          active: t.Boolean({ description: 'Whether the sub-account is active or not' }),
          companyName: t.String({ description: 'Name of the sub-account company' }),
          createdAt: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Timestamp when the sub-account was created',
          }),
          groups: t.Array(
            t.Object({
              id: t.Optional(t.String({ description: 'Group identifier' })),
              name: t.Optional(t.String({ description: 'Name of the group' })),
            }),
            { description: 'Group details' },
          ),
          id: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'id of the sub-account',
          }),
        }),
      ),
    ),
  }),
  getCorporateSubAccountResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  postCorporateSubAccountBody: t.Object(
    {
      companyName: t.String({ description: 'Set the name of the sub-account company' }),
      email: t.String({ description: 'Email address for the organization' }),
      groupIds: t.Optional(
        t.Array(t.String(), { description: 'Set the group(s) for the sub-account' }),
      ),
      language: t.Optional(
        t.UnionEnum(['en', 'fr', 'it', 'es', 'pt', 'de'], {
          description: 'Set the language of the sub-account',
          default: undefined,
        }),
      ),
      timezone: t.Optional(t.String({ description: 'Set the timezone of the sub-account' })),
    },
    {
      example: {
        companyName: 'Test Sub-account',
        email: 'test-sub@example.com',
        groupIds: ['5f8f8c3b5f56a02d4433b3a7', '5f8f8c3b5f56a02d4433b3a8'],
        language: 'fr',
        timezone: 'Europe/Paris',
      },
    },
  ),
  postCorporateSubAccountResponse201: t.Object({
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description: 'ID of the sub-account created',
    }),
  }),
  postCorporateSubAccountIpAssociateBody: t.Object({
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [234322, 325553, 893432],
      description: 'Pass the list of sub-account Ids to be associated with the IP\naddress',
    }),
    ip: t.String({ example: '103.11.32.88', description: 'IP address' }),
  }),
  postCorporateSubAccountIpAssociateResponse201: t.Object({}),
  putCorporateSubAccountIpDissociateBody: t.Object({
    ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      example: [234322, 325553, 893432],
      description: 'Pass the list of sub-account Ids to be dissociated from the IP\naddress',
    }),
    ip: t.String({ example: '103.11.32.88', description: 'IP address' }),
  }),
  postCorporateSubAccountKeyBody: t.Object({
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 3232323,
      description: 'Id of the sub-account organization',
    }),
    name: t.String({ example: 'My Api Key', description: 'Name of the API key' }),
  }),
  postCorporateSubAccountKeyResponse201: t.Object({
    key: t.String({ example: 'xkeysib-21881axxxxxcc92e04-mIrexxxx7z', description: 'API key' }),
    status: t.String({ example: 'success', description: 'Status of the API operation.' }),
  }),
  postCorporateSubAccountSsoTokenBody: t.Object({
    email: t.Optional(
      t.String({
        example: 'vipin+subaccount@brevo.com',
        description: 'User email of sub-account organization',
      }),
    ),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 3232323,
      description: 'Id of the sub-account organization',
    }),
    target: t.Optional(
      t.UnionEnum(
        [
          'automation',
          'email_campaign',
          'contacts',
          'landing_pages',
          'email_transactional',
          'senders',
          'sms_campaign',
          'sms_transactional',
        ],
        {
          example: 'contacts',
          description:
            '**Set target after login success** * **automation** - Redirect\nto Automation after login * **email_campaign** - Redirect to\nEmail Campaign after login * **contacts** - Redirect to Contacts\nafter login * **landing_pages** - Redirect to Landing Pages\nafter login * **email_transactional** - Redirect to Email\nTransactional after login * **senders** - Redirect to Senders\nafter login * **sms_campaign** - Redirect to Sms Campaign after\nlogin * **sms_transactional** - Redirect to Sms Transactional\nafter login',
          default: undefined,
        },
      ),
    ),
    url: t.Optional(
      t.String({
        example: 'https://app.brevo.com/senders/domain/list',
        description:
          'Set the full target URL after login success. The user will land\ndirectly on this target URL after login',
      }),
    ),
  }),
  getCorporateSubAccountByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCorporateSubAccountByIdResponse200: t.Object({
    companyName: t.Optional(t.String({ description: 'Sub-account company name' })),
    email: t.Optional(t.String({ description: 'Email id of the sub-account organization' })),
    groups: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Group id' })),
          name: t.Optional(t.String({ description: 'Name of the group' })),
        }),
        { description: 'List of groups associated with the sub-account' },
      ),
    ),
    name: t.Optional(t.String({ description: 'Name of the sub-account user' })),
    planInfo: t.Optional(
      t.Object(
        {
          credits: t.Optional(
            t.Object(
              {
                emails: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of email messaging limits provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available email messaging limits for use',
                        }),
                      ),
                    },
                    { description: 'Email credits remaining on the sub-account' },
                  ),
                ),
                externalFeeds: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of externalFeeds messaging limits\nprovided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available externalFeeds messaging limits for use',
                        }),
                      ),
                    },
                    { description: 'externalFeeds credits remaining on the sub-account' },
                  ),
                ),
                sms: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of SMS messaging limits provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available SMS messaging limits for use',
                        }),
                      ),
                    },
                    { description: 'SMS credits remaining on the sub-account' },
                  ),
                ),
                whatsapp: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of whatsapp messaging limits provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available whatsapp messaging limits for use',
                        }),
                      ),
                    },
                    { description: 'Whatsapp credits remaining on the sub-account' },
                  ),
                ),
                wpSubscribers: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of Push sending limits provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available Push sending limits for use',
                        }),
                      ),
                    },
                    { description: 'Push credits remaining on the sub-account' },
                  ),
                ),
              },
              { description: 'Credits quota and remaining credits on the sub-account' },
            ),
          ),
          features: t.Optional(
            t.Object(
              {
                inbox: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of inbox provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available inboxes for use',
                        }),
                      ),
                    },
                    { description: 'Inbox details / Not applicable on ENTv2' },
                  ),
                ),
                landingPage: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of landing pages provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available landing pages for use',
                        }),
                      ),
                    },
                    { description: 'Landing page details / Not applicable on ENTv2' },
                  ),
                ),
                salesUsers: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of sales users provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available sales users for use',
                        }),
                      ),
                    },
                    {
                      description: 'Sales and service users to use phone, sales and\nconversations',
                    },
                  ),
                ),
                users: t.Optional(
                  t.Object(
                    {
                      quantity: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Quantity of marketing users provided',
                        }),
                      ),
                      remaining: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          description: 'Available marketing users for use',
                        }),
                      ),
                    },
                    { description: 'Marketing users to manage the marketing channels' },
                  ),
                ),
              },
              { description: 'Features available on the sub-account' },
            ),
          ),
          planType: t.Optional(t.String({ description: 'type of the plan' })),
        },
        { description: 'Sub-account plan details' },
      ),
    ),
  }),
  getCorporateSubAccountByIdResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  deleteCorporateSubAccountByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putCorporateSubAccountByIdApplicationsToggleParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putCorporateSubAccountByIdApplicationsToggleBody: t.Object(
    {
      analytics: t.Optional(
        t.Boolean({
          description:
            "Set this field to enable or disable Analytics on the\nsub-account. Requires the master account's plan to include\nAnalytics; otherwise the call returns a 400 error.",
        }),
      ),
      automation: t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Automation on the\nsub-account',
        }),
      ),
      conversations: t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Conversations on the\nsub-account',
        }),
      ),
      crm: t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Sales CRM on the sub-account',
        }),
      ),
      'email-campaigns': t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Email Campaigns on the\nsub-account',
        }),
      ),
      'facebook-ads': t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Facebook ads on the\nsub-account',
        }),
      ),
      inbox: t.Optional(
        t.Boolean({
          description:
            'Set this field to enable or disable Inbox on the sub-account /\nNot applicable on ENTv2',
        }),
      ),
      'landing-pages': t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Landing pages on the\nsub-account',
        }),
      ),
      meetings: t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Meetings on the sub-account',
        }),
      ),
      'sms-campaigns': t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable SMS Marketing on the\nsub-account',
        }),
      ),
      'transactional-emails': t.Optional(
        t.Boolean({
          description:
            'Set this field to enable or disable Transactional Email on the\nsub-account',
        }),
      ),
      'transactional-sms': t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Transactional SMS on the\nsub-account',
        }),
      ),
      'web-push': t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Web Push on the sub-account',
        }),
      ),
      whatsapp: t.Optional(
        t.Boolean({
          description: 'Set this field to enable or disable Whatsapp campaigns on the\nsub-account',
        }),
      ),
    },
    {
      example: {
        'landing-pages': true,
        meetings: true,
        'sms-campaigns': false,
        'web-push': false,
        whatsapp: true,
      },
      description: 'List of enable/disable applications on the sub-account',
    },
  ),
  putCorporateSubAccountByIdApplicationsToggleResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  putCorporateSubAccountByIdPlanParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  putCorporateSubAccountByIdPlanBody: t.Object(
    {
      credits: t.Optional(
        t.Object(
          {
            email: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
              }),
            ),
            externalFeeds: t.Optional(
              t.Number({
                format: 'int64',
                description:
                  'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
              }),
            ),
            sms: t.Optional(
              t.Number({
                format: 'float',
                description:
                  'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
              }),
            ),
            whatsapp: t.Optional(
              t.Number({
                format: 'float',
                description:
                  'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
              }),
            ),
            wpSubscribers: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
              }),
            ),
          },
          { description: 'Credit details to update' },
        ),
      ),
      features: t.Optional(
        t.Object(
          {
            inbox: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Number of inboxes / Not required on ENTv2',
              }),
            ),
            landingPage: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Number of landing pages',
              }),
            ),
            salesUsers: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Number of sales and service users | only available in ENT-V2',
              }),
            ),
            users: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Number of multi-users',
              }),
            ),
          },
          { description: 'Features details to update' },
        ),
      ),
    },
    {
      example: {
        credits: { email: 5000, externalFeeds: 1, sms: 2000, whatsapp: 100, wpSubscribers: -1 },
        features: { inbox: 10, landingPage: 20, salesUsers: 6, users: 15 },
      },
      description: 'Details of the plan to be changed',
    },
  ),
  putCorporateSubAccountByIdPlanResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  putCorporateSubAccountsPlanBody: t.Object(
    {
      credits: t.Optional(
        t.Object(
          {
            email: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'Number of email credits | Pass the value -1 for unlimited\nemails in ENTv2 only',
              }),
            ),
            externalFeeds: t.Optional(
              t.Number({
                format: 'int64',
                description:
                  'Number of externalFeeds credits, possible values are 0 or 1\n|available in ENTv2 only',
              }),
            ),
            sms: t.Optional(
              t.Number({
                format: 'float',
                description:
                  'Number of SMS credits | Pass the value -1 for unlimited SMS\nin ENTv2 only',
              }),
            ),
            whatsapp: t.Optional(
              t.Number({
                format: 'float',
                description:
                  'Number of whatsapp credits | Pass the value -1 for unlimited\nwhatsapp in ENTv2 only',
              }),
            ),
            wpSubscribers: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'Number of Push credits, possible value is 0 and -1 |\navailable in ENT-v2 only',
              }),
            ),
          },
          { description: 'Credit details to update' },
        ),
      ),
      features: t.Optional(
        t.Object(
          {
            landingPage: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Number of landing pages',
              }),
            ),
            salesUsers: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Number of sales and service users | only available in ENT-V2',
              }),
            ),
            users: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'Number of multi-users',
              }),
            ),
          },
          { description: 'Features details to update' },
        ),
      ),
      subAccountIds: t.Optional(
        t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
          description: 'List of sub-account ids',
        }),
      ),
    },
    {
      example: {
        credits: { email: 5000, externalFeeds: 1, sms: 2000, whatsapp: 100, wpSubscribers: -1 },
        features: { landingPage: 20, salesUsers: 6, users: 15 },
        subAccountIds: [4534345, 987893, 876785],
      },
      description: 'Details of the plan to be changed',
    },
  ),
  putCorporateSubAccountsPlanResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  inviteAdminUserBody: t.Object({
    all_features_access: t.Union([t.Literal(true), t.Literal(false)], {
      example: true,
      description: 'All access to the features',
    }),
    email: t.String({
      format: 'email',
      example: 'inviteuser@example.com',
      description: 'Email address for the organization',
    }),
    groupIds: t.Optional(
      t.Array(t.String({ description: 'Group Id' }), {
        example: ['2baxxxxxxxxxxxxxxxxxxxxxcaa', '65axxxxxxxxxxxxxxxxxxxxxc5a'],
        description: 'Ids of Group',
      }),
    ),
    privileges: t.Array(
      t.Object(
        {
          feature: t.Optional(
            t.UnionEnum(
              [
                'my_plan',
                'api',
                'user_management',
                'app_management',
                'sub_organization_groups',
                'create_sub_organizations',
                'manage_sub_organizations',
                'analytics',
                'security',
              ],
              { example: 'user_management', description: 'Feature name', default: undefined },
            ),
          ),
          permissions: t.Optional(
            t.Array(
              t.UnionEnum(
                ['all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'],
                {
                  example:
                    "'all', 'none', 'create', 'edit_delete', 'download_data', 'create_alerts'",
                  default: undefined,
                },
              ),
              { description: 'Permissions for a given feature' },
            ),
          ),
        },
        {
          example: [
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
          description: 'Privileges given to the user',
        },
      ),
    ),
  }),
  inviteAdminUserResponse201: t.Object({ id: t.Optional(t.String()) }),
  inviteAdminUserResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  putCorporateUserInvitationByActionByEmailParams: t.Object({
    action: t.UnionEnum(['resend', 'cancel'], { default: undefined }),
    email: t.String(),
  }),
  putCorporateUserInvitationByActionByEmailResponse200: t.Object({
    message: t.Optional(t.String({ description: 'Action success message' })),
  }),
  deleteCorporateUserRevokeByEmailParams: t.Object({ email: t.String() }),
  getCorporateUserPermissionParams: t.Object({ email: t.String() }),
  getCorporateUserPermissionResponse200: t.Object(
    {
      email: t.String({
        example: 'invitedUser@company.com',
        description: 'Email address of the user.',
      }),
      feature_access: t.Object(
        {
          analytics: t.Optional(
            t.Array(
              t.String({
                example: ['create_alerts', 'download_data', 'my_looks', 'explore_create'],
                description: 'Permission details',
              }),
              { description: 'Permission on analytics' },
            ),
          ),
          api_keys: t.Optional(
            t.Array(t.String({ example: 'all', description: 'Permission details' }), {
              description: 'Permission on api keys',
            }),
          ),
          apps_management: t.Optional(
            t.Array(t.String({ example: 'all', description: 'Permission details' }), {
              description: 'Permission on apps management',
            }),
          ),
          create_sub_organizations: t.Optional(
            t.Array(t.String({ example: 'all', description: 'Permission details' }), {
              description: 'Permission on create sub-accounts',
            }),
          ),
          manage_sub_organizations: t.Optional(
            t.Array(t.String({ example: 'all', description: 'Permission details' }), {
              description: 'Permission on manage sub-accounts',
            }),
          ),
          my_plan: t.Optional(
            t.Array(t.String({ example: 'all', description: 'Permission details' }), {
              description: 'Permission on my plan',
            }),
          ),
          sub_organization_groups: t.Optional(
            t.Array(
              t.String({ example: ['create', 'edit_delete'], description: 'Permission details' }),
              { description: 'Permission on groups' },
            ),
          ),
          user_management: t.Optional(
            t.Array(t.String({ example: 'none', description: 'Permission details' }), {
              description: 'Permission on user management',
            }),
          ),
        },
        { description: 'Granular feature permissions given to the user.' },
      ),
      groups: t.Array(
        t.Object(
          {
            id: t.Optional(
              t.String({ example: '6cbcxxxxxxxxxxxxxxxx457a', description: 'group identifier' }),
            ),
            name: t.Optional(t.String({ example: 'Staff', description: 'Group name' })),
          },
          { description: 'Groups details' },
        ),
      ),
      status: t.String({ example: 'active / pending', description: 'Status of the invited user.' }),
    },
    { description: 'Check admin user permissions' },
  ),
  getCorporateUserPermissionResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  putCorporateUserByEmailPermissionsParams: t.Object({ email: t.String() }),
  putCorporateUserByEmailPermissionsBody: t.Object({
    all_features_access: t.Union([t.Literal(true), t.Literal(false)], {
      example: true,
      description: 'All access to the features',
    }),
    privileges: t.Array(
      t.Object(
        {
          feature: t.Optional(
            t.UnionEnum(
              [
                'user_management',
                'api',
                'my_plan',
                'apps_management',
                'analytics',
                'sub_organization_groups',
                'create_sub_organizations',
                'manage_sub_organizations',
                'security',
              ],
              { example: 'user_management', description: 'feature name', default: undefined },
            ),
          ),
          permissions: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'all',
                  'none',
                  'create',
                  'edit_delete',
                  'create_alerts',
                  'download_data',
                  'my_looks',
                  'explore_create',
                ],
                { default: undefined },
              ),
              { example: ['all'], description: 'Permission for the feature' },
            ),
          ),
        },
        { description: 'Permission on features' },
      ),
    ),
  }),
} as const

export type CorporateModel = {
  [k in keyof typeof CorporateModel]: UnwrapSchema<(typeof CorporateModel)[k]>
}
