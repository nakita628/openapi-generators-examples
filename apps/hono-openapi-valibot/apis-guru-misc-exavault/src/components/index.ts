import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccessModeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        delete: v.pipe(
          v.boolean(),
          v.description('Whether share allows visitors to delete contents'),
        ),
        download: v.pipe(v.boolean(), v.description('Whether share allows visitors to download')),
        modify: v.pipe(
          v.boolean(),
          v.description('Whether share allows visitors to rename or move contents.'),
        ),
        upload: v.pipe(v.boolean(), v.description('Whether share allows visitors to upload')),
      }),
    ),
    v.description('An object defining what a not-logged-in visitor can do with the share contents'),
  ),
  v.metadata({ ref: 'AccessMode' }),
)

export type AccessMode = v.InferOutput<typeof AccessModeSchema>

export const BrandingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      companyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
      customEmail: v.pipe(
        v.pipe(v.string(), v.email()),
        v.metadata({ examples: ['custom@example.com'] }),
      ),
      logo: v.pipe(v.string(), v.metadata({ examples: ['examplelogo.png'] })),
      logoExt: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
      theme: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
      verifiedDomain: v.string(),
      verifiedDomainId: v.string(),
      verifiedDomainValid: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'BrandingSettings' }),
)

export type BrandingSettings = v.InferOutput<typeof BrandingSettingsSchema>

export const PlanDetailsSchema = v.pipe(
  v.partial(
    v.object({
      apiKeys: v.pipe(v.number(), v.integer()),
      apiTokens: v.pipe(v.number(), v.integer()),
      colorSchema: v.boolean(),
      customDomain: v.boolean(),
      customName: v.boolean(),
      directLinks: v.boolean(),
      ipWhitelist: v.boolean(),
      sharingOptions: v.array(v.string()),
      sshKeys: v.pipe(v.number(), v.integer()),
      storageAddOn: v.pipe(v.number(), v.integer()),
      unlimitedUsers: v.boolean(),
      userExpiration: v.boolean(),
      userImport: v.boolean(),
      webhookOptions: v.partial(
        v.object({
          amount: v.pipe(v.number(), v.integer()),
          includeTriggers: v.string(),
          restrictionTypes: v.array(v.string()),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'PlanDetails' }),
)

export type PlanDetails = v.InferOutput<typeof PlanDetailsSchema>

export const QuotaSchema = v.pipe(
  v.partial(
    v.object({
      bandwidthLimit: v.pipe(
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
        v.description('Total number of bytes that can be transferred per month.'),
      ),
      bandwidthUsed: v.pipe(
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
        v.description('Number of bytes transferred this month.'),
      ),
      diskLimit: v.pipe(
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
          'Amount of disk space that the account has available to it. This may be increased by upgrading to a larger plan.',
        ),
        v.metadata({ examples: [375809638400] }),
      ),
      diskUsed: v.pipe(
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
        v.description('Amount of disk space currently in use.'),
        v.metadata({ examples: [1225352192] }),
      ),
      noticeEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Should a quota warning be sent to the account owner when a threshold level of space utilization is reached?',
        ),
        v.metadata({ examples: [true] }),
      ),
      noticeThreshold: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Treshold that triggers a quota notification. This represents the "percent full" your account must be before the quota notification is generated.',
        ),
        v.metadata({ examples: [80] }),
      ),
      transactionsLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of transactions allowed in a 24-hour period.'),
      ),
      transactionsNoticeEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether an email should be sent to the account owner up to once per day if transaction usage exceeds `transactionsNoticeThreshold` value.',
        ),
      ),
      transactionsNoticeThreshold: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Percent of daily transactions limit that will trigger an email if activity exceeds it.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Quota' }),
)

export type Quota = v.InferOutput<typeof QuotaSchema>

export const AccountAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountName: v.pipe(v.string(), v.description('Name of the account')),
        accountOnboarding: v.pipe(
          v.boolean(),
          v.description(
            'Whether the web application onboarding help is enabled for new users in the account.',
          ),
          v.metadata({ examples: [false] }),
        ),
        allowedIp: v.pipe(
          v.array(v.partial(v.object({ ipEnd: v.string(), ipStart: v.string() }))),
          v.description('Range of IP addresses allowed to access this account.'),
          v.metadata({ examples: [[{ ipEnd: '192.30.24.5', ipStart: '192.30.23.2' }]] }),
        ),
        branding: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Branding flag. Set to `true` if the account has branding functionality enabled.',
          ),
          v.metadata({ examples: [true] }),
        ),
        brandingSettings: BrandingSettingsSchema,
        clientId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('(ExaVault Use Only) Internal ID of the account in CMS.'),
          v.metadata({ examples: [1] }),
        ),
        complexPasswords: v.pipe(
          v.boolean(),
          v.description(
            'Flag to indicate whether the account requires complex passwords. Set to `true` to require complex passwords on all users and shares.',
          ),
          v.metadata({ examples: [false] }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of account creation.'),
          v.metadata({ examples: ['2017-01-12T09:06:21Z'] }),
        ),
        customDomain: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Custom domain flag. Set to `true` if account type allows custom domain functionality.',
          ),
          v.metadata({ examples: [true] }),
        ),
        customSignature: v.pipe(
          v.string(),
          v.description(
            'Custom signature for all account emails users or recipients will receive.',
          ),
          v.metadata({ examples: [null] }),
        ),
        externalDomains: v.pipe(
          v.array(v.string()),
          v.description('Custom domain used to brand this account.'),
          v.metadata({ examples: [[]] }),
        ),
        maxUsers: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Maximum number of users the account can have. This can be increased by contacting ExaVault Support.',
          ),
          v.metadata({ examples: [1000] }),
        ),
        modified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of account modification.'),
          v.metadata({ examples: ['2017-06-03T20:42:05Z'] }),
        ),
        planDetails: PlanDetailsSchema,
        quota: QuotaSchema,
        secureOnly: v.pipe(
          v.boolean(),
          v.description(
            'Flag to indicate whether the account disables connections via insecure protocols (e.g. FTP). Set to `true` to disable all traffic over port 21.',
          ),
          v.metadata({ examples: [false] }),
        ),
        showReferralLinks: v.pipe(
          v.boolean(),
          v.description(
            'Flag to indicate showing of referrals links in the account. Set to `true` to include marketing messages in share invitations.',
          ),
          v.metadata({ examples: [true] }),
        ),
        status: v.pipe(
          v.union([v.literal(1), v.literal(0)]),
          v.description(
            'Account status flag. A one (1) means the account is active; zero (0) means it is suspended.',
          ),
          v.metadata({ examples: [1] }),
        ),
        userCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Current number of users on the account.'),
          v.metadata({ examples: [3] }),
        ),
        welcomeEmailContent: v.pipe(
          v.string(),
          v.description('Content of welcome email each new user will receive.'),
          v.metadata({ examples: ['Welcome to your new account!'] }),
        ),
        welcomeEmailSubject: v.pipe(
          v.string(),
          v.description('Subject of welcome email each new user will receive.'),
          v.metadata({ examples: ['ExaVault File Sharing Account'] }),
        ),
      }),
    ),
    v.description(''),
  ),
  v.metadata({ ref: 'AccountAttributes' }),
)

export type AccountAttributes = v.InferOutput<typeof AccountAttributesSchema>

