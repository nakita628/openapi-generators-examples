import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessModeSchema = Schema.Struct({
  delete: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether share allows visitors to delete contents' }),
  ),
  download: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether share allows visitors to download' }),
  ),
  modify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether share allows visitors to rename or move contents.',
    }),
  ),
  upload: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether share allows visitors to upload' }),
  ),
})
  .annotate({
    description: 'An object defining what a not-logged-in visitor can do with the share contents',
  })
  .annotate({ identifier: 'AccessMode' })

export type AccessMode = Schema.Schema.Type<typeof AccessModeSchema>

export const BrandingSettingsSchema = Schema.Struct({
  companyName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
  customEmail: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ jsonSchemaExamples: ['custom@example.com'] }),
  ),
  logo: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['examplelogo.png'] })),
  logoExt: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['png'] })),
  theme: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
  verifiedDomain: Schema.optionalKey(Schema.String),
  verifiedDomainId: Schema.optionalKey(Schema.String),
  verifiedDomainValid: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'BrandingSettings' })

export type BrandingSettings = Schema.Schema.Type<typeof BrandingSettingsSchema>

export const PlanDetailsSchema = Schema.Struct({
  apiKeys: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  apiTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  colorSchema: Schema.optionalKey(Schema.Boolean),
  customDomain: Schema.optionalKey(Schema.Boolean),
  customName: Schema.optionalKey(Schema.Boolean),
  directLinks: Schema.optionalKey(Schema.Boolean),
  ipWhitelist: Schema.optionalKey(Schema.Boolean),
  sharingOptions: Schema.optionalKey(Schema.Array(Schema.String)),
  sshKeys: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  storageAddOn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  unlimitedUsers: Schema.optionalKey(Schema.Boolean),
  userExpiration: Schema.optionalKey(Schema.Boolean),
  userImport: Schema.optionalKey(Schema.Boolean),
  webhookOptions: Schema.optionalKey(
    Schema.Struct({
      amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      includeTriggers: Schema.optionalKey(Schema.String),
      restrictionTypes: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
}).annotate({ identifier: 'PlanDetails' })

export type PlanDetails = Schema.Schema.Type<typeof PlanDetailsSchema>

export const QuotaSchema = Schema.Struct({
  bandwidthLimit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total number of bytes that can be transferred per month.' }),
  ),
  bandwidthUsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of bytes transferred this month.' }),
  ),
  diskLimit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Amount of disk space that the account has available to it. This may be increased by upgrading to a larger plan.',
        jsonSchemaExamples: [375809638400],
      }),
  ),
  diskUsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Amount of disk space currently in use.',
        jsonSchemaExamples: [1225352192],
      }),
  ),
  noticeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Should a quota warning be sent to the account owner when a threshold level of space utilization is reached?',
      jsonSchemaExamples: [true],
    }),
  ),
  noticeThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Treshold that triggers a quota notification. This represents the "percent full" your account must be before the quota notification is generated.',
      jsonSchemaExamples: [80],
    }),
  ),
  transactionsLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of transactions allowed in a 24-hour period.',
    }),
  ),
  transactionsNoticeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether an email should be sent to the account owner up to once per day if transaction usage exceeds `transactionsNoticeThreshold` value.',
    }),
  ),
  transactionsNoticeThreshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Percent of daily transactions limit that will trigger an email if activity exceeds it.',
    }),
  ),
}).annotate({ identifier: 'Quota' })

export type Quota = Schema.Schema.Type<typeof QuotaSchema>

export const AccountAttributesSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the account' })),
  accountOnboarding: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the web application onboarding help is enabled for new users in the account.',
      jsonSchemaExamples: [false],
    }),
  ),
  allowedIp: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ipEnd: Schema.optionalKey(Schema.String),
        ipStart: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description: 'Range of IP addresses allowed to access this account.',
      jsonSchemaExamples: [[{ ipEnd: '192.30.24.5', ipStart: '192.30.23.2' }]],
    }),
  ),
  branding: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description:
        'Branding flag. Set to `true` if the account has branding functionality enabled.',
      jsonSchemaExamples: [true],
    }),
  ),
  brandingSettings: Schema.optionalKey(BrandingSettingsSchema),
  clientId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: '(ExaVault Use Only) Internal ID of the account in CMS.',
      jsonSchemaExamples: [1],
    }),
  ),
  complexPasswords: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to indicate whether the account requires complex passwords. Set to `true` to require complex passwords on all users and shares.',
      jsonSchemaExamples: [false],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of account creation.',
      jsonSchemaExamples: ['2017-01-12T09:06:21Z'],
    }),
  ),
  customDomain: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description:
        'Custom domain flag. Set to `true` if account type allows custom domain functionality.',
      jsonSchemaExamples: [true],
    }),
  ),
  customSignature: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom signature for all account emails users or recipients will receive.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Custom domain used to brand this account.',
      jsonSchemaExamples: [[]],
    }),
  ),
  maxUsers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of users the account can have. This can be increased by contacting ExaVault Support.',
      jsonSchemaExamples: [1000],
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of account modification.',
      jsonSchemaExamples: ['2017-06-03T20:42:05Z'],
    }),
  ),
  planDetails: Schema.optionalKey(PlanDetailsSchema),
  quota: Schema.optionalKey(QuotaSchema),
  secureOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to indicate whether the account disables connections via insecure protocols (e.g. FTP). Set to `true` to disable all traffic over port 21.',
      jsonSchemaExamples: [false],
    }),
  ),
  showReferralLinks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to indicate showing of referrals links in the account. Set to `true` to include marketing messages in share invitations.',
      jsonSchemaExamples: [true],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([1, 0]).annotate({
      description:
        'Account status flag. A one (1) means the account is active; zero (0) means it is suspended.',
      jsonSchemaExamples: [1],
    }),
  ),
  userCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Current number of users on the account.',
      jsonSchemaExamples: [3],
    }),
  ),
  welcomeEmailContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content of welcome email each new user will receive.',
      jsonSchemaExamples: ['Welcome to your new account!'],
    }),
  ),
  welcomeEmailSubject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subject of welcome email each new user will receive.',
      jsonSchemaExamples: ['ExaVault File Sharing Account'],
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'AccountAttributes' })

export type AccountAttributes = Schema.Schema.Type<typeof AccountAttributesSchema>

export const AccountSchema = Schema.Struct({
  attributes: Schema.optionalKey(AccountAttributesSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Account ID',
      jsonSchemaExamples: [13758],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      masterUser: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of master user for account',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('user').annotate({ jsonSchemaExamples: ['user'] }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('account').annotate({ description: 'Type of item. "account"' }),
  ),
})
  .annotate({ description: 'Object contains all account properties.' })
  .annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const UserPermissionsSchema = Schema.Struct({
  changePassword: Schema.Boolean.annotate({ description: 'Change (own) password permission flag' }),
  delete: Schema.Boolean.annotate({ description: 'Delete permission flag' }),
  deleteFormData: Schema.Boolean.annotate({
    description:
      'Delete form data permission flag. If true, user can remove data that was submitted for a receive folder. This applies only to data submitted in the receive folder form, not the actual files uploaded.',
  }),
  download: Schema.Boolean.annotate({ description: 'Download permission flag' }),
  list: Schema.Boolean.annotate({ description: 'View folder contents permission flag' }),
  modify: Schema.Boolean.annotate({ description: 'Modify permission flag' }),
  notification: Schema.Boolean.annotate({ description: 'Notifications permission flag' }),
  share: Schema.Boolean.annotate({ description: 'Sharing permission flag' }),
  upload: Schema.Boolean.annotate({ description: 'Upload permission flag' }),
  viewFormData: Schema.Boolean.annotate({
    description:
      'Access Form Data permission flag. If true, user can view submissions that have been stored for a receive folder. This includes any data submitted in the receive folder form.',
  }),
}).annotate({ identifier: 'UserPermissions' })

export type UserPermissions = Schema.Schema.Type<typeof UserPermissionsSchema>

export const UserAttributesSchema = Schema.StructWithRest(
  Schema.Struct({
    accessTimestamp: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp of most recent successful user login.',
        jsonSchemaExamples: ['2011-03-21T00:18:56-07:00'],
      }),
    ),
    accountName: Schema.String.annotate({
      description: 'Name of the account this user belongs to.',
      jsonSchemaExamples: ['exampleaccount'],
    }),
    created: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of user creation.',
      jsonSchemaExamples: ['2018-07-27T15:43:55-07:00'],
    }),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email address of the user.',
        jsonSchemaExamples: ['example@exavault.mail'],
      }),
    ),
    expiration: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp of user expiration.',
        jsonSchemaExamples: ['2020-06-30T13:33:30-07:00'],
      }),
    ),
    firstLogin: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the user has logged into the system.',
        jsonSchemaExamples: [false],
      }),
    ),
    homePath: Schema.optionalKey(
      Schema.String.annotate({
        description: "Path to the user's home folder.",
        jsonSchemaExamples: ['/'],
      }),
    ),
    locked: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the user is locked and cannot log in.',
        jsonSchemaExamples: [false],
      }),
    ),
    modified: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of user modification.',
      jsonSchemaExamples: ['2018-07-29T15:43:55-07:00'],
    }),
    nickname: Schema.String.annotate({
      description: 'Nickname of the user.',
      jsonSchemaExamples: ['exampleuser'],
    }),
    onboarding: Schema.Boolean.annotate({
      description:
        'Whether the onboarding help system is enabled for this user. `true` means that additional help popups are displayed in the web application for this user.',
      jsonSchemaExamples: [false],
    }),
    permissions: UserPermissionsSchema,
    role: Schema.Literals(['user', 'admin', 'master']).annotate({
      description: "User's access level",
      jsonSchemaExamples: ['user'],
    }),
    status: Schema.Literals([0, 1]).annotate({
      description:
        'Indicates user activity status. `0` means the user is locked and cannot log in. `1` means the user is active and can log in.',
      jsonSchemaExamples: [1],
    }),
    timeZone: Schema.String.annotate({
      description:
        "User's timezone. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.",
      jsonSchemaExamples: ['America/Chicago'],
    }),
    username: Schema.String.annotate({
      description: 'Username of the user.',
      jsonSchemaExamples: ['exampleuser'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['homeResource'].every((key) => key in input)))
  .annotate({
    description: 'Attributes of the user including expiration, home directory, and permissions. ',
  })
  .annotate({ identifier: 'UserAttributes' })

export type UserAttributes = Schema.Schema.Type<typeof UserAttributesSchema>

export const UserSchema = Schema.Struct({
  attributes: Schema.optionalKey(UserAttributesSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the user.',
      jsonSchemaExamples: [655621],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      homeResource: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'ID of home directory resource.' }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('resource').annotate({
                  description: 'Type is resource.',
                  jsonSchemaExamples: ['resource'],
                }),
              ),
            }),
          ),
        }),
      ),
      ownerAccount: Schema.Struct({
        data: Schema.optionalKey(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID of the account.' }),
            ),
            type: Schema.optionalKey(
              Schema.Literal('account').annotate({
                description: 'Type is account.',
                jsonSchemaExamples: ['account'],
              }),
            ),
          }),
        ),
      }),
    }).annotate({
      description: 'Home resource and owner account relationship data for the user. ',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of object being returned. Always "user"',
      jsonSchemaExamples: ['user'],
    }),
  ),
})
  .annotate({ description: 'Object contains user properties.' })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const AccountResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AccountSchema),
  included: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({
      description:
        'Array can contain objects specified in include param of the get call e.g User object',
    }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  ),
}).annotate({ identifier: 'AccountResponse' })

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const EmailListAttributesSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created datetime' }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Recipient emails in the email list' }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Modified datetime' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Short title for email list' })),
})
  .annotate({
    description: 'Information for the email list, including its short title and recipient emails',
  })
  .annotate({ identifier: 'EmailListAttributes' })

export type EmailListAttributes = Schema.Schema.Type<typeof EmailListAttributesSchema>

export const RelationshipDataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID number of related record' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Kind of record' })),
})
  .annotate({ description: 'Identifying info for related record' })
  .annotate({ identifier: 'RelationshipData' })

export type RelationshipData = Schema.Schema.Type<typeof RelationshipDataSchema>

export const EmailListOwnerUserSchema = Schema.Struct({
  data: Schema.optionalKey(RelationshipDataSchema),
})
  .annotate({ description: 'Information for user who owns the email list' })
  .annotate({ identifier: 'EmailListOwnerUser' })

export type EmailListOwnerUser = Schema.Schema.Type<typeof EmailListOwnerUserSchema>

export const EmailListRelationshipsSchema = Schema.Struct({
  ownerUser: Schema.optionalKey(EmailListOwnerUserSchema),
})
  .annotate({ description: 'Related record summary info' })
  .annotate({ identifier: 'EmailListRelationships' })

export type EmailListRelationships = Schema.Schema.Type<typeof EmailListRelationshipsSchema>

export const EmailListSchema = Schema.Struct({
  attributes: Schema.optionalKey(EmailListAttributesSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the email list' }),
  ),
  relationships: Schema.optionalKey(EmailListRelationshipsSchema),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of record. "emailList"' })),
})
  .annotate({ description: 'A single email group list' })
  .annotate({ identifier: 'EmailList' })

export type EmailList = Schema.Schema.Type<typeof EmailListSchema>

export const EmailListCollectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(EmailListSchema)),
  included: Schema.optionalKey(Schema.Array(UserSchema)),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Http status of response' }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
})
  .annotate({ description: 'Response object for list of email lists' })
  .annotate({ identifier: 'EmailListCollectionResponse' })

export type EmailListCollectionResponse = Schema.Schema.Type<
  typeof EmailListCollectionResponseSchema
>

export const EmailListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(EmailListSchema),
  included: Schema.optionalKey(Schema.Array(UserSchema)),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Http Status code',
      jsonSchemaExamples: [200],
    }),
  ),
})
  .annotate({ description: 'Response object for a single email list.' })
  .annotate({ identifier: 'EmailListResponse' })

export type EmailListResponse = Schema.Schema.Type<typeof EmailListResponseSchema>

export const EmptyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] })),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response. ',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({ identifier: 'EmptyResponse' })

export type EmptyResponse = Schema.Schema.Type<typeof EmptyResponseSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specific internal error string.',
      jsonSchemaExamples: ['<_ERROR_CODE>'],
    }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'human-readable explanation specific to this occurrence of the problem.',
      jsonSchemaExamples: ['<_DETAIL>'],
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Meta object containing non-standard meta-information about the error.',
      jsonSchemaExamples: ['<_META_OBJECT>'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable summary of the problem.',
      jsonSchemaExamples: ['<_TITLE>'],
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FormFieldSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the form field. ',
      jsonSchemaExamples: [1185],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label of the field.',
      jsonSchemaExamples: ['Your Name'],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order that field appears on the form, starting from 0',
      jsonSchemaExamples: [0],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Secondary description of field.',
          jsonSchemaExamples: [null],
        }),
      ),
      isRequired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether this field must be completed before form can be submitted',
          jsonSchemaExamples: [false],
        }),
      ),
      senderEmail: Schema.optionalKey(Schema.Boolean),
      useAsFolderName: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to place submitted files into a subfolder named the contents of this field. Only takes effect when the `fileDropCreateFolders` parameter on the receive folder is `true`. `isRequired` must be set to `true` if this setting is `true`.',
          jsonSchemaExamples: [false],
        }),
      ),
      width: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description: 'How much of the available width the field should occupy',
          jsonSchemaExamples: [0.5],
        }),
      ),
    }).annotate({ description: 'Advanced field settings' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['email', 'textarea', 'name', 'text']).annotate({ description: 'Field type' }),
  ),
}).annotate({ identifier: 'FormField' })

export type FormField = Schema.Schema.Type<typeof FormFieldSchema>

export const FormAttributesSchema = Schema.Struct({
  cssStyles: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CSS Styles of the form.',
      jsonSchemaExamples: [
        '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
      ],
    }),
  ),
  elements: Schema.optionalKey(
    Schema.Array(FormFieldSchema).annotate({
      description: 'Array of form fields defined for the form',
      jsonSchemaExamples: [
        [
          {
            id: 234,
            name: 'Project ID',
            order: 0,
            settings: { description: null, isRequired: false, useAsFolderName: false, width: 1 },
            type: 'name',
          },
          {
            id: 235,
            name: 'Your Email',
            order: 1,
            setings: {
              description: 'Enter your email from the registration system',
              isRequired: true,
              senderEmail: true,
              useAsFolderName: true,
              width: 1,
            },
            type: 'email',
          },
          {
            id: 236,
            name: 'Upload Area',
            order: 2,
            settings: { fileTypes: null },
            type: 'upload_area',
          },
        ],
      ],
    }),
  ),
  formDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text that appears at the top of a receive form',
      jsonSchemaExamples: ['Upload your photos to us'],
    }),
  ),
  submitButtonText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text that appears on the submit button for the form',
      jsonSchemaExamples: ['Send Files'],
    }),
  ),
  successMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message displayed to submitter after files are uploaded',
      jsonSchemaExamples: ['Your files were uploaded'],
    }),
  ),
})
  .annotate({ description: "Attributes of the form including it's included fields and css styles" })
  .annotate({ identifier: 'FormAttributes' })

export type FormAttributes = Schema.Schema.Type<typeof FormAttributesSchema>