export const AccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: AccountAttributesSchema,
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Account ID'),
          v.metadata({ examples: [13758] }),
        ),
        relationships: v.partial(
          v.object({
            masterUser: v.partial(
              v.object({
                data: v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('ID of master user for account'),
                    ),
                    type: v.pipe(v.literal('user'), v.metadata({ examples: ['user'] })),
                  }),
                ),
              }),
            ),
          }),
        ),
        type: v.pipe(v.literal('account'), v.description('Type of item. "account"')),
      }),
    ),
    v.description('Object contains all account properties.'),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const UserPermissionsSchema = v.pipe(
  v.object({
    changePassword: v.pipe(v.boolean(), v.description('Change (own) password permission flag')),
    delete: v.pipe(v.boolean(), v.description('Delete permission flag')),
    deleteFormData: v.pipe(
      v.boolean(),
      v.description(
        'Delete form data permission flag. If true, user can remove data that was submitted for a receive folder. This applies only to data submitted in the receive folder form, not the actual files uploaded.',
      ),
    ),
    download: v.pipe(v.boolean(), v.description('Download permission flag')),
    list: v.pipe(v.boolean(), v.description('View folder contents permission flag')),
    modify: v.pipe(v.boolean(), v.description('Modify permission flag')),
    notification: v.pipe(v.boolean(), v.description('Notifications permission flag')),
    share: v.pipe(v.boolean(), v.description('Sharing permission flag')),
    upload: v.pipe(v.boolean(), v.description('Upload permission flag')),
    viewFormData: v.pipe(
      v.boolean(),
      v.description(
        'Access Form Data permission flag. If true, user can view submissions that have been stored for a receive folder. This includes any data submitted in the receive folder form.',
      ),
    ),
  }),
  v.metadata({ ref: 'UserPermissions' }),
)

export type UserPermissions = v.InferOutput<typeof UserPermissionsSchema>

export const UserAttributesSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        accessTimestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp of most recent successful user login.'),
            v.metadata({ examples: ['2011-03-21T00:18:56-07:00'] }),
          ),
        ),
        accountName: v.pipe(
          v.string(),
          v.description('Name of the account this user belongs to.'),
          v.metadata({ examples: ['exampleaccount'] }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of user creation.'),
          v.metadata({ examples: ['2018-07-27T15:43:55-07:00'] }),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email address of the user.'),
            v.metadata({ examples: ['example@exavault.mail'] }),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp of user expiration.'),
            v.metadata({ examples: ['2020-06-30T13:33:30-07:00'] }),
          ),
        ),
        firstLogin: v.optional(
          v.pipe(
            v.boolean(),
            v.description('`true` if the user has logged into the system.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        homePath: v.optional(
          v.pipe(
            v.string(),
            v.description("Path to the user's home folder."),
            v.metadata({ examples: ['/'] }),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('`true` if the user is locked and cannot log in.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        modified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of user modification.'),
          v.metadata({ examples: ['2018-07-29T15:43:55-07:00'] }),
        ),
        nickname: v.pipe(
          v.string(),
          v.description('Nickname of the user.'),
          v.metadata({ examples: ['exampleuser'] }),
        ),
        onboarding: v.pipe(
          v.boolean(),
          v.description(
            'Whether the onboarding help system is enabled for this user. `true` means that additional help popups are displayed in the web application for this user.',
          ),
          v.metadata({ examples: [false] }),
        ),
        permissions: UserPermissionsSchema,
        role: v.pipe(
          v.picklist(['user', 'admin', 'master']),
          v.description("User's access level"),
          v.metadata({ examples: ['user'] }),
        ),
        status: v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Indicates user activity status. `0` means the user is locked and cannot log in. `1` means the user is active and can log in.',
          ),
          v.metadata({ examples: [1] }),
        ),
        timeZone: v.pipe(
          v.string(),
          v.description(
            "User's timezone. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.",
          ),
          v.metadata({ examples: ['America/Chicago'] }),
        ),
        username: v.pipe(
          v.string(),
          v.description('Username of the user.'),
          v.metadata({ examples: ['exampleuser'] }),
        ),
      }),
      v.check((input) => ['homeResource'].every((key) => key in input)),
    ),
    v.description('Attributes of the user including expiration, home directory, and permissions. '),
  ),
  v.metadata({ ref: 'UserAttributes' }),
)

export type UserAttributes = v.InferOutput<typeof UserAttributesSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: UserAttributesSchema,
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ID of the user.'),
          v.metadata({ examples: [655621] }),
        ),
        relationships: v.pipe(
          v.object({
            homeResource: v.optional(
              v.partial(
                v.object({
                  data: v.partial(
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
                        v.description('ID of home directory resource.'),
                      ),
                      type: v.pipe(
                        v.literal('resource'),
                        v.description('Type is resource.'),
                        v.metadata({ examples: ['resource'] }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
            ownerAccount: v.partial(
              v.object({
                data: v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('ID of the account.'),
                    ),
                    type: v.pipe(
                      v.literal('account'),
                      v.description('Type is account.'),
                      v.metadata({ examples: ['account'] }),
                    ),
                  }),
                ),
              }),
            ),
          }),
          v.description('Home resource and owner account relationship data for the user. '),
        ),
        type: v.pipe(
          v.string(),
          v.description('Type of object being returned. Always "user"'),
          v.metadata({ examples: ['user'] }),
        ),
      }),
    ),
    v.description('Object contains user properties.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: AccountSchema,
      included: v.pipe(
        v.array(UserSchema),
        v.description(
          'Array can contain objects specified in include param of the get call e.g User object',
        ),
      ),
      responseStatus: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
    }),
  ),
  v.metadata({ ref: 'AccountResponse' }),
)

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const EmailListAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Created datetime'),
        ),
        emails: v.pipe(v.array(v.string()), v.description('Recipient emails in the email list')),
        modified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Modified datetime'),
        ),
        name: v.pipe(v.string(), v.description('Short title for email list')),
      }),
    ),
    v.description('Information for the email list, including its short title and recipient emails'),
  ),
  v.metadata({ ref: 'EmailListAttributes' }),
)

export type EmailListAttributes = v.InferOutput<typeof EmailListAttributesSchema>

export const RelationshipDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID number of related record')),
        type: v.pipe(v.string(), v.description('Kind of record')),
      }),
    ),
    v.description('Identifying info for related record'),
  ),
  v.metadata({ ref: 'RelationshipData' }),
)

export type RelationshipData = v.InferOutput<typeof RelationshipDataSchema>

export const EmailListOwnerUserSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ data: RelationshipDataSchema })),
    v.description('Information for user who owns the email list'),
  ),
  v.metadata({ ref: 'EmailListOwnerUser' }),
)

export type EmailListOwnerUser = v.InferOutput<typeof EmailListOwnerUserSchema>

export const EmailListRelationshipsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ ownerUser: EmailListOwnerUserSchema })),
    v.description('Related record summary info'),
  ),
  v.metadata({ ref: 'EmailListRelationships' }),
)

export type EmailListRelationships = v.InferOutput<typeof EmailListRelationshipsSchema>

export const EmailListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: EmailListAttributesSchema,
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the email list')),
        relationships: EmailListRelationshipsSchema,
        type: v.pipe(v.string(), v.description('Type of record. "emailList"')),
      }),
    ),
    v.description('A single email group list'),
  ),
  v.metadata({ ref: 'EmailList' }),
)

export type EmailList = v.InferOutput<typeof EmailListSchema>

export const EmailListCollectionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(EmailListSchema),
        included: v.array(UserSchema),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status of response'),
        ),
        returnedResults: v.pipe(v.number(), v.integer(), v.minValue(0)),
        totalResults: v.pipe(v.number(), v.integer(), v.minValue(0)),
      }),
    ),
    v.description('Response object for list of email lists'),
  ),
  v.metadata({ ref: 'EmailListCollectionResponse' }),
)

export type EmailListCollectionResponse = v.InferOutput<typeof EmailListCollectionResponseSchema>

export const EmailListResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: EmailListSchema,
        included: v.array(UserSchema),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Http Status code'),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('Response object for a single email list.'),
  ),
  v.metadata({ ref: 'EmailListResponse' }),
)

export type EmailListResponse = v.InferOutput<typeof EmailListResponseSchema>

export const EmptyResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(v.string()), v.metadata({ examples: [[]] })),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response. '),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.metadata({ ref: 'EmptyResponse' }),
)

export type EmptyResponse = v.InferOutput<typeof EmptyResponseSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description('Specific internal error string.'),
        v.metadata({ examples: ['<_ERROR_CODE>'] }),
      ),
      detail: v.pipe(
        v.string(),
        v.description('human-readable explanation specific to this occurrence of the problem.'),
        v.metadata({ examples: ['<_DETAIL>'] }),
      ),
      meta: v.pipe(
        v.object({}),
        v.description('Meta object containing non-standard meta-information about the error.'),
        v.metadata({ examples: ['<_META_OBJECT>'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Human readable summary of the problem.'),
        v.metadata({ examples: ['<_TITLE>'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FormFieldSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the form field. '),
        v.metadata({ examples: [1185] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Label of the field.'),
        v.metadata({ examples: ['Your Name'] }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Order that field appears on the form, starting from 0'),
        v.metadata({ examples: [0] }),
      ),
      settings: v.pipe(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.description('Secondary description of field.'),
              v.metadata({ examples: [null] }),
            ),
            isRequired: v.pipe(
              v.boolean(),
              v.description('Whether this field must be completed before form can be submitted'),
              v.metadata({ examples: [false] }),
            ),
            senderEmail: v.boolean(),
            useAsFolderName: v.pipe(
              v.boolean(),
              v.description(
                'Whether to place submitted files into a subfolder named the contents of this field. Only takes effect when the `fileDropCreateFolders` parameter on the receive folder is `true`. `isRequired` must be set to `true` if this setting is `true`.',
              ),
              v.metadata({ examples: [false] }),
            ),
            width: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('How much of the available width the field should occupy'),
              v.metadata({ examples: [0.5] }),
            ),
          }),
        ),
        v.description('Advanced field settings'),
      ),
      type: v.pipe(v.picklist(['email', 'textarea', 'name', 'text']), v.description('Field type')),
    }),
  ),
  v.metadata({ ref: 'FormField' }),
)

export type FormField = v.InferOutput<typeof FormFieldSchema>

export const FormAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cssStyles: v.pipe(
          v.string(),
          v.description('CSS Styles of the form.'),
          v.metadata({
            examples: [
              '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
            ],
          }),
        ),
        elements: v.pipe(
          v.array(FormFieldSchema),
          v.description('Array of form fields defined for the form'),
          v.metadata({
            examples: [
              [
                {
                  id: 234,
                  name: 'Project ID',
                  order: 0,
                  settings: {
                    description: null,
                    isRequired: false,
                    useAsFolderName: false,
                    width: 1,
                  },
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
        formDescription: v.pipe(
          v.string(),
          v.description('Text that appears at the top of a receive form'),
          v.metadata({ examples: ['Upload your photos to us'] }),
        ),
        submitButtonText: v.pipe(
          v.string(),
          v.description('Text that appears on the submit button for the form'),
          v.metadata({ examples: ['Send Files'] }),
        ),
        successMessage: v.pipe(
          v.string(),
          v.description('Message displayed to submitter after files are uploaded'),
          v.metadata({ examples: ['Your files were uploaded'] }),
        ),
      }),
    ),
    v.description("Attributes of the form including it's included fields and css styles"),
  ),
  v.metadata({ ref: 'FormAttributes' }),
)

export type FormAttributes = v.InferOutput<typeof FormAttributesSchema>

export const FormSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: FormAttributesSchema,
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ID of the form.'),
          v.metadata({ examples: [823752] }),
        ),
        relationships: v.pipe(
          v.partial(
            v.object({
              share: v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('ID of the share. '),
                        v.metadata({ examples: [22] }),
                      ),
                      type: v.pipe(
                        v.literal('share'),
                        v.description('Type is share. '),
                        v.metadata({ examples: ['share'] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          v.description('Share relationship data of the form. '),
        ),
        type: v.pipe(
          v.string(),
          v.description('Type is "form".'),
          v.metadata({ examples: ['form'] }),
        ),
      }),
    ),
    v.description('Regular form object.'),
  ),
  v.metadata({ ref: 'Form' }),
)

export type Form = v.InferOutput<typeof FormSchema>

export const FormEntryFieldSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Field name'),
          v.metadata({ examples: ['Email Adress'] }),
        ),
        order: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Field order in the form'),
          v.metadata({ examples: [1] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('Field value'),
          v.metadata({ examples: ['example@example.com'] }),
        ),
      }),
    ),
    v.description('Attributes of the form including its included fields and css styles'),
  ),
  v.metadata({ ref: 'FormEntryField' }),
)

export type FormEntryField = v.InferOutput<typeof FormEntryFieldSchema>

export const FormEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.partial(
          v.object({
            created: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp of the submission'),
              v.metadata({ examples: ['2019-09-19T18:00:00Z'] }),
            ),
            fields: v.array(FormEntryFieldSchema),
            modified: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Timestamp of the field modified date'),
              v.metadata({ examples: ['2019-09-20T18:00:00Z'] }),
            ),
            paths: v.pipe(
              v.array(v.string()),
              v.description('Full paths to files associated with the form submission'),
              v.metadata({ examples: [['/image1.jpg', '/image2.jpg', '/image3.jpg']] }),
            ),
            status: v.pipe(
              v.picklist(['pending', 'completed']),
              v.description('Form entry status'),
              v.metadata({ examples: ['completed'] }),
            ),
          }),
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
          v.description('Form entry id'),
          v.metadata({ examples: [12345] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Type of item. "formEntry"'),
          v.metadata({ examples: ['formEntry'] }),
        ),
      }),
    ),
    v.description('Contains the data submitted for a form.'),
  ),
  v.metadata({ ref: 'FormEntry' }),
)

export type FormEntry = v.InferOutput<typeof FormEntrySchema>

export const FormEntryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.array(FormEntrySchema), v.description('Object submissions data for form.')),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response. '),
          v.metadata({ examples: [200] }),
        ),
        returnedResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of returned results. '),
          v.metadata({ examples: [2] }),
        ),
        totalResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total results found. '),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    v.description('Response object of the form data.'),
    v.metadata({
      examples: [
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
    }),
  ),
  v.metadata({ ref: 'FormEntryResponse' }),
)

export type FormEntryResponse = v.InferOutput<typeof FormEntryResponseSchema>

export const FormFieldUploadAreaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the form field. '),
        v.metadata({ examples: [1103] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Label of the field (not used).'),
        v.metadata({ examples: ['Upload Area'] }),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Order that field appears on the form, starting from 0'),
        v.metadata({ examples: [0] }),
      ),
      settings: v.pipe(
        v.partial(
          v.object({
            fileTypes: v.pipe(
              v.string(),
              v.description(
                'File types that can be uploaded. Comma-delimited string of MIME file types.',
              ),
              v.metadata({ examples: [null] }),
            ),
          }),
        ),
        v.description('Advanced field settings'),
      ),
      type: v.pipe(v.literal('upload_area'), v.description('Type is upload_area.')),
    }),
  ),
  v.metadata({ ref: 'FormFieldUploadArea' }),
)

export type FormFieldUploadArea = v.InferOutput<typeof FormFieldUploadAreaSchema>