export const FormSchema = Schema.Struct({
  attributes: Schema.optionalKey(FormAttributesSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the form.',
      jsonSchemaExamples: [823752],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      share: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of the share. ',
                  jsonSchemaExamples: [22],
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('share').annotate({
                  description: 'Type is share. ',
                  jsonSchemaExamples: ['share'],
                }),
              ),
            }),
          ),
        }),
      ),
    }).annotate({ description: 'Share relationship data of the form. ' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type is "form".', jsonSchemaExamples: ['form'] }),
  ),
})
  .annotate({ description: 'Regular form object.' })
  .annotate({ identifier: 'Form' })

export type Form = Schema.Schema.Type<typeof FormSchema>

export const FormEntryFieldSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Field name', jsonSchemaExamples: ['Email Adress'] }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Field order in the form',
      jsonSchemaExamples: [1],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Field value',
      jsonSchemaExamples: ['example@example.com'],
    }),
  ),
})
  .annotate({ description: 'Attributes of the form including its included fields and css styles' })
  .annotate({ identifier: 'FormEntryField' })

export type FormEntryField = Schema.Schema.Type<typeof FormEntryFieldSchema>

export const FormEntrySchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      created: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Timestamp of the submission',
          jsonSchemaExamples: ['2019-09-19T18:00:00Z'],
        }),
      ),
      fields: Schema.optionalKey(Schema.Array(FormEntryFieldSchema)),
      modified: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'Timestamp of the field modified date',
          jsonSchemaExamples: ['2019-09-20T18:00:00Z'],
        }),
      ),
      paths: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Full paths to files associated with the form submission',
          jsonSchemaExamples: [['/image1.jpg', '/image2.jpg', '/image3.jpg']],
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['pending', 'completed']).annotate({
          description: 'Form entry status',
          jsonSchemaExamples: ['completed'],
        }),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Form entry id', jsonSchemaExamples: [12345] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of item. "formEntry"',
      jsonSchemaExamples: ['formEntry'],
    }),
  ),
})
  .annotate({ description: 'Contains the data submitted for a form.' })
  .annotate({ identifier: 'FormEntry' })

export type FormEntry = Schema.Schema.Type<typeof FormEntrySchema>

export const FormEntryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(FormEntrySchema).annotate({ description: 'Object submissions data for form.' }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response. ',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of returned results. ',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total results found. ',
      jsonSchemaExamples: [2],
    }),
  ),
})
  .annotate({
    description: 'Response object of the form data.',
    jsonSchemaExamples: [
      {
        data: [
          {
            attributes: {
              created: '2020-09-15T05:36:41-07:00',
              fields: [{ name: 'Email Address', order: 1, value: 'test451@example.com' }],
              modified: '2020-09-16T05:36:44-07:00',
              paths: ['/example/test451@example.com/1.csv', '/example/test451@example.com/2.csv'],
              status: 'completed',
            },
            id: 320721,
            type: 'formEntry',
          },
          {
            attributes: {
              created: '2020-09-16T05:36:41-07:00',
              fields: [{ name: 'Email Address', order: 1, value: 'test455@example.com' }],
              modified: '2020-09-17T05:36:44-07:00',
              paths: ['/example/test455@example.com/1.csv', '/example/test455@example.com/2.csv'],
              status: 'completed',
            },
            id: 32021,
            type: 'formEntry',
          },
        ],
        responseStatus: 200,
        returnedResults: 2,
        totalResults: 2,
      },
    ],
  })
  .annotate({ identifier: 'FormEntryResponse' })

export type FormEntryResponse = Schema.Schema.Type<typeof FormEntryResponseSchema>

export const FormFieldUploadAreaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the form field. ',
      jsonSchemaExamples: [1103],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label of the field (not used).',
      jsonSchemaExamples: ['Upload Area'],
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Order that field appears on the form, starting from 0',
      jsonSchemaExamples: [0],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      fileTypes: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'File types that can be uploaded. Comma-delimited string of MIME file types.',
          jsonSchemaExamples: [null],
        }),
      ),
    }).annotate({ description: 'Advanced field settings' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('upload_area').annotate({ description: 'Type is upload_area.' }),
  ),
}).annotate({ identifier: 'FormFieldUploadArea' })

export type FormFieldUploadArea = Schema.Schema.Type<typeof FormFieldUploadAreaSchema>

export const ShareMessageSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Share invitation message text.',
      jsonSchemaExamples: ['You have files available for download.'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of message creation.',
      jsonSchemaExamples: ['2017-01-26T18:10:47Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Message id.',
      jsonSchemaExamples: [397584],
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of message modification.',
      jsonSchemaExamples: ['2017-01-28T13:10:47Z'],
    }),
  ),
  shareId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of associated share',
      jsonSchemaExamples: [3544253],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Share invitation message subject.',
      jsonSchemaExamples: ['Files available for download'],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID who generated share invite',
      jsonSchemaExamples: [119394],
    }),
  ),
}).annotate({ identifier: 'ShareMessage' })

export type ShareMessage = Schema.Schema.Type<typeof ShareMessageSchema>

export const ShareRecipientSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of adding recipient to the share.',
      jsonSchemaExamples: ['2017-01-26T18:10:47Z'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Recipient email address.',
      jsonSchemaExamples: ['recipient@example.com'],
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share hash.', jsonSchemaExamples: ['fseowxan'] }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the recipient.',
      jsonSchemaExamples: [2],
    }),
  ),
  received: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description:
        'Set to true if recipient has accessed the share. Note this is set to true when the recipient clicks the link to access the share; not when they download a file.',
      jsonSchemaExamples: [false],
    }),
  ),
  sent: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'Set to true if invite email was sent; false otherwise.',
      jsonSchemaExamples: [true],
    }),
  ),
  shareId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the share that the recipoient belongs to.',
      jsonSchemaExamples: [23],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['owner', 'direct']).annotate({
      description: 'Type of the recipient.',
      jsonSchemaExamples: ['owner'],
    }),
  ),
}).annotate({ identifier: 'ShareRecipient' })

export type ShareRecipient = Schema.Schema.Type<typeof ShareRecipientSchema>

export const ShareAttributesSchema = Schema.Struct({
  accessDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the share access rights.',
      jsonSchemaExamples: ['Download only'],
    }),
  ),
  accessMode: Schema.optionalKey(AccessModeSchema),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of share creation.',
      jsonSchemaExamples: ['2017-01-28T13:10:47Z'],
    }),
  ),
  embed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if share can be embedded.',
      jsonSchemaExamples: [false],
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expiration date of the share.',
      jsonSchemaExamples: [null],
    }),
  ),
  expired: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'True if the share has expired.',
      jsonSchemaExamples: [false],
    }),
  ),
  fileDropCreateFolders: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description:
        'Flag to show if separate folders should be created for each file upload to receive folder.',
      jsonSchemaExamples: [false],
    }),
  ),
  formId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the form.' }),
  ),
  hasNotification: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'True if share has notification.',
      jsonSchemaExamples: [false],
    }),
  ),
  hasPassword: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'True if the share has password.',
      jsonSchemaExamples: [false],
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share hash.', jsonSchemaExamples: ['hd1e-3erufo72'] }),
  ),
  inherited: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'True if share inherited from parent folder.',
      jsonSchemaExamples: [false],
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(ShareMessageSchema).annotate({ description: 'Array of invitation messages.' }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Timestamp of share modification. Can be `null` if it wasn't modified.",
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Share name.', jsonSchemaExamples: ['Example Folder'] }),
  ),
  ownerHash: Schema.optionalKey(
    Schema.String.annotate({
      description: "Share owner's hash.",
      jsonSchemaExamples: ['hd1e-3erufo72-fsxak999'],
    }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Path to the shared resource in your account.',
      jsonSchemaExamples: [['/Example Folder']],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'True if the share has a public url.',
      jsonSchemaExamples: [true],
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(ShareRecipientSchema).annotate({
      description: 'Array of recipients.',
      jsonSchemaExamples: [
        [
          {
            created: '2017-04-21T10:53:47Z',
            email: 'recipient@example.com',
            hash: 'fseowxan',
            id: 2,
            received: false,
            sent: true,
            shareId: 23,
            type: 'direct',
          },
        ],
      ],
    }),
  ),
  requireEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if share requires email to access.',
      jsonSchemaExamples: [true],
    }),
  ),
  resent: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Invitations resent date. Can be `null` if resent never happened.',
      jsonSchemaExamples: [null],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Share activity status. Can be active (1) or deactivated (0).',
      jsonSchemaExamples: [1],
    }),
  ),
  trackingStatus: Schema.optionalKey(
    Schema.Literals(['complete', 'incomplete', 'pending']).annotate({
      description:
        "Checks recipient received status and returns whether it's been received (`complete`,) partial received (`incomplete`,) or not received yet (`pending`.)",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['shared_folder', 'send', 'receive']).annotate({
      description: 'Type of share.',
      jsonSchemaExamples: ['shared_folder'],
    }),
  ),
})
  .annotate({
    description: 'Attributes of the share including the name, path and share recipients. ',
  })
  .annotate({ identifier: 'ShareAttributes' })