export const ShareMessageSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Share invitation message text.'),
        v.metadata({ examples: ['You have files available for download.'] }),
      ),
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of message creation.'),
        v.metadata({ examples: ['2017-01-26T18:10:47Z'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Message id.'),
        v.metadata({ examples: [397584] }),
      ),
      modified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of message modification.'),
        v.metadata({ examples: ['2017-01-28T13:10:47Z'] }),
      ),
      shareId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of associated share'),
        v.metadata({ examples: [3544253] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Share invitation message subject.'),
        v.metadata({ examples: ['Files available for download'] }),
      ),
      userId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('User ID who generated share invite'),
        v.metadata({ examples: [119394] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareMessage' }),
)

export type ShareMessage = v.InferOutput<typeof ShareMessageSchema>

export const ShareRecipientSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of adding recipient to the share.'),
        v.metadata({ examples: ['2017-01-26T18:10:47Z'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Recipient email address.'),
        v.metadata({ examples: ['recipient@example.com'] }),
      ),
      hash: v.pipe(
        v.string(),
        v.description('Share hash.'),
        v.metadata({ examples: ['fseowxan'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the recipient.'),
        v.metadata({ examples: [2] }),
      ),
      received: v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description(
          'Set to true if recipient has accessed the share. Note this is set to true when the recipient clicks the link to access the share; not when they download a file.',
        ),
        v.metadata({ examples: [false] }),
      ),
      sent: v.pipe(
        v.union([v.literal(true), v.literal(false)]),
        v.description('Set to true if invite email was sent; false otherwise.'),
        v.metadata({ examples: [true] }),
      ),
      shareId: v.pipe(
        v.string(),
        v.description('ID of the share that the recipoient belongs to.'),
        v.metadata({ examples: [23] }),
      ),
      type: v.pipe(
        v.picklist(['owner', 'direct']),
        v.description('Type of the recipient.'),
        v.metadata({ examples: ['owner'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareRecipient' }),
)

export type ShareRecipient = v.InferOutput<typeof ShareRecipientSchema>

export const ShareAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessDescription: v.pipe(
          v.string(),
          v.description('Description of the share access rights.'),
          v.metadata({ examples: ['Download only'] }),
        ),
        accessMode: AccessModeSchema,
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of share creation.'),
          v.metadata({ examples: ['2017-01-28T13:10:47Z'] }),
        ),
        embed: v.pipe(
          v.boolean(),
          v.description('True if share can be embedded.'),
          v.metadata({ examples: [false] }),
        ),
        expiration: v.pipe(
          v.string(),
          v.description('Expiration date of the share.'),
          v.metadata({ examples: [null] }),
        ),
        expired: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('True if the share has expired.'),
          v.metadata({ examples: [false] }),
        ),
        fileDropCreateFolders: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Flag to show if separate folders should be created for each file upload to receive folder.',
          ),
          v.metadata({ examples: [false] }),
        ),
        formId: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the form.')),
        hasNotification: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('True if share has notification.'),
          v.metadata({ examples: [false] }),
        ),
        hasPassword: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('True if the share has password.'),
          v.metadata({ examples: [false] }),
        ),
        hash: v.pipe(
          v.string(),
          v.description('Share hash.'),
          v.metadata({ examples: ['hd1e-3erufo72'] }),
        ),
        inherited: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('True if share inherited from parent folder.'),
          v.metadata({ examples: [false] }),
        ),
        messages: v.pipe(
          v.array(ShareMessageSchema),
          v.description('Array of invitation messages.'),
        ),
        modified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("Timestamp of share modification. Can be `null` if it wasn't modified."),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Share name.'),
          v.metadata({ examples: ['Example Folder'] }),
        ),
        ownerHash: v.pipe(
          v.string(),
          v.description("Share owner's hash."),
          v.metadata({ examples: ['hd1e-3erufo72-fsxak999'] }),
        ),
        paths: v.pipe(
          v.array(v.string()),
          v.description('Path to the shared resource in your account.'),
          v.metadata({ examples: [['/Example Folder']] }),
        ),
        public: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('True if the share has a public url.'),
          v.metadata({ examples: [true] }),
        ),
        recipients: v.pipe(
          v.array(ShareRecipientSchema),
          v.description('Array of recipients.'),
          v.metadata({
            examples: [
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
        requireEmail: v.pipe(
          v.boolean(),
          v.description('True if share requires email to access.'),
          v.metadata({ examples: [true] }),
        ),
        resent: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Invitations resent date. Can be `null` if resent never happened.'),
          v.metadata({ examples: [null] }),
        ),
        status: v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description('Share activity status. Can be active (1) or deactivated (0).'),
          v.metadata({ examples: [1] }),
        ),
        trackingStatus: v.pipe(
          v.picklist(['complete', 'incomplete', 'pending']),
          v.description(
            "Checks recipient received status and returns whether it's been received (`complete`,) partial received (`incomplete`,) or not received yet (`pending`.)",
          ),
        ),
        type: v.pipe(
          v.picklist(['shared_folder', 'send', 'receive']),
          v.description('Type of share.'),
          v.metadata({ examples: ['shared_folder'] }),
        ),
      }),
    ),
    v.description('Attributes of the share including the name, path and share recipients. '),
  ),
  v.metadata({ ref: 'ShareAttributes' }),
)

export type ShareAttributes = v.InferOutput<typeof ShareAttributesSchema>