export type ShareAttributes = Schema.Schema.Type<typeof ShareAttributesSchema>

export const ShareSchema = Schema.Struct({
  attributes: Schema.optionalKey(ShareAttributesSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the share.',
      jsonSchemaExamples: [655621],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'ID of the message.',
                    jsonSchemaExamples: [21],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('message').annotate({
                    description: 'Type is message. ',
                    jsonSchemaExamples: ['message'],
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
      notifications: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'ID of the notification. ',
                    jsonSchemaExamples: [9],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('notification').annotate({
                    description: 'Type is notification. ',
                    jsonSchemaExamples: ['notification'],
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
      owner: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of the owner.',
                  jsonSchemaExamples: [12345],
                }),
              ),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'Type is user.' })),
            }),
          ),
        }),
      ),
      resources: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description: 'ID of the shared resource.',
                      jsonSchemaExamples: [12345],
                    }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('resource').annotate({
                    description: 'Type is resource. ',
                    jsonSchemaExamples: ['resource'],
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    }).annotate({
      description: 'Message, owner, resource, and notification relationships of the share. ',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('share').annotate({
      description: 'Type of the share. ',
      jsonSchemaExamples: ['share'],
    }),
  ),
})
  .annotate({ description: 'Object contains share properties.' })
  .annotate({ identifier: 'Share' })

export type Share = Schema.Schema.Type<typeof ShareSchema>

export const FormResponseSchema = Schema.Struct({
  data: Schema.optionalKey(FormSchema),
  included: Schema.optionalKey(Schema.Array(ShareSchema)),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response. ',
      jsonSchemaExamples: [200],
    }),
  ),
})
  .annotate({ description: 'Response object for forms.' })
  .annotate({ identifier: 'FormResponse' })

export type FormResponse = Schema.Schema.Type<typeof FormResponseSchema>

export const NotificationRecipientSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of adding notification recipient.',
      jsonSchemaExamples: ['2011-03-21T00:18:56Z'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Recipient email.',
      jsonSchemaExamples: ['exampleuser@example.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the recipient.',
      jsonSchemaExamples: [2],
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of notification recipient modification.',
      jsonSchemaExamples: ['2011-03-21T00:18:56Z'],
    }),
  ),
  notificationId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the notification that the recipient belongs to.',
      jsonSchemaExamples: [23],
    }),
  ),
}).annotate({ identifier: 'NotificationRecipient' })

export type NotificationRecipient = Schema.Schema.Type<typeof NotificationRecipientSchema>

export const NotificationAttributesSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['upload', 'download', 'delete', 'all']).annotate({
      description: 'Action that triggers notification.',
      jsonSchemaExamples: ['all'],
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of notifiction creation.',
      jsonSchemaExamples: ['2011-03-21T00:18:56Z'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom message that will be sent to the notification recipients.',
      jsonSchemaExamples: [null],
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of notification modification.',
      jsonSchemaExamples: ['2011-03-21T00:18:56Z'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the item that the notification is set on.',
      jsonSchemaExamples: ['examplefolder'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the item that the notification is set on.',
      jsonSchemaExamples: ['/examplefolder'],
    }),
  ),
  readableDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable description of the notification.',
      jsonSchemaExamples: ["anybody changes, downloads or deletes '/examplefile.jpg'"],
    }),
  ),
  readableDescriptionWithoutPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable description of the notification without item path.',
      jsonSchemaExamples: ['anybody changes or downloads this file'],
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(NotificationRecipientSchema).annotate({ description: 'Notification recipients.' }),
  ),
  sendEmail: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'Whether or not an email will send when the notification is triggered.',
      jsonSchemaExamples: [true],
    }),
  ),
  shareId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the share that the notification belogns to.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'file',
      'folder',
      'shared_folder',
      'send_receipt',
      'share_receipt',
      'file_drop',
    ]).annotate({
      description: 'Type of the resource the notification is attached to. ',
      jsonSchemaExamples: ['folder'],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the user that the notification belongs to.',
      jsonSchemaExamples: [2],
    }),
  ),
  usernames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Detail on which users can trigger the notification.',
      jsonSchemaExamples: [['notice_user_all']],
    }),
  ),
})
  .annotate({
    description: 'Attributes for the notification including the path, recipients, and share data. ',
  })
  .annotate({ identifier: 'NotificationAttributes' })

export type NotificationAttributes = Schema.Schema.Type<typeof NotificationAttributesSchema>

export const NotificationSchema = Schema.Struct({
  attributes: Schema.optionalKey(NotificationAttributesSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      ownerUser: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12345] }),
              ),
              type: Schema.optionalKey(
                Schema.Literal('user').annotate({ jsonSchemaExamples: ['user'] }),
              ),
            }),
          ),
        }),
      ),
      resource: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ jsonSchemaExamples: [2345] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['resource'] }),
              ),
            }),
          ),
        }),
      ),
      share: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [2] }),
              ),
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['share'] })),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['notification'] })),
})
  .annotate({ description: 'Object containing notification properties.' })
  .annotate({ identifier: 'Notification' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const ResourceAttributesSchema = Schema.Struct({
  accessedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date-time of the time when resource was accessed.',
      jsonSchemaExamples: ['2011-03-21T00:18:56-07:00'],
    }),
  ),
  accessedTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UNIX timestamp of last access',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date-time of resource creation.',
      jsonSchemaExamples: ['2011-03-21T00:18:56-07:00'],
    }),
  ),
  createdBy: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of the creator.',
      jsonSchemaExamples: ['exampleuser'],
    }),
  ),
  createdTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UNIX timestamp of resource creation',
    }),
  ),
  extension: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource extension. Property exists only if resource `type` is file.',
    }),
  ),
  fileCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of files within folder. null if resource type is a file.',
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique hash of the resource.',
      jsonSchemaExamples: ['ec4aa9a91be282666a165899a14f29b1'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource name, e.g. the name of the file or folder.',
      jsonSchemaExamples: ['examplefolder'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full path to the resource.',
      jsonSchemaExamples: ['/examplefolder'],
    }),
  ),
  previewable: Schema.optionalKey(
    Schema.Literals([true, false]).annotate({
      description: 'Can resource be previewed. Property equals `null` if resource `type` is dir.',
      jsonSchemaExamples: [true],
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Resource size in bytes', jsonSchemaExamples: [0] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['file', 'dir']).annotate({ description: 'Type of the resource.' }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date-time of resource modification.',
      jsonSchemaExamples: ['2011-03-21T00:18:56-07:00'],
    }),
  ),
  updatedTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UNIX timestamp of resource modification',
    }),
  ),
  uploadDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp of resource upload.',
      jsonSchemaExamples: ['2011-03-21T00:18:56-07:00'],
    }),
  ),
})
  .annotate({ description: 'Attributes of resource' })
  .annotate({ identifier: 'ResourceAttributes' })

export type ResourceAttributes = Schema.Schema.Type<typeof ResourceAttributesSchema>

export const ResourceSchema = Schema.Struct({
  attributes: Schema.optionalKey(ResourceAttributesSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      directFile: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [2] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['directFile'] }),
              ),
            }),
          ),
        }),
      ),
      notifications: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [2] }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['notification'] }),
                ),
              }),
            ),
          }),
        ),
      ),
      parentResource: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ jsonSchemaExamples: [2] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['resource'] }),
              ),
            }),
          ),
        }),
      ),
      share: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [2345] }),
              ),
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['share'] })),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('resource').annotate({
      description: 'Type of item. "resource"',
      jsonSchemaExamples: ['resource'],
    }),
  ),
})
  .annotate({ description: 'All properties of the resource.' })
  .annotate({ identifier: 'Resource' })

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const NotificationCollectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(NotificationSchema)),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([ShareSchema, UserSchema, ResourceSchema])),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of returned results.',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total results found. ',
      jsonSchemaExamples: [2],
    }),
  ),
})
  .annotate({ description: 'Response object for notifications collection.' })
  .annotate({ identifier: 'NotificationCollectionResponse' })

export type NotificationCollectionResponse = Schema.Schema.Type<
  typeof NotificationCollectionResponseSchema
>

export const NotificationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(NotificationSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([ShareSchema, UserSchema, ResourceSchema])),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
})
  .annotate({ description: 'Response object for notifications.' })
  .annotate({ identifier: 'NotificationResponse' })

export type NotificationResponse = Schema.Schema.Type<typeof NotificationResponseSchema>

export const PreviewFileSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      image: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Binary image content, base64 encoded.',
          jsonSchemaExamples: ['iVBORw0KGgoAAAANSUhEUgAAACIAAAAoCAYAAACb3CikAAAABGdBTUEAALGPC'],
        }),
      ),
      imageHash: Schema.optionalKey(
        Schema.String.annotate({
          description: 'hash of the image.',
          jsonSchemaExamples: ['6afaa3ef4056dc602ccfc69ab52d6f40'],
        }),
      ),
      pageCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Amount of pages available in the file. Used only for multipage documents.',
          jsonSchemaExamples: [10],
        }),
      ),
      size: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Size of the image in bytes.', jsonSchemaExamples: [2186] }),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['preview'] })),
})
  .annotate({ description: 'Object with preview image properties.' })
  .annotate({ identifier: 'PreviewFile' })