export const ShareSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: ShareAttributesSchema,
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ID of the share.'),
          v.metadata({ examples: [655621] }),
        ),
        relationships: v.pipe(
          v.partial(
            v.object({
              messages: v.array(
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ID of the message.'),
                          v.metadata({ examples: [21] }),
                        ),
                        type: v.pipe(
                          v.literal('message'),
                          v.description('Type is message. '),
                          v.metadata({ examples: ['message'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              notifications: v.array(
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ID of the notification. '),
                          v.metadata({ examples: [9] }),
                        ),
                        type: v.pipe(
                          v.literal('notification'),
                          v.description('Type is notification. '),
                          v.metadata({ examples: ['notification'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              owner: v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('ID of the owner.'),
                        v.metadata({ examples: [12345] }),
                      ),
                      type: v.pipe(v.string(), v.description('Type is user.')),
                    }),
                  ),
                }),
              ),
              resources: v.array(
                v.partial(
                  v.object({
                    data: v.partial(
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
                          v.description('ID of the shared resource.'),
                          v.metadata({ examples: [12345] }),
                        ),
                        type: v.pipe(
                          v.literal('resource'),
                          v.description('Type is resource. '),
                          v.metadata({ examples: ['resource'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          v.description('Message, owner, resource, and notification relationships of the share. '),
        ),
        type: v.pipe(
          v.literal('share'),
          v.description('Type of the share. '),
          v.metadata({ examples: ['share'] }),
        ),
      }),
    ),
    v.description('Object contains share properties.'),
  ),
  v.metadata({ ref: 'Share' }),
)

export type Share = v.InferOutput<typeof ShareSchema>

export const FormResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: FormSchema,
        included: v.array(ShareSchema),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response. '),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('Response object for forms.'),
  ),
  v.metadata({ ref: 'FormResponse' }),
)

export type FormResponse = v.InferOutput<typeof FormResponseSchema>

export const NotificationRecipientSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of adding notification recipient.'),
        v.metadata({ examples: ['2011-03-21T00:18:56Z'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Recipient email.'),
        v.metadata({ examples: ['exampleuser@example.com'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the recipient.'),
        v.metadata({ examples: [2] }),
      ),
      modified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of notification recipient modification.'),
        v.metadata({ examples: ['2011-03-21T00:18:56Z'] }),
      ),
      notificationId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the notification that the recipient belongs to.'),
        v.metadata({ examples: [23] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationRecipient' }),
)

export type NotificationRecipient = v.InferOutput<typeof NotificationRecipientSchema>

export const NotificationAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.picklist(['upload', 'download', 'delete', 'all']),
          v.description('Action that triggers notification.'),
          v.metadata({ examples: ['all'] }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of notifiction creation.'),
          v.metadata({ examples: ['2011-03-21T00:18:56Z'] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('Custom message that will be sent to the notification recipients.'),
          v.metadata({ examples: [null] }),
        ),
        modified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of notification modification.'),
          v.metadata({ examples: ['2011-03-21T00:18:56Z'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the item that the notification is set on.'),
          v.metadata({ examples: ['examplefolder'] }),
        ),
        path: v.pipe(
          v.string(),
          v.description('Path to the item that the notification is set on.'),
          v.metadata({ examples: ['/examplefolder'] }),
        ),
        readableDescription: v.pipe(
          v.string(),
          v.description('Human readable description of the notification.'),
          v.metadata({ examples: ["anybody changes, downloads or deletes '/examplefile.jpg'"] }),
        ),
        readableDescriptionWithoutPath: v.pipe(
          v.string(),
          v.description('Human readable description of the notification without item path.'),
          v.metadata({ examples: ['anybody changes or downloads this file'] }),
        ),
        recipients: v.pipe(
          v.array(NotificationRecipientSchema),
          v.description('Notification recipients.'),
        ),
        sendEmail: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description('Whether or not an email will send when the notification is triggered.'),
          v.metadata({ examples: [true] }),
        ),
        shareId: v.pipe(
          v.string(),
          v.description('ID of the share that the notification belogns to.'),
          v.metadata({ examples: [null] }),
        ),
        type: v.pipe(
          v.picklist([
            'file',
            'folder',
            'shared_folder',
            'send_receipt',
            'share_receipt',
            'file_drop',
          ]),
          v.description('Type of the resource the notification is attached to. '),
          v.metadata({ examples: ['folder'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('ID of the user that the notification belongs to.'),
          v.metadata({ examples: [2] }),
        ),
        usernames: v.pipe(
          v.array(v.string()),
          v.description('Detail on which users can trigger the notification.'),
          v.metadata({ examples: [['notice_user_all']] }),
        ),
      }),
    ),
    v.description(
      'Attributes for the notification including the path, recipients, and share data. ',
    ),
  ),
  v.metadata({ ref: 'NotificationAttributes' }),
)

export type NotificationAttributes = v.InferOutput<typeof NotificationAttributesSchema>

export const NotificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: NotificationAttributesSchema,
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        relationships: v.partial(
          v.object({
            ownerUser: v.partial(
              v.object({
                data: v.partial(
                  v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
                    type: v.pipe(v.literal('user'), v.metadata({ examples: ['user'] })),
                  }),
                ),
              }),
            ),
            resource: v.partial(
              v.object({
                data: v.partial(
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
                      v.metadata({ examples: [2345] }),
                    ),
                    type: v.pipe(v.string(), v.metadata({ examples: ['resource'] })),
                  }),
                ),
              }),
            ),
            share: v.partial(
              v.object({
                data: v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [2] }),
                    ),
                    type: v.pipe(v.string(), v.metadata({ examples: ['share'] })),
                  }),
                ),
              }),
            ),
          }),
        ),
        type: v.pipe(v.string(), v.metadata({ examples: ['notification'] })),
      }),
    ),
    v.description('Object containing notification properties.'),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const ResourceAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date-time of the time when resource was accessed.'),
          v.metadata({ examples: ['2011-03-21T00:18:56-07:00'] }),
        ),
        accessedTime: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UNIX timestamp of last access'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date-time of resource creation.'),
          v.metadata({ examples: ['2011-03-21T00:18:56-07:00'] }),
        ),
        createdBy: v.pipe(
          v.string(),
          v.description('Username of the creator.'),
          v.metadata({ examples: ['exampleuser'] }),
        ),
        createdTime: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UNIX timestamp of resource creation'),
        ),
        extension: v.pipe(
          v.string(),
          v.description('Resource extension. Property exists only if resource `type` is file.'),
        ),
        fileCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of files within folder. null if resource type is a file.'),
        ),
        hash: v.pipe(
          v.string(),
          v.description('Unique hash of the resource.'),
          v.metadata({ examples: ['ec4aa9a91be282666a165899a14f29b1'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Resource name, e.g. the name of the file or folder.'),
          v.metadata({ examples: ['examplefolder'] }),
        ),
        path: v.pipe(
          v.string(),
          v.description('Full path to the resource.'),
          v.metadata({ examples: ['/examplefolder'] }),
        ),
        previewable: v.pipe(
          v.union([v.literal(true), v.literal(false)]),
          v.description(
            'Can resource be previewed. Property equals `null` if resource `type` is dir.',
          ),
          v.metadata({ examples: [true] }),
        ),
        size: v.pipe(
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
          v.description('Resource size in bytes'),
          v.metadata({ examples: [0] }),
        ),
        type: v.pipe(v.picklist(['file', 'dir']), v.description('Type of the resource.')),
        updatedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date-time of resource modification.'),
          v.metadata({ examples: ['2011-03-21T00:18:56-07:00'] }),
        ),
        updatedTime: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UNIX timestamp of resource modification'),
        ),
        uploadDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Timestamp of resource upload.'),
          v.metadata({ examples: ['2011-03-21T00:18:56-07:00'] }),
        ),
      }),
    ),
    v.description('Attributes of resource'),
  ),
  v.metadata({ ref: 'ResourceAttributes' }),
)

export type ResourceAttributes = v.InferOutput<typeof ResourceAttributesSchema>

export const ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: ResourceAttributesSchema,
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
          v.metadata({ examples: [1] }),
        ),
        relationships: v.partial(
          v.object({
            directFile: v.partial(
              v.object({
                data: v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [2] }),
                    ),
                    type: v.pipe(v.string(), v.metadata({ examples: ['directFile'] })),
                  }),
                ),
              }),
            ),
            notifications: v.array(
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      id: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.metadata({ examples: [2] }),
                      ),
                      type: v.pipe(v.string(), v.metadata({ examples: ['notification'] })),
                    }),
                  ),
                }),
              ),
            ),
            parentResource: v.partial(
              v.object({
                data: v.partial(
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
                      v.metadata({ examples: [2] }),
                    ),
                    type: v.pipe(v.string(), v.metadata({ examples: ['resource'] })),
                  }),
                ),
              }),
            ),
            share: v.partial(
              v.object({
                data: v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.metadata({ examples: [2345] }),
                    ),
                    type: v.pipe(v.string(), v.metadata({ examples: ['share'] })),
                  }),
                ),
              }),
            ),
          }),
        ),
        type: v.pipe(
          v.literal('resource'),
          v.description('Type of item. "resource"'),
          v.metadata({ examples: ['resource'] }),
        ),
      }),
    ),
    v.description('All properties of the resource.'),
  ),
  v.metadata({ ref: 'Resource' }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const NotificationCollectionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(NotificationSchema),
        included: v.array(v.union([ShareSchema, UserSchema, ResourceSchema])),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response.'),
          v.metadata({ examples: [200] }),
        ),
        returnedResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of returned results.'),
          v.metadata({ examples: [2] }),
        ),
        totalResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total results found. '),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    v.description('Response object for notifications collection.'),
  ),
  v.metadata({ ref: 'NotificationCollectionResponse' }),
)

export type NotificationCollectionResponse = v.InferOutput<
  typeof NotificationCollectionResponseSchema
>

export const NotificationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: NotificationSchema,
        included: v.array(v.union([ShareSchema, UserSchema, ResourceSchema])),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response.'),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('Response object for notifications.'),
  ),
  v.metadata({ ref: 'NotificationResponse' }),
)

export type NotificationResponse = v.InferOutput<typeof NotificationResponseSchema>