export type PreviewFile = Schema.Schema.Type<typeof PreviewFileSchema>

export const PreviewFileResponseSchema = Schema.Struct({
  data: Schema.optionalKey(PreviewFileSchema),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP Status Code',
      jsonSchemaExamples: [200],
    }),
  ),
})
  .annotate({ description: 'Response object for preview file' })
  .annotate({ identifier: 'PreviewFileResponse' })

export type PreviewFileResponse = Schema.Schema.Type<typeof PreviewFileResponseSchema>

export const ResourceCollectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ResourceSchema)),
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
    ),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of returned results.',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of results found.',
      jsonSchemaExamples: [2],
    }),
  ),
})
  .annotate({ description: 'Response object for collection of resources.' })
  .annotate({ identifier: 'ResourceCollectionResponse' })

export type ResourceCollectionResponse = Schema.Schema.Type<typeof ResourceCollectionResponseSchema>

export const ResourceCopyMoveSchema = Schema.Struct({
  data: Schema.optionalKey(ResourceSchema),
  meta: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Meta object containing non-standard meta-information about the operation.',
      jsonSchemaExamples: [{ id: 2321 }],
    }),
  ),
})
  .annotate({ description: 'Resource which was successfully copied or moved.' })
  .annotate({ identifier: 'ResourceCopyMove' })

export type ResourceCopyMove = Schema.Schema.Type<typeof ResourceCopyMoveSchema>

export const ResourceDeleteSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  meta: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Meta object containing non-standard meta-information about the delete operation.',
      jsonSchemaExamples: [{ id: 2321 }],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('resource').annotate({
      description: 'Type of item. "resource"',
      jsonSchemaExamples: ['resource'],
    }),
  ),
})
  .annotate({ description: 'All properties of the resource delete object' })
  .annotate({ identifier: 'ResourceDelete' })

export type ResourceDelete = Schema.Schema.Type<typeof ResourceDeleteSchema>

export const ResourceMultiResponseSchema = Schema.Struct({
  responses: Schema.optionalKey(Schema.Array(Schema.Union([ResourceDeleteSchema, ErrorSchema]))),
}).annotate({ identifier: 'ResourceMultiResponse' })

export type ResourceMultiResponse = Schema.Schema.Type<typeof ResourceMultiResponseSchema>

export const ResourceResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ResourceSchema),
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
    ),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response. ',
      jsonSchemaExamples: [200],
    }),
  ),
})
  .annotate({ description: 'Response object for resources.' })
  .annotate({ identifier: 'ResourceResponse' })

export type ResourceResponse = Schema.Schema.Type<typeof ResourceResponseSchema>

export const SSHKeyAttributesSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date-time the SSH Key was created.' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Key Fingerprint. The fingerprint can be used to identify and keep track of the key without exposing the actual credential. ',
    }),
  ),
  lastLogin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date-time the SSH Key was last used to access ExaVault. ' }),
  ),
}).annotate({ identifier: 'SSHKeyAttributes' })

export type SSHKeyAttributes = Schema.Schema.Type<typeof SSHKeyAttributesSchema>

export const SSHKeySchema = Schema.Struct({
  attributes: Schema.optionalKey(SSHKeyAttributesSchema),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the key.',
      jsonSchemaExamples: [655621],
    }),
  ),
  relationships: Schema.optionalKey(
    Schema.Struct({
      ownerUser: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              type: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('sshKey').annotate({
      description: 'Type of the object. ',
      jsonSchemaExamples: ['sshKey'],
    }),
  ),
})
  .annotate({ description: 'Object representing an SSH Key associated with a user.' })
  .annotate({ identifier: 'SSHKey' })

export type SSHKey = Schema.Schema.Type<typeof SSHKeySchema>

export const SSHKeyCollectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SSHKeySchema)),
  included: Schema.optionalKey(Schema.Array(UserSchema)),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of returned results.',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total results found. ',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ identifier: 'SSHKeyCollectionResponse' })

export type SSHKeyCollectionResponse = Schema.Schema.Type<typeof SSHKeyCollectionResponseSchema>

export const SSHKeyResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SSHKeySchema),
  included: Schema.optionalKey(Schema.Array(UserSchema)),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
    }),
  ),
}).annotate({ identifier: 'SSHKeyResponse' })

export type SSHKeyResponse = Schema.Schema.Type<typeof SSHKeyResponseSchema>

export const SessionActivityEntrySchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      bytesTransferred: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ jsonSchemaExamples: [10815676] }),
      ),
      created: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2019-10-18T06:48:40Z'] }),
      ),
      duration: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
      ),
      fileName: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['/test2/Cassandra2020The20Definitive20Guide.2030947496.pdf'],
        }),
      ),
      fileSource: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      ipAddress: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['185.223.113.224'] }),
      ),
      operation: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PASS'] })),
      protocol: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['web'] })),
      sessionId: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['5da9b4a8bd961dfa0a56fa0dc15aaffe57069271b389e'],
        }),
      ),
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['-'] })),
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ykravchuk'] })),
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [12345] }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('sessionActivity').annotate({ jsonSchemaExamples: ['sessionActivity'] }),
  ),
})
  .annotate({ description: 'Single entry of session activity' })
  .annotate({ identifier: 'SessionActivityEntry' })

export type SessionActivityEntry = Schema.Schema.Type<typeof SessionActivityEntrySchema>

export const SessionActivityResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SessionActivityEntrySchema)),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
})
  .annotate({ description: 'Session activity list response' })
  .annotate({ identifier: 'SessionActivityResponse' })

export type SessionActivityResponse = Schema.Schema.Type<typeof SessionActivityResponseSchema>

export const ShareCollectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ShareSchema)),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([UserSchema, NotificationSchema, ResourceSchema])),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of returned results.',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total results found. ',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ identifier: 'ShareCollectionResponse' })

export type ShareCollectionResponse = Schema.Schema.Type<typeof ShareCollectionResponseSchema>

export const ShareRecipientsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: [['test+3@example.com', 'test+4@example.com']] }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({ identifier: 'ShareRecipientsResponse' })

export type ShareRecipientsResponse = Schema.Schema.Type<typeof ShareRecipientsResponseSchema>

export const ShareResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ShareSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([UserSchema, NotificationSchema, ResourceSchema])),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
})
  .annotate({ description: 'Response object for shares.' })
  .annotate({ identifier: 'ShareResponse' })

export type ShareResponse = Schema.Schema.Type<typeof ShareResponseSchema>

export const UserCollectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  included: Schema.optionalKey(Schema.Array(Schema.Union([AccountSchema, ResourceSchema]))),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response. ',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of results returned.',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total results found.',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ identifier: 'UserCollectionResponse' })

export type UserCollectionResponse = Schema.Schema.Type<typeof UserCollectionResponseSchema>

export const UserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  included: Schema.optionalKey(Schema.Array(Schema.Union([AccountSchema, ResourceSchema]))),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http code for the response.',
      jsonSchemaExamples: [200],
    }),
  ),
})
  .annotate({ description: 'Response object for users.' })
  .annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const WebhookTriggersSchema = Schema.Struct({
  resources: Schema.optionalKey(
    Schema.Struct({
      compress: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when resources are compressed into an archive.',
        }),
      ),
      copy: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when resources are copied.',
        }),
      ),
      createFolder: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when a new folder is created.',
        }),
      ),
      delete: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when resources are deleted',
        }),
      ),
      download: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when resources are downloaded.',
        }),
      ),
      extract: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when resources are extracted from an archive.',
        }),
      ),
      move: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Send webhook messages when resources are moved.' }),
      ),
      rename: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when resources are renamed.',
        }),
      ),
      upload: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when resources are uploaded.',
        }),
      ),
    }),
  ),
  shares: Schema.optionalKey(
    Schema.Struct({
      formSubmit: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Send webhook messages when a receive folder form is submitted.',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'WebhookTriggers' })

export type WebhookTriggers = Schema.Schema.Type<typeof WebhookTriggersSchema>

export const WebhookAttributesSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when webhook configuration was added to system.',
      jsonSchemaExamples: ['2021-03-04T22:22:00-08:00'],
    }),
  ),
  endpointUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The endpoint is where the webhook request will be sent.',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  failed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether webhook has been disabled for too many consecutive failures',
    }),
  ),
  modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when webhook configuration was last modified',
      jsonSchemaExamples: ['2021-03-04T22:23:03-08:00'],
    }),
  ),
  responseVersion: Schema.optionalKey(
    Schema.Literals(['v1', 'v2']).annotate({
      description: 'The version of webhook request to send to the endpoint URL',
      jsonSchemaExamples: ['v2'],
    }),
  ),
  triggers: Schema.optionalKey(WebhookTriggersSchema),
  verificationToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token for verifying sender is ExaVault',
      jsonSchemaExamples: ['8df8200f7dee90ba4a41abe39c858c6c'],
    }),
  ),
}).annotate({ identifier: 'WebhookAttributes' })

export type WebhookAttributes = Schema.Schema.Type<typeof WebhookAttributesSchema>

export const WebhookSchema = Schema.Struct({
  attributes: Schema.optionalKey(WebhookAttributesSchema),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  relationships: Schema.optionalKey(
    Schema.Struct({
      ownerAccount: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Account ID',
                  jsonSchemaExamples: [23422],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of thing it is "account"',
                  jsonSchemaExamples: ['account'],
                }),
              ),
            }),
          ),
        }),
      ),
      resource: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of the resource associated with the webhook',
                  jsonSchemaExamples: [134122],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of thing it is. "resource"',
                  jsonSchemaExamples: ['resource'],
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of thing it is. "webhook"',
      jsonSchemaExamples: ['webhook'],
    }),
  ),
}).annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookActivityAttributesV1Schema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID of account' })),
  attemptId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Event - retry identifier' }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date and time of webhook message being generated by system',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({
      accountName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Account master username' }),
      ),
      attempt: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of times the system has attempted to send',
        }),
      ),
      attemptId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Entry - retry identifier' }),
      ),
      event: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of related activity' }),
      ),
      protocol: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of connection used for related activity' }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
        }),
      ),
    }),
  ),
  endpointUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL the message was sent to',
    }),
  ),
  event: Schema.optionalKey(
    Schema.Literals([
      'resources.upload',
      'resources.download',
      'resources.delete',
      'resources.rename',
      'resources.copy',
      'resources.move',
      'resources.compress',
      'resources.extract',
      'resources.createFolder',
      'shares.formSubmit',
    ]).annotate({ description: 'Event type' }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP Address of related activity' }),
  ),
  resend: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this attempt was a re-send of a previous attempt',
    }),
  ),
  resourcePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path of resource that matched webhook' }),
  ),
  response: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body of web response returned by webhook listener' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP Status Code returned by webhook listener',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of related activity' }),
  ),
  webhookFormat: Schema.optionalKey(
    Schema.String.annotate({ description: 'What version of webhook message is being sent `v1`' }),
  ),
  webhookId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique ID of webhook configuration',
    }),
  ),
  webhookPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path that webhook is watching' }),
  ),
}).annotate({ identifier: 'WebhookActivityAttributesV1' })

export type WebhookActivityAttributesV1 = Schema.Schema.Type<
  typeof WebhookActivityAttributesV1Schema
>

export const WebhookActivityAttributesV2Schema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique ID of account' })),
  attemptId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Event - retry identifier' }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date and time of webhook message being generated by system',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({
      accountName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Account master username' }),
      ),
      attemptId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Entry - retry identifier' }),
      ),
      event: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of related activity' }),
      ),
      eventData: Schema.optionalKey(
        Schema.Struct({
          formDetails: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          resources: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                accessedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'Date and time resource was most recently downloaded',
                  }),
                ),
                createdAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time of resource creation' }),
                ),
                createdBy: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Username who originally created resource',
                  }),
                ),
                fileCount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Number of resources contained in this folder. If this is a file, fileCount is null',
                  }),
                ),
                hash: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Resource hash value' }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Resource ID' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name' })),
                path: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Full path to resource' }),
                ),
                previewable: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether the resource can be previewed' }),
                ),
                size: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'Size of resource in bytes',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of resource `file` or `dir`' }),
                ),
                updatedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time resource was most recently changed' }),
                ),
                uploadDate: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date resource was first uploaded' }),
                ),
              }),
            ),
          ),
          share: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                accessDescription: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Human readable description of what visitors are allowed to do with the receive folder',
                  }),
                ),
                accessMode: Schema.optionalKey(AccessModeSchema),
                assets: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of items included in the share',
                  }),
                ),
                created: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and ti' }),
                ),
                embed: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the receive folder can be embedded within a web page',
                  }),
                ),
                expiration: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Date and time when the receive folder will no longer be ',
                  }),
                ),
                expired: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether access to the receive folder has expired',
                  }),
                ),
                fileDropCreateFolders: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether files should be automatically placed in subfolders of the receive folder',
                  }),
                ),
                formId: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'ID of the associated form',
                  }),
                ),
                hasNotification: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether delivery receipts are enabled for this share',
                  }),
                ),
                hasPassword: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the receive folder requires visitors to enter a password',
                  }),
                ),
                hash: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Hash value of the receive' }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unique ID of associated receive folder',
                  }),
                ),
                inherited: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether this share is inherited from a parent fol',
                  }),
                ),
                isPublic: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether visitors can acccess the receive folder without an invitation link',
                  }),
                ),
                messages: Schema.optionalKey(
                  Schema.Array(ShareMessageSchema).annotate({
                    description: 'Invitation messages sent for receive folder',
                  }),
                ),
                modified: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Date and time when the share was last changed' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of receiv' })),
                ownerHash: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Hash value of the user who "owns" the receive fo',
                  }),
                ),
                paths: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'List' }),
                ),
                recipients: Schema.optionalKey(
                  Schema.Array(ShareRecipientSchema).annotate({
                    description: 'List of recipients invited  to the receive folder',
                  }),
                ),
                requireEmail: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether visitors must enter their email addresses to access the receive folder',
                  }),
                ),
                resent: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether invitations to the receive folder have been re-sent to recipients',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '1 if share is active. 0 if not.',
                  }),
                ),
                trackingStatus: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Status of invitations sent for this receive folder',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of share **"receive"**' }),
                ),
              }),
            ),
          ),
          transferStatus: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'For uploads, and downloads, whether the file transferred OK. `success` means the transfer did not have errors',
            }),
          ),
        }),
      ),
      eventTimestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'Date and time event originally took place' }),
      ),
      ipAddress: Schema.optionalKey(
        Schema.String.annotate({ description: 'IP address of related activity' }),
      ),
      protocol: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of connection used for related activity' }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
        }),
      ),
    }),
  ),
  endpointUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL the message was sent to',
    }),
  ),
  event: Schema.optionalKey(
    Schema.Literals([
      'resources.upload',
      'resources.download',
      'resources.delete',
      'resources.rename',
      'resources.copy',
      'resources.move',
      'resources.compress',
      'resources.extract',
      'resources.createFolder',
      'shares.formSubmit',
    ]).annotate({ description: 'Event type' }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP Address of related activity' }),
  ),
  resend: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this attempt was a re-send of a previous attempt',
    }),
  ),
  resourcePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path of resource that matched webhook' }),
  ),
  response: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body of web response returned by webhook listener' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP Status Code returned by webhook listener',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username of related activity' }),
  ),
  webhookFormat: Schema.optionalKey(
    Schema.String.annotate({ description: 'What version of webhook message is being sent `v2`' }),
  ),
  webhookId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique ID of webhook configuration',
    }),
  ),
  webhookPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path that webhook is watching' }),
  ),
}).annotate({ identifier: 'WebhookActivityAttributesV2' })

export type WebhookActivityAttributesV2 = Schema.Schema.Type<
  typeof WebhookActivityAttributesV2Schema
>

export const WebhookActivityEntrySchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = WebhookActivityAttributesV2Schema
        const M1 = Schema.Struct({ webhookFormat: Schema.Literal('WebhookActivityAttributesV2') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = WebhookActivityAttributesV1Schema
        const M1 = Schema.Struct({ webhookFormat: Schema.Literal('WebhookActivityAttributesV1') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [12345] }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('webhookActivity').annotate({ jsonSchemaExamples: ['webhookActivity'] }),
  ),
}).annotate({ identifier: 'WebhookActivityEntry' })

export type WebhookActivityEntry = Schema.Schema.Type<typeof WebhookActivityEntrySchema>

export const WebhookActivityResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(WebhookActivityEntrySchema)),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of results returned. ',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total results found.',
      jsonSchemaExamples: [2],
    }),
  ),
})
  .annotate({ description: 'Session activity list response' })
  .annotate({ identifier: 'WebhookActivityResponse' })

export type WebhookActivityResponse = Schema.Schema.Type<typeof WebhookActivityResponseSchema>

export const WebhookCollectionResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(WebhookSchema)),
  included: Schema.optionalKey(Schema.Array(Schema.Union([AccountSchema, ResourceSchema]))),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response. ',
      jsonSchemaExamples: [200],
    }),
  ),
  returnedResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of results returned.',
      jsonSchemaExamples: [2],
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total results found.',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ identifier: 'WebhookCollectionResponse' })