export const PreviewFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.partial(
          v.object({
            image: v.pipe(
              v.string(),
              v.description('Binary image content, base64 encoded.'),
              v.metadata({
                examples: ['iVBORw0KGgoAAAANSUhEUgAAACIAAAAoCAYAAACb3CikAAAABGdBTUEAALGPC'],
              }),
            ),
            imageHash: v.pipe(
              v.string(),
              v.description('hash of the image.'),
              v.metadata({ examples: ['6afaa3ef4056dc602ccfc69ab52d6f40'] }),
            ),
            pageCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Amount of pages available in the file. Used only for multipage documents.',
              ),
              v.metadata({ examples: [10] }),
            ),
            size: v.pipe(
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
              v.description('Size of the image in bytes.'),
              v.metadata({ examples: [2186] }),
            ),
          }),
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
          v.metadata({ examples: [1] }),
        ),
        type: v.pipe(v.string(), v.metadata({ examples: ['preview'] })),
      }),
    ),
    v.description('Object with preview image properties.'),
  ),
  v.metadata({ ref: 'PreviewFile' }),
)

export type PreviewFile = v.InferOutput<typeof PreviewFileSchema>

export const PreviewFileResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: PreviewFileSchema,
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP Status Code'),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('Response object for preview file'),
  ),
  v.metadata({ ref: 'PreviewFileResponse' }),
)

export type PreviewFileResponse = v.InferOutput<typeof PreviewFileResponseSchema>

export const ResourceCollectionResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(ResourceSchema),
        included: v.array(
          v.union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
        ),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response.'),
          v.metadata({ examples: [200] }),
        ),
        returnedResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of returned results.'),
          v.metadata({ examples: [2] }),
        ),
        totalResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total count of results found.'),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    v.description('Response object for collection of resources.'),
  ),
  v.metadata({ ref: 'ResourceCollectionResponse' }),
)

export type ResourceCollectionResponse = v.InferOutput<typeof ResourceCollectionResponseSchema>

export const ResourceCopyMoveSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: ResourceSchema,
        meta: v.pipe(
          v.object({}),
          v.description(
            'Meta object containing non-standard meta-information about the operation.',
          ),
          v.metadata({ examples: [{ id: 2321 }] }),
        ),
      }),
    ),
    v.description('Resource which was successfully copied or moved.'),
  ),
  v.metadata({ ref: 'ResourceCopyMove' }),
)

export type ResourceCopyMove = v.InferOutput<typeof ResourceCopyMoveSchema>

export const ResourceDeleteSchema = v.pipe(
  v.pipe(
    v.partial(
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
          v.metadata({ examples: [1] }),
        ),
        meta: v.pipe(
          v.object({}),
          v.description(
            'Meta object containing non-standard meta-information about the delete operation.',
          ),
          v.metadata({ examples: [{ id: 2321 }] }),
        ),
        type: v.pipe(
          v.literal('resource'),
          v.description('Type of item. "resource"'),
          v.metadata({ examples: ['resource'] }),
        ),
      }),
    ),
    v.description('All properties of the resource delete object'),
  ),
  v.metadata({ ref: 'ResourceDelete' }),
)

export type ResourceDelete = v.InferOutput<typeof ResourceDeleteSchema>

export const ResourceMultiResponseSchema = v.pipe(
  v.partial(v.object({ responses: v.array(v.union([ResourceDeleteSchema, ErrorSchema])) })),
  v.metadata({ ref: 'ResourceMultiResponse' }),
)

export type ResourceMultiResponse = v.InferOutput<typeof ResourceMultiResponseSchema>

export const ResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: ResourceSchema,
        included: v.array(
          v.union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
        ),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response. '),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('Response object for resources.'),
  ),
  v.metadata({ ref: 'ResourceResponse' }),
)

export type ResourceResponse = v.InferOutput<typeof ResourceResponseSchema>

export const SSHKeyAttributesSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date-time the SSH Key was created.'),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description(
          'The Key Fingerprint. The fingerprint can be used to identify and keep track of the key without exposing the actual credential. ',
        ),
      ),
      lastLogin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date-time the SSH Key was last used to access ExaVault. '),
      ),
    }),
  ),
  v.metadata({ ref: 'SSHKeyAttributes' }),
)

export type SSHKeyAttributes = v.InferOutput<typeof SSHKeyAttributesSchema>

export const SSHKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: SSHKeyAttributesSchema,
        id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ID of the key.'),
          v.metadata({ examples: [655621] }),
        ),
        relationships: v.partial(
          v.object({
            ownerUser: v.partial(
              v.object({
                data: v.partial(
                  v.object({ id: v.pipe(v.number(), v.integer()), type: v.string() }),
                ),
              }),
            ),
          }),
        ),
        type: v.pipe(
          v.literal('sshKey'),
          v.description('Type of the object. '),
          v.metadata({ examples: ['sshKey'] }),
        ),
      }),
    ),
    v.description('Object representing an SSH Key associated with a user.'),
  ),
  v.metadata({ ref: 'SSHKey' }),
)

export type SSHKey = v.InferOutput<typeof SSHKeySchema>

export const SSHKeyCollectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(SSHKeySchema),
      included: v.array(UserSchema),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response.'),
        v.metadata({ examples: [200] }),
      ),
      returnedResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of returned results.'),
        v.metadata({ examples: [2] }),
      ),
      totalResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total results found. '),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.metadata({ ref: 'SSHKeyCollectionResponse' }),
)

export type SSHKeyCollectionResponse = v.InferOutput<typeof SSHKeyCollectionResponseSchema>

export const SSHKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: SSHKeySchema,
      included: v.array(UserSchema),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response.'),
      ),
    }),
  ),
  v.metadata({ ref: 'SSHKeyResponse' }),
)

export type SSHKeyResponse = v.InferOutput<typeof SSHKeyResponseSchema>

export const SessionActivityEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.partial(
          v.object({
            bytesTransferred: v.pipe(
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
              v.metadata({ examples: [10815676] }),
            ),
            created: v.pipe(v.string(), v.metadata({ examples: ['2019-10-18T06:48:40Z'] })),
            duration: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
            fileName: v.pipe(
              v.string(),
              v.metadata({
                examples: ['/test2/Cassandra2020The20Definitive20Guide.2030947496.pdf'],
              }),
            ),
            fileSource: v.pipe(v.string(), v.metadata({ examples: [''] })),
            ipAddress: v.pipe(v.string(), v.metadata({ examples: ['185.223.113.224'] })),
            operation: v.pipe(v.string(), v.metadata({ examples: ['PASS'] })),
            protocol: v.pipe(v.string(), v.metadata({ examples: ['web'] })),
            sessionId: v.pipe(
              v.string(),
              v.metadata({ examples: ['5da9b4a8bd961dfa0a56fa0dc15aaffe57069271b389e'] }),
            ),
            status: v.pipe(v.string(), v.metadata({ examples: ['-'] })),
            username: v.pipe(v.string(), v.metadata({ examples: ['ykravchuk'] })),
          }),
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
          v.metadata({ examples: [12345] }),
        ),
        type: v.pipe(v.literal('sessionActivity'), v.metadata({ examples: ['sessionActivity'] })),
      }),
    ),
    v.description('Single entry of session activity'),
  ),
  v.metadata({ ref: 'SessionActivityEntry' }),
)

export type SessionActivityEntry = v.InferOutput<typeof SessionActivityEntrySchema>

export const SessionActivityResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(SessionActivityEntrySchema),
        responseStatus: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
        returnedResults: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        totalResults: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      }),
    ),
    v.description('Session activity list response'),
  ),
  v.metadata({ ref: 'SessionActivityResponse' }),
)

export type SessionActivityResponse = v.InferOutput<typeof SessionActivityResponseSchema>

export const ShareCollectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ShareSchema),
      included: v.array(v.union([UserSchema, NotificationSchema, ResourceSchema])),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response.'),
        v.metadata({ examples: [200] }),
      ),
      returnedResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of returned results.'),
        v.metadata({ examples: [2] }),
      ),
      totalResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total results found. '),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareCollectionResponse' }),
)

export type ShareCollectionResponse = v.InferOutput<typeof ShareCollectionResponseSchema>