export type WebhookCollectionResponse = Schema.Schema.Type<typeof WebhookCollectionResponseSchema>

export const WebhookResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(WebhookSchema)),
  included: Schema.optionalKey(Schema.Array(Schema.Union([AccountSchema, ResourceSchema]))),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Http status code of the response. ',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({ identifier: 'WebhookResponse' })

export type WebhookResponse = Schema.Schema.Type<typeof WebhookResponseSchema>

export const AccessTokenParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ApiKeyParamParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            accountOnboarding: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
            ),
            allowedIpRanges: Schema.optionalKey(
              Schema.Struct({
                ipEnd: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['255.255.255.255'] }),
                ),
                ipStart: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['127.0.0.1'] }),
                ),
              }),
            ),
            brandingSettings: Schema.optionalKey(
              Schema.Struct({
                companyName: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [null] }),
                ),
                customEmail: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({ jsonSchemaExamples: ['custom@example.com'] }),
                ),
                logo: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['examplelogo.png'] }),
                ),
                logoExt: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['png'] }),
                ),
                theme: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['default'] }),
                ),
              }),
            ),
            complexPasswords: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            ),
            customSignature: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [null] }),
            ),
            emailContent: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: [
                  "Great news, your new account is ready! For your records, we've listed information you'll use to log in below: FTP Server: [[ftpserver]] Username (Web and FTP access): [[username]] [[setpassword]]",
                ],
              }),
            ),
            emailSubject: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ExaVault File Sharing Account'] }),
            ),
            externalDomain: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            quotaNoticeThreshold: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [90] }),
            ),
            secureOnly: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            ),
            showReferralLinks: Schema.optionalKey(
              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
            ),
          }),
        ),
      ),
    },
  },
}

export const EmailListsExampleExample = {
  summary: 'Regular email list response',
  value: {
    data: [
      {
        attributes: {
          created: '2019-10-10T06:58:07Z',
          emails: ['jdoe@example.com', 'yk@example.com'],
          modified: '2019-10-10T06:58:07Z',
          name: 'My friends',
        },
        id: 1,
        relationships: { owner: { data: { id: 4, type: 'user' } } },
        type: 'emailList',
      },
    ],
    responseStatus: 200,
  },
}
export const EmailListsInludedExampleExample = {
  summary: 'Email list reponse with included',
  value: {
    data: [
      {
        attributes: {
          created: '2019-10-10T06:58:07Z',
          emails: ['jdoe@example.com', 'yk@example.com'],
          modified: '2019-10-10T06:58:07Z',
          name: 'My friends',
        },
        id: 1,
        relationships: { owner: { data: { id: 4, type: 'user' } } },
        type: 'emailList',
      },
    ],
    included: [
      {
        attributes: {
          accessTimestamp: '2019-10-10T06:58:07Z',
          accountId: 5,
          accountName: 'jdoe',
          created: '2019-10-10T06:58:07Z',
          email: 'jdoe@example.com',
          expiration: null,
          firstLogin: false,
          homeDir: '/',
          modified: '2019-10-10T06:58:07Z',
          nickname: 'jdoe',
          onboarding: false,
          permissions: {
            changePassword: true,
            delete: true,
            deleteFormData: true,
            download: true,
            list: true,
            modify: true,
            notification: true,
            share: true,
            upload: true,
            viewFormData: true,
          },
          role: 'admin',
          status: 1,
          timeZone: 'America/Chicago',
          username: 'john',
        },
        id: 4,
        type: 'user',
      },
    ],
    responseStatus: 200,
  },
}
export const FormExtendedResponseExampleExample = {
  summary: 'Form response with relationships',
  value: {
    data: {
      attributes: {
        cssStyles:
          '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n} #ev-widget-form label{\n  width: 100%;\n} #ev-widget-form input, #ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n#ev-widget-form input:focus, #ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
        elements: [
          {
            id: 123,
            name: 'You name',
            order: 1,
            settings: { isRequired: true, senderEmail: false, useAsFolderName: false, width: 1 },
            type: 'name',
          },
          {
            id: 124,
            name: 'Your Email',
            order: 1,
            settings: {
              description: 'Enter your email from the registration system',
              isRequired: true,
              senderEmail: true,
              useAsFolderName: true,
              width: 1,
            },
            type: 'email',
          },
        ],
        formDescription: 'Upload your photos to us',
        submitButtonText: 'Send Files',
        successMessage: 'Your files were uploaded',
      },
      id: 1,
      relationships: { share: { data: { id: 3322, type: 'share' } } },
      type: 'form',
    },
    included: [
      {
        attributes: {
          accessDescription: 'Upload only',
          accessMode: { delete: false, download: false, modify: false, upload: true },
          embed: false,
          expiration: null,
          expired: false,
          hasPassword: false,
          hash: 'hd1e-3erufo72',
          name: 'Shared folder',
          ownerHash: 'hd1e-3erufo72-fsxak999',
          public: true,
        },
        id: 3322,
        type: 'share',
      },
    ],
    responseStatus: 200,
  },
}
export const FormResponseExampleExample = {
  summary: 'Regular form response',
  value: {
    data: {
      attributes: {
        cssStyles:
          '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n} #ev-widget-form label{\n  width: 100%;\n} #ev-widget-form input, #ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n#ev-widget-form input:focus, #ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
        elements: [
          {
            id: 123,
            name: 'You name',
            order: 1,
            settings: { isRequired: true, senderEmail: false, useAsFolderName: false, width: 1 },
            type: 'name',
          },
          {
            id: 124,
            name: 'Your Email',
            order: 1,
            settings: {
              description: 'Enter your email from the registration system',
              isRequired: true,
              senderEmail: true,
              useAsFolderName: true,
              width: 1,
            },
            type: 'email',
          },
        ],
        formDescription: 'Upload your photos to us',
        submitButtonText: 'Send Files',
        successMessage: 'Your files were uploaded',
      },
      id: 1,
      relationships: { share: { data: { id: 3, type: 'share' } } },
      type: 'form',
    },
    responseStatus: 200,
  },
}
export const ShareCollectionResponseExampleExample = {
  summary: 'Regular share collection response',
  value: {
    data: [
      {
        attributes: {
          accessDescription: 'Upload only',
          accessMode: { delete: false, download: false, modify: false, upload: true },
          created: '2017-04-21T10:53:47Z',
          embed: true,
          expiration: null,
          expired: false,
          fileDropCreateFolders: false,
          hasNotification: true,
          hasPassword: false,
          hash: 'sdg1-352',
          inherited: false,
          messages: [
            {
              body: 'You have files available for download.',
              created: '2017-04-21T10:53:47Z',
              id: 23,
              modified: '2017-04-21T10:53:47Z',
              subject: 'Message subject.',
            },
          ],
          modified: '2017-04-21T10:53:47Z',
          name: 'Example Share',
          ownerHash: 'hd1e-3erufo72-fsxak999',
          paths: ['/example share'],
          public: true,
          recipients: [
            {
              created: '2017-04-21T10:53:47Z',
              email: 'recipient@example.com',
              hash: 'fseowxan',
              id: 11,
              received: false,
              sent: true,
              type: 'direct',
            },
          ],
          requireEmail: false,
          resent: null,
          status: 1,
          type: 'shared_folder',
        },
        id: 10,
        relationships: {
          notifications: [
            { id: 14, type: 'notification' },
            { id: 15, type: 'notification' },
          ],
          owner: { id: 12, type: 'user' },
          resource: { id: 13, type: 'resource' },
        },
        type: 'share',
      },
    ],
    responseStatus: 200,
    returnedResults: 2,
    totalResults: 2,
  },
}
export const ShareExtendedCollectionResponseExampleExample = {
  summary: 'Share collection response with relationships',
  value: {
    data: [
      {
        attributes: {
          accessDescription: 'Upload only',
          accessMode: { delete: false, download: false, modify: false, upload: true },
          created: '2017-04-21T10:53:47Z',
          embed: true,
          expiration: null,
          expired: false,
          fileDropCreateFolders: false,
          hasNotification: true,
          hasPassword: false,
          hash: 'sdg1-352',
          inherited: false,
          messages: [
            {
              body: 'You have files available for download.',
              created: '2017-04-21T10:53:47Z',
              id: 23,
              modified: '2017-04-21T10:53:47Z',
              subject: 'Message subject.',
            },
          ],
          modified: '2017-04-21T10:53:47Z',
          name: 'Example Share',
          ownerHash: 'hd1e-3erufo72-fsxak999',
          paths: ['/example share'],
          public: true,
          recipients: [
            {
              created: '2017-04-21T10:53:47Z',
              email: 'recipient@example.com',
              hash: 'fseowxan',
              id: 11,
              received: false,
              sent: true,
              type: 'direct',
            },
          ],
          requireEmail: false,
          resent: null,
          status: 1,
          type: 'shared_folder',
        },
        id: 10,
        relationships: {
          notifications: [
            { id: 14, type: 'notification' },
            { id: 15, type: 'notification' },
          ],
          owner: { id: 12, type: 'user' },
          resources: { id: 13, type: 'resource' },
        },
        type: 'share',
      },
    ],
    included: [
      {
        attributes: {
          accessTimestamp: '2019-09-06T11:40:29Z',
          created: '2019-05-29T20:48:57Z',
          email: 'user@example.com',
          expiration: '2020-04-21T10:53:47Z',
          firstLogin: false,
          homeDir: '/',
          modified: '2019-07-27T01:03:41Z',
          nickname: 'examplenickname',
          onboarding: true,
          permissions: {
            changePassword: true,
            delete: true,
            deleteFormData: true,
            download: true,
            list: true,
            modify: true,
            notification: true,
            share: true,
            upload: true,
            viewFormData: true,
          },
          role: 'master',
          status: 0,
          timeZone: 'UTC',
          username: 'exampleuser',
        },
        id: 12,
        type: 'user',
      },
      {
        attributes: {
          accessedAt: '2019-05-29T20:48:57Z',
          createdAt: '2019-05-29T20:48:57Z',
          extension: null,
          fileCount: 1,
          hash: 'ec4aa9a91be282666a165899a14f29b1',
          name: 'Shared Folder',
          path: '/Shared Folder',
          previewable: false,
          size: 987,
          type: 'folder',
          updatedAt: '2019-05-29T20:48:57Z',
          uploadDate: '2019-05-29T20:48:57Z',
        },
        id: 13,
        type: 'resource',
      },
      {
        attributes: {
          action: 'upload',
          created: '2019-05-29T20:48:57Z',
          message: null,
          name: 'Shared Folder',
          path: '/Shared Folder',
          readableDescription: null,
          readableDescriptionWithoutPath: null,
          recipientEmails: ['recipient@example.com'],
          recipients: [
            {
              created: '2019-05-29T20:48:57Z',
              email: 'recipient@example.com',
              id: 18,
              modified: '2019-05-29T20:48:57Z',
              notificationId: 14,
            },
          ],
          sendEmail: 1,
          type: 'shared_folder',
          updated: '2019-05-29T20:48:57Z',
          usernames: ['notice_user_all'],
        },
        id: 14,
        type: 'notification',
      },
      {
        attributes: {
          action: 'upload',
          created: '2019-05-29T20:48:57Z',
          message: null,
          name: 'Shared Folder2',
          path: '/Shared Folder2',
          readableDescription: null,
          readableDescriptionWithoutPath: null,
          recipientEmails: ['recipient@example.com'],
          recipients: [
            {
              created: '2019-05-29T20:48:57Z',
              email: 'recipient@example.com',
              id: 18,
              modified: '2019-05-29T20:48:57Z',
              notificationId: 14,
            },
          ],
          sendEmail: 1,
          type: 'shared_folder',
          updated: '2019-05-29T20:48:57Z',
          usernames: ['notice_user_all'],
        },
        id: 15,
        type: 'notification',
      },
    ],
    responseStatus: 200,
    returnedResults: 2,
    totalResults: 2,
  },
}
export const ShareExtendedResponseExampleExample = {
  summary: 'Share response with relationships',
  value: {
    data: {
      attributes: {
        accessDescription: 'Upload only',
        accessMode: { delete: false, download: false, modify: false, upload: true },
        created: '2017-04-21T10:53:47Z',
        embed: true,
        expiration: null,
        expired: false,
        fileDropCreateFolders: false,
        hasNotification: true,
        hasPassword: false,
        hash: 'sdg1-352',
        inherited: false,
        messages: [
          {
            body: 'You have files available for download.',
            created: '2017-04-21T10:53:47Z',
            id: 23,
            modified: '2017-04-21T10:53:47Z',
            subject: 'Message subject.',
          },
        ],
        modified: '2017-04-21T10:53:47Z',
        name: 'Example Share',
        ownerHash: 'hd1e-3erufo72-fsxak999',
        paths: ['/example share'],
        public: true,
        recipients: [
          {
            created: '2017-04-21T10:53:47Z',
            email: 'recipient@example.com',
            hash: 'fseowxan',
            id: 11,
            received: false,
            sent: true,
            type: 'direct',
          },
        ],
        requireEmail: false,
        resent: null,
        status: 1,
        type: 'shared_folder',
      },
      id: 10,
      relationships: {
        notifications: [
          { id: 14, type: 'notification' },
          { id: 15, type: 'notification' },
        ],
        owner: { id: 12, type: 'user' },
        resources: { id: 13, type: 'resource' },
      },
      type: 'share',
    },
    included: [
      {
        attributes: {
          accessTimestamp: '2019-09-06T11:40:29Z',
          created: '2019-05-29T20:48:57Z',
          email: 'user@example.com',
          expiration: '2020-04-21T10:53:47Z',
          firstLogin: false,
          homeDir: '/',
          modified: '2019-07-27T01:03:41Z',
          nickname: 'examplenickname',
          onboarding: true,
          permissions: {
            changePassword: true,
            delete: true,
            deleteFormData: true,
            download: true,
            list: true,
            modify: true,
            notification: true,
            share: true,
            upload: true,
            viewFormData: true,
          },
          role: 'master',
          status: 0,
          timeZone: 'UTC',
          username: 'exampleuser',
        },
        id: 12,
        type: 'user',
      },
      {
        attributes: {
          accessedAt: '2019-05-29T20:48:57Z',
          createdAt: '2019-05-29T20:48:57Z',
          extension: null,
          fileCount: 1,
          hash: 'ec4aa9a91be282666a165899a14f29b1',
          name: 'Shared Folder',
          path: '/Shared Folder',
          previewable: false,
          size: 987,
          type: 'folder',
          updatedAt: '2019-05-29T20:48:57Z',
          uploadDate: '2019-05-29T20:48:57Z',
        },
        id: 13,
        type: 'resource',
      },
      {
        attributes: {
          action: 'upload',
          created: '2019-05-29T20:48:57Z',
          message: null,
          name: 'Shared Folder',
          path: '/Shared Folder',
          readableDescription: null,
          readableDescriptionWithoutPath: null,
          recipientEmails: ['recipient@example.com'],
          recipients: [
            {
              created: '2019-05-29T20:48:57Z',
              email: 'recipient@example.com',
              id: 18,
              modified: '2019-05-29T20:48:57Z',
              notificationId: 14,
            },
          ],
          sendEmail: 1,
          type: 'shared_folder',
          updated: '2019-05-29T20:48:57Z',
          usernames: ['notice_user_all'],
        },
        id: 14,
        type: 'notification',
      },
      {
        attributes: {
          action: 'upload',
          created: '2019-05-29T20:48:57Z',
          message: null,
          name: 'Shared Folder2',
          path: '/Shared Folder2',
          readableDescription: null,
          readableDescriptionWithoutPath: null,
          recipientEmails: ['recipient@example.com'],
          recipients: [
            {
              created: '2019-05-29T20:48:57Z',
              email: 'recipient@example.com',
              id: 18,
              modified: '2019-05-29T20:48:57Z',
              notificationId: 14,
            },
          ],
          sendEmail: 1,
          type: 'shared_folder',
          updated: '2019-05-29T20:48:57Z',
          usernames: ['notice_user_all'],
        },
        id: 15,
        type: 'notification',
      },
    ],
    responseStatus: 200,
  },
}
export const ShareResponseExampleExample = {
  summary: 'Regular share response',
  value: {
    data: {
      attributes: {
        accessDescription: 'Upload only',
        accessMode: { delete: false, download: false, modify: false, upload: true },
        created: '2017-04-21T10:53:47Z',
        embed: true,
        expiration: null,
        expired: false,
        fileDropCreateFolders: false,
        hasNotification: true,
        hasPassword: false,
        hash: 'sdg1-352',
        inherited: false,
        messages: [
          {
            body: 'You have files available for download.',
            created: '2017-04-21T10:53:47Z',
            id: 23,
            modified: '2017-04-21T10:53:47Z',
            subject: 'Message subject.',
          },
        ],
        modified: '2017-04-21T10:53:47Z',
        name: 'Example Share',
        ownerHash: 'hd1e-3erufo72-fsxak999',
        paths: ['/example share'],
        public: true,
        recipients: [
          {
            created: '2017-04-21T10:53:47Z',
            email: 'recipient@example.com',
            hash: 'fseowxan',
            id: 11,
            received: false,
            sent: true,
            type: 'direct',
          },
        ],
        requireEmail: false,
        resent: null,
        status: 1,
        type: 'shared_folder',
      },
      id: 10,
      relationships: {
        notifications: [
          { id: 14, type: 'notification' },
          { id: 15, type: 'notification' },
        ],
        owner: { id: 12, type: 'user' },
        resource: { id: 13, type: 'resource' },
      },
      type: 'share',
    },
    responseStatus: 200,
  },
}