export const ShareRecipientsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.metadata({ examples: [['test+3@example.com', 'test+4@example.com']] }),
      ),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response.'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareRecipientsResponse' }),
)

export type ShareRecipientsResponse = v.InferOutput<typeof ShareRecipientsResponseSchema>

export const ShareResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: ShareSchema,
        included: v.array(v.union([UserSchema, NotificationSchema, ResourceSchema])),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response.'),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('Response object for shares.'),
  ),
  v.metadata({ ref: 'ShareResponse' }),
)

export type ShareResponse = v.InferOutput<typeof ShareResponseSchema>

export const UserCollectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(UserSchema),
      included: v.array(v.union([AccountSchema, ResourceSchema])),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response. '),
        v.metadata({ examples: [200] }),
      ),
      returnedResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results returned.'),
        v.metadata({ examples: [2] }),
      ),
      totalResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total results found.'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserCollectionResponse' }),
)

export type UserCollectionResponse = v.InferOutput<typeof UserCollectionResponseSchema>

export const UserResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: UserSchema,
        included: v.array(v.union([AccountSchema, ResourceSchema])),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http code for the response.'),
          v.metadata({ examples: [200] }),
        ),
      }),
    ),
    v.description('Response object for users.'),
  ),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const WebhookTriggersSchema = v.pipe(
  v.partial(
    v.object({
      resources: v.partial(
        v.object({
          compress: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are compressed into an archive.'),
          ),
          copy: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are copied.'),
          ),
          createFolder: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when a new folder is created.'),
          ),
          delete: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are deleted'),
          ),
          download: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are downloaded.'),
          ),
          extract: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are extracted from an archive.'),
          ),
          move: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are moved.'),
          ),
          rename: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are renamed.'),
          ),
          upload: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when resources are uploaded.'),
          ),
        }),
      ),
      shares: v.partial(
        v.object({
          formSubmit: v.pipe(
            v.boolean(),
            v.description('Send webhook messages when a receive folder form is submitted.'),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'WebhookTriggers' }),
)

export type WebhookTriggers = v.InferOutput<typeof WebhookTriggersSchema>

export const WebhookAttributesSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when webhook configuration was added to system.'),
        v.metadata({ examples: ['2021-03-04T22:22:00-08:00'] }),
      ),
      endpointUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The endpoint is where the webhook request will be sent.'),
        v.metadata({ examples: ['https://example.com/webhook'] }),
      ),
      failed: v.pipe(
        v.boolean(),
        v.description('Whether webhook has been disabled for too many consecutive failures'),
      ),
      modified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when webhook configuration was last modified'),
        v.metadata({ examples: ['2021-03-04T22:23:03-08:00'] }),
      ),
      responseVersion: v.pipe(
        v.picklist(['v1', 'v2']),
        v.description('The version of webhook request to send to the endpoint URL'),
        v.metadata({ examples: ['v2'] }),
      ),
      triggers: WebhookTriggersSchema,
      verificationToken: v.pipe(
        v.string(),
        v.description('Token for verifying sender is ExaVault'),
        v.metadata({ examples: ['8df8200f7dee90ba4a41abe39c858c6c'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'WebhookAttributes' }),
)

export type WebhookAttributes = v.InferOutput<typeof WebhookAttributesSchema>

export const WebhookSchema = v.pipe(
  v.partial(
    v.object({
      attributes: WebhookAttributesSchema,
      id: v.pipe(v.number(), v.integer()),
      relationships: v.partial(
        v.object({
          ownerAccount: v.partial(
            v.object({
              data: v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Account ID'),
                    v.metadata({ examples: [23422] }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('Type of thing it is "account"'),
                    v.metadata({ examples: ['account'] }),
                  ),
                }),
              ),
            }),
          ),
          resource: v.partial(
            v.object({
              data: v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('ID of the resource associated with the webhook'),
                    v.metadata({ examples: [134122] }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('Type of thing it is. "resource"'),
                    v.metadata({ examples: ['resource'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of thing it is. "webhook"'),
        v.metadata({ examples: ['webhook'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookActivityAttributesV1Schema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Unique ID of account')),
      attemptId: v.pipe(v.string(), v.description('Event - retry identifier')),
      created: v.pipe(
        v.string(),
        v.description('Date and time of webhook message being generated by system'),
      ),
      details: v.partial(
        v.object({
          accountName: v.pipe(v.string(), v.description('Account master username')),
          attempt: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times the system has attempted to send'),
          ),
          attemptId: v.pipe(v.string(), v.description('Entry - retry identifier')),
          event: v.pipe(v.string(), v.description('Type of related activity')),
          protocol: v.pipe(
            v.string(),
            v.description('Type of connection used for related activity'),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
            ),
          ),
        }),
      ),
      endpointUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL the message was sent to'),
      ),
      event: v.pipe(
        v.picklist([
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
        ]),
        v.description('Event type'),
      ),
      ipAddress: v.pipe(v.string(), v.description('IP Address of related activity')),
      resend: v.pipe(
        v.boolean(),
        v.description('Whether this attempt was a re-send of a previous attempt'),
      ),
      resourcePath: v.pipe(v.string(), v.description('Path of resource that matched webhook')),
      response: v.pipe(
        v.string(),
        v.description('Body of web response returned by webhook listener'),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP Status Code returned by webhook listener'),
      ),
      username: v.pipe(v.string(), v.description('Username of related activity')),
      webhookFormat: v.pipe(
        v.string(),
        v.description('What version of webhook message is being sent `v1`'),
      ),
      webhookId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique ID of webhook configuration'),
      ),
      webhookPath: v.pipe(v.string(), v.description('Path that webhook is watching')),
    }),
  ),
  v.metadata({ ref: 'WebhookActivityAttributesV1' }),
)

export type WebhookActivityAttributesV1 = v.InferOutput<typeof WebhookActivityAttributesV1Schema>

export const WebhookActivityAttributesV2Schema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(v.string(), v.description('Unique ID of account')),
      attemptId: v.pipe(v.string(), v.description('Event - retry identifier')),
      created: v.pipe(
        v.string(),
        v.description('Date and time of webhook message being generated by system'),
      ),
      details: v.partial(
        v.object({
          accountName: v.pipe(v.string(), v.description('Account master username')),
          attemptId: v.pipe(v.string(), v.description('Entry - retry identifier')),
          event: v.pipe(v.string(), v.description('Type of related activity')),
          eventData: v.partial(
            v.object({
              formDetails: v.array(v.object({})),
              resources: v.array(
                v.partial(
                  v.object({
                    accessedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date and time resource was most recently downloaded'),
                    ),
                    createdAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date and time of resource creation'),
                    ),
                    createdBy: v.pipe(
                      v.string(),
                      v.description('Username who originally created resource'),
                    ),
                    fileCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Number of resources contained in this folder. If this is a file, fileCount is null',
                      ),
                    ),
                    hash: v.pipe(v.string(), v.description('Resource hash value')),
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Resource ID')),
                    name: v.pipe(v.string(), v.description('Resource name')),
                    path: v.pipe(v.string(), v.description('Full path to resource')),
                    previewable: v.pipe(
                      v.boolean(),
                      v.description('Whether the resource can be previewed'),
                    ),
                    size: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Size of resource in bytes'),
                    ),
                    type: v.pipe(v.string(), v.description('Type of resource `file` or `dir`')),
                    updatedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date and time resource was most recently changed'),
                    ),
                    uploadDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date resource was first uploaded'),
                    ),
                  }),
                ),
              ),
              share: v.array(
                v.partial(
                  v.object({
                    accessDescription: v.pipe(
                      v.string(),
                      v.description(
                        'Human readable description of what visitors are allowed to do with the receive folder',
                      ),
                    ),
                    accessMode: AccessModeSchema,
                    assets: v.pipe(
                      v.array(v.string()),
                      v.description('List of items included in the share'),
                    ),
                    created: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date and ti'),
                    ),
                    embed: v.pipe(
                      v.boolean(),
                      v.description('Whether the receive folder can be embedded within a web page'),
                    ),
                    expiration: v.pipe(
                      v.string(),
                      v.description('Date and time when the receive folder will no longer be '),
                    ),
                    expired: v.pipe(
                      v.boolean(),
                      v.description('Whether access to the receive folder has expired'),
                    ),
                    fileDropCreateFolders: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether files should be automatically placed in subfolders of the receive folder',
                      ),
                    ),
                    formId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('ID of the associated form'),
                    ),
                    hasNotification: v.pipe(
                      v.boolean(),
                      v.description('Whether delivery receipts are enabled for this share'),
                    ),
                    hasPassword: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the receive folder requires visitors to enter a password',
                      ),
                    ),
                    hash: v.pipe(v.string(), v.description('Hash value of the receive')),
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Unique ID of associated receive folder'),
                    ),
                    inherited: v.pipe(
                      v.boolean(),
                      v.description('Whether this share is inherited from a parent fol'),
                    ),
                    isPublic: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether visitors can acccess the receive folder without an invitation link',
                      ),
                    ),
                    messages: v.pipe(
                      v.array(ShareMessageSchema),
                      v.description('Invitation messages sent for receive folder'),
                    ),
                    modified: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Date and time when the share was last changed'),
                    ),
                    name: v.pipe(v.string(), v.description('Name of receiv')),
                    ownerHash: v.pipe(
                      v.string(),
                      v.description('Hash value of the user who "owns" the receive fo'),
                    ),
                    paths: v.pipe(v.array(v.string()), v.description('List')),
                    recipients: v.pipe(
                      v.array(ShareRecipientSchema),
                      v.description('List of recipients invited  to the receive folder'),
                    ),
                    requireEmail: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether visitors must enter their email addresses to access the receive folder',
                      ),
                    ),
                    resent: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether invitations to the receive folder have been re-sent to recipients',
                      ),
                    ),
                    status: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('1 if share is active. 0 if not.'),
                    ),
                    trackingStatus: v.pipe(
                      v.string(),
                      v.description('Status of invitations sent for this receive folder'),
                    ),
                    type: v.pipe(v.string(), v.description('Type of share **"receive"**')),
                  }),
                ),
              ),
              transferStatus: v.pipe(
                v.string(),
                v.description(
                  'For uploads, and downloads, whether the file transferred OK. `success` means the transfer did not have errors',
                ),
              ),
            }),
          ),
          eventTimestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date and time event originally took place'),
          ),
          ipAddress: v.pipe(v.string(), v.description('IP address of related activity')),
          protocol: v.pipe(
            v.string(),
            v.description('Type of connection used for related activity'),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
            ),
          ),
        }),
      ),
      endpointUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL the message was sent to'),
      ),
      event: v.pipe(
        v.picklist([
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
        ]),
        v.description('Event type'),
      ),
      ipAddress: v.pipe(v.string(), v.description('IP Address of related activity')),
      resend: v.pipe(
        v.boolean(),
        v.description('Whether this attempt was a re-send of a previous attempt'),
      ),
      resourcePath: v.pipe(v.string(), v.description('Path of resource that matched webhook')),
      response: v.pipe(
        v.string(),
        v.description('Body of web response returned by webhook listener'),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP Status Code returned by webhook listener'),
      ),
      username: v.pipe(v.string(), v.description('Username of related activity')),
      webhookFormat: v.pipe(
        v.string(),
        v.description('What version of webhook message is being sent `v2`'),
      ),
      webhookId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique ID of webhook configuration'),
      ),
      webhookPath: v.pipe(v.string(), v.description('Path that webhook is watching')),
    }),
  ),
  v.metadata({ ref: 'WebhookActivityAttributesV2' }),
)

export type WebhookActivityAttributesV2 = v.InferOutput<typeof WebhookActivityAttributesV2Schema>

export const WebhookActivityEntrySchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.union([
        v.intersect([
          WebhookActivityAttributesV2Schema,
          v.object({ webhookFormat: v.literal('WebhookActivityAttributesV2') }),
        ]),
        v.intersect([
          WebhookActivityAttributesV1Schema,
          v.object({ webhookFormat: v.literal('WebhookActivityAttributesV1') }),
        ]),
      ]),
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
        v.metadata({ examples: [12345] }),
      ),
      type: v.pipe(v.literal('webhookActivity'), v.metadata({ examples: ['webhookActivity'] })),
    }),
  ),
  v.metadata({ ref: 'WebhookActivityEntry' }),
)

export type WebhookActivityEntry = v.InferOutput<typeof WebhookActivityEntrySchema>

export const WebhookActivityResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.array(WebhookActivityEntrySchema),
        responseStatus: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Http status code of the response.'),
          v.metadata({ examples: [200] }),
        ),
        returnedResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of results returned. '),
          v.metadata({ examples: [2] }),
        ),
        totalResults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total results found.'),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    v.description('Session activity list response'),
  ),
  v.metadata({ ref: 'WebhookActivityResponse' }),
)

export type WebhookActivityResponse = v.InferOutput<typeof WebhookActivityResponseSchema>

export const WebhookCollectionResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(WebhookSchema),
      included: v.array(v.union([AccountSchema, ResourceSchema])),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response. '),
        v.metadata({ examples: [200] }),
      ),
      returnedResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results returned.'),
        v.metadata({ examples: [2] }),
      ),
      totalResults: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total results found.'),
        v.metadata({ examples: [2] }),
      ),
    }),
  ),
  v.metadata({ ref: 'WebhookCollectionResponse' }),
)

export type WebhookCollectionResponse = v.InferOutput<typeof WebhookCollectionResponseSchema>

export const WebhookResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(WebhookSchema),
      included: v.array(v.union([AccountSchema, ResourceSchema])),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Http status code of the response. '),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.metadata({ ref: 'WebhookResponse' }),
)

export type WebhookResponse = v.InferOutput<typeof WebhookResponseSchema>

export const AccessTokenParamParamsSchema = resolver(v.string())
export const ApiKeyParamParamsSchema = resolver(v.string())

export const AccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            accountOnboarding: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            allowedIpRanges: v.partial(
              v.object({
                ipEnd: v.pipe(
                  v.pipe(v.string(), v.ipv4()),
                  v.metadata({ examples: ['255.255.255.255'] }),
                ),
                ipStart: v.pipe(
                  v.pipe(v.string(), v.ipv4()),
                  v.metadata({ examples: ['127.0.0.1'] }),
                ),
              }),
            ),
            brandingSettings: v.partial(
              v.object({
                companyName: v.pipe(v.string(), v.metadata({ examples: [null] })),
                customEmail: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.metadata({ examples: ['custom@example.com'] }),
                ),
                logo: v.pipe(v.string(), v.metadata({ examples: ['examplelogo.png'] })),
                logoExt: v.pipe(v.string(), v.metadata({ examples: ['png'] })),
                theme: v.pipe(v.string(), v.metadata({ examples: ['default'] })),
              }),
            ),
            complexPasswords: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            customSignature: v.pipe(v.string(), v.metadata({ examples: [null] })),
            emailContent: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  "Great news, your new account is ready! For your records, we've listed information you'll use to log in below: FTP Server: [[ftpserver]] Username (Web and FTP access): [[username]] [[setpassword]]",
                ],
              }),
            ),
            emailSubject: v.pipe(
              v.string(),
              v.metadata({ examples: ['ExaVault File Sharing Account'] }),
            ),
            externalDomain: v.array(v.any()),
            quotaNoticeThreshold: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.metadata({ examples: [90] }),
            ),
            secureOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            showReferralLinks: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
