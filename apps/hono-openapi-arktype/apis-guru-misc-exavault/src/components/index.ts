import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessModeSchema = type({
  'delete?': type('boolean').describe('Whether share allows visitors to delete contents'),
  'download?': type('boolean').describe('Whether share allows visitors to download'),
  'modify?': type('boolean').describe('Whether share allows visitors to rename or move contents.'),
  'upload?': type('boolean').describe('Whether share allows visitors to upload'),
})
  .describe('An object defining what a not-logged-in visitor can do with the share contents')
  .configure({ ref: 'AccessMode' })

export type AccessMode = typeof AccessModeSchema.infer

export const BrandingSettingsSchema = type({
  'companyName?': 'string',
  'customEmail?': 'string.email',
  'logo?': 'string',
  'logoExt?': 'string',
  'theme?': 'string',
  'verifiedDomain?': 'string',
  'verifiedDomainId?': 'string',
  'verifiedDomainValid?': 'boolean',
}).configure({ ref: 'BrandingSettings' })

export type BrandingSettings = typeof BrandingSettingsSchema.infer

export const PlanDetailsSchema = type({
  'apiKeys?': 'number.integer',
  'apiTokens?': 'number.integer',
  'colorSchema?': 'boolean',
  'customDomain?': 'boolean',
  'customName?': 'boolean',
  'directLinks?': 'boolean',
  'ipWhitelist?': 'boolean',
  'sharingOptions?': 'string[]',
  'sshKeys?': 'number.integer',
  'storageAddOn?': 'number.integer',
  'unlimitedUsers?': 'boolean',
  'userExpiration?': 'boolean',
  'userImport?': 'boolean',
  'webhookOptions?': type({
    'amount?': 'number.integer',
    'includeTriggers?': 'string',
    'restrictionTypes?': 'string[]',
  }),
}).configure({ ref: 'PlanDetails' })

export type PlanDetails = typeof PlanDetailsSchema.infer

export const QuotaSchema = type({
  'bandwidthLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of bytes that can be transferred per month.'),
  'bandwidthUsed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of bytes transferred this month.'),
  'diskLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Amount of disk space that the account has available to it. This may be increased by upgrading to a larger plan.',
    ),
  'diskUsed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Amount of disk space currently in use.'),
  'noticeEnabled?': type('boolean').describe(
    'Should a quota warning be sent to the account owner when a threshold level of space utilization is reached?',
  ),
  'noticeThreshold?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Treshold that triggers a quota notification. This represents the "percent full" your account must be before the quota notification is generated.',
  ),
  'transactionsLimit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of transactions allowed in a 24-hour period.'),
  'transactionsNoticeEnabled?': type('boolean').describe(
    'Whether an email should be sent to the account owner up to once per day if transaction usage exceeds `transactionsNoticeThreshold` value.',
  ),
  'transactionsNoticeThreshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Percent of daily transactions limit that will trigger an email if activity exceeds it.',
  ),
}).configure({ ref: 'Quota' })

export type Quota = typeof QuotaSchema.infer

export const AccountAttributesSchema = type({
  'accountName?': type('string').describe('Name of the account'),
  'accountOnboarding?': type('boolean').describe(
    'Whether the web application onboarding help is enabled for new users in the account.',
  ),
  'allowedIp?': type(type({ 'ipEnd?': 'string', 'ipStart?': 'string' }))
    .array()
    .describe('Range of IP addresses allowed to access this account.'),
  'branding?': type('true | false').describe(
    'Branding flag. Set to `true` if the account has branding functionality enabled.',
  ),
  'brandingSettings?': BrandingSettingsSchema,
  'clientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '(ExaVault Use Only) Internal ID of the account in CMS.',
  ),
  'complexPasswords?': type('boolean').describe(
    'Flag to indicate whether the account requires complex passwords. Set to `true` to require complex passwords on all users and shares.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of account creation.'),
  'customDomain?': type('true | false').describe(
    'Custom domain flag. Set to `true` if account type allows custom domain functionality.',
  ),
  'customSignature?': type('string').describe(
    'Custom signature for all account emails users or recipients will receive.',
  ),
  'externalDomains?': type('string[]').describe('Custom domain used to brand this account.'),
  'maxUsers?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of users the account can have. This can be increased by contacting ExaVault Support.',
  ),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of account modification.'),
  'planDetails?': PlanDetailsSchema,
  'quota?': QuotaSchema,
  'secureOnly?': type('boolean').describe(
    'Flag to indicate whether the account disables connections via insecure protocols (e.g. FTP). Set to `true` to disable all traffic over port 21.',
  ),
  'showReferralLinks?': type('boolean').describe(
    'Flag to indicate showing of referrals links in the account. Set to `true` to include marketing messages in share invitations.',
  ),
  'status?': type('1 | 0').describe(
    'Account status flag. A one (1) means the account is active; zero (0) means it is suspended.',
  ),
  'userCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Current number of users on the account.',
  ),
  'welcomeEmailContent?': type('string').describe(
    'Content of welcome email each new user will receive.',
  ),
  'welcomeEmailSubject?': type('string').describe(
    'Subject of welcome email each new user will receive.',
  ),
})
  .describe('')
  .configure({ ref: 'AccountAttributes' })

export type AccountAttributes = typeof AccountAttributesSchema.infer

export const AccountSchema = type({
  'attributes?': AccountAttributesSchema,
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Account ID',
  ),
  'relationships?': type({
    'masterUser?': type({
      'data?': type({
        'id?': type('number.integer').describe('ID of master user for account'),
        'type?': "'user'",
      }),
    }),
  }),
  'type?': type("'account'").describe('Type of item. "account"'),
})
  .describe('Object contains all account properties.')
  .configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const UserPermissionsSchema = type({
  changePassword: type('boolean').describe('Change (own) password permission flag'),
  delete: type('boolean').describe('Delete permission flag'),
  deleteFormData: type('boolean').describe(
    'Delete form data permission flag. If true, user can remove data that was submitted for a receive folder. This applies only to data submitted in the receive folder form, not the actual files uploaded.',
  ),
  download: type('boolean').describe('Download permission flag'),
  list: type('boolean').describe('View folder contents permission flag'),
  modify: type('boolean').describe('Modify permission flag'),
  notification: type('boolean').describe('Notifications permission flag'),
  share: type('boolean').describe('Sharing permission flag'),
  upload: type('boolean').describe('Upload permission flag'),
  viewFormData: type('boolean').describe(
    'Access Form Data permission flag. If true, user can view submissions that have been stored for a receive folder. This includes any data submitted in the receive folder form.',
  ),
}).configure({ ref: 'UserPermissions' })

export type UserPermissions = typeof UserPermissionsSchema.infer

export const UserAttributesSchema = type({
  'accessTimestamp?': type('string').describe('Timestamp of most recent successful user login.'),
  accountName: type('string').describe('Name of the account this user belongs to.'),
  created: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of user creation.'),
  'email?': type('string').describe('Email address of the user.'),
  'expiration?': type('string').describe('Timestamp of user expiration.'),
  'firstLogin?': type('boolean').describe('`true` if the user has logged into the system.'),
  'homePath?': type('string').describe("Path to the user's home folder."),
  'locked?': type('boolean').describe('`true` if the user is locked and cannot log in.'),
  modified: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of user modification.'),
  nickname: type('string').describe('Nickname of the user.'),
  onboarding: type('boolean').describe(
    'Whether the onboarding help system is enabled for this user. `true` means that additional help popups are displayed in the web application for this user.',
  ),
  permissions: UserPermissionsSchema,
  role: type("'user' | 'admin' | 'master'").describe("User's access level"),
  status: type('0 | 1').describe(
    'Indicates user activity status. `0` means the user is locked and cannot log in. `1` means the user is active and can log in.',
  ),
  timeZone: type('string').describe(
    "User's timezone. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.",
  ),
  username: type('string').describe('Username of the user.'),
  homeResource: 'unknown',
})
  .describe('Attributes of the user including expiration, home directory, and permissions. ')
  .configure({ ref: 'UserAttributes' })

export type UserAttributes = typeof UserAttributesSchema.infer

export const UserSchema = type({
  'attributes?': UserAttributesSchema,
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the user.',
  ),
  'relationships?': type({
    'homeResource?': type({
      'data?': type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of home directory resource.'),
        'type?': type("'resource'").describe('Type is resource.'),
      }),
    }),
    ownerAccount: type({
      'data?': type({
        'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'ID of the account.',
        ),
        'type?': type("'account'").describe('Type is account.'),
      }),
    }),
  }).describe('Home resource and owner account relationship data for the user. '),
  'type?': type('string').describe('Type of object being returned. Always "user"'),
})
  .describe('Object contains user properties.')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const AccountResponseSchema = type({
  'data?': AccountSchema,
  'included?': type(UserSchema)
    .array()
    .describe(
      'Array can contain objects specified in include param of the get call e.g User object',
    ),
  'responseStatus?': 'number.integer',
}).configure({ ref: 'AccountResponse' })

export type AccountResponse = typeof AccountResponseSchema.infer

export const EmailListAttributesSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created datetime'),
  'emails?': type('string[]').describe('Recipient emails in the email list'),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Modified datetime'),
  'name?': type('string').describe('Short title for email list'),
})
  .describe('Information for the email list, including its short title and recipient emails')
  .configure({ ref: 'EmailListAttributes' })

export type EmailListAttributes = typeof EmailListAttributesSchema.infer

export const RelationshipDataSchema = type({
  'id?': type('number.integer').describe('ID number of related record'),
  'type?': type('string').describe('Kind of record'),
})
  .describe('Identifying info for related record')
  .configure({ ref: 'RelationshipData' })

export type RelationshipData = typeof RelationshipDataSchema.infer

export const EmailListOwnerUserSchema = type({ 'data?': RelationshipDataSchema })
  .describe('Information for user who owns the email list')
  .configure({ ref: 'EmailListOwnerUser' })

export type EmailListOwnerUser = typeof EmailListOwnerUserSchema.infer

export const EmailListRelationshipsSchema = type({ 'ownerUser?': EmailListOwnerUserSchema })
  .describe('Related record summary info')
  .configure({ ref: 'EmailListRelationships' })

export type EmailListRelationships = typeof EmailListRelationshipsSchema.infer

export const EmailListSchema = type({
  'attributes?': EmailListAttributesSchema,
  'id?': type('number.integer').describe('ID of the email list'),
  'relationships?': EmailListRelationshipsSchema,
  'type?': type('string').describe('Type of record. "emailList"'),
})
  .describe('A single email group list')
  .configure({ ref: 'EmailList' })

export type EmailList = typeof EmailListSchema.infer

export const EmailListCollectionResponseSchema = type({
  'data?': type(EmailListSchema).array(),
  'included?': type(UserSchema).array(),
  'responseStatus?': type('number.integer').describe('Http status of response'),
  'returnedResults?': 'number.integer >= 0',
  'totalResults?': 'number.integer >= 0',
})
  .describe('Response object for list of email lists')
  .configure({ ref: 'EmailListCollectionResponse' })

export type EmailListCollectionResponse = typeof EmailListCollectionResponseSchema.infer

export const EmailListResponseSchema = type({
  'data?': EmailListSchema,
  'included?': type(UserSchema).array(),
  'responseStatus?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Http Status code',
  ),
})
  .describe('Response object for a single email list.')
  .configure({ ref: 'EmailListResponse' })

export type EmailListResponse = typeof EmailListResponseSchema.infer

export const EmptyResponseSchema = type({
  'data?': 'string[]',
  'responseStatus?': type('number.integer').describe('Http status code of the response. '),
}).configure({ ref: 'EmptyResponse' })

export type EmptyResponse = typeof EmptyResponseSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('Specific internal error string.'),
  'detail?': type('string').describe(
    'human-readable explanation specific to this occurrence of the problem.',
  ),
  'meta?': type({}).describe(
    'Meta object containing non-standard meta-information about the error.',
  ),
  'title?': type('string').describe('Human readable summary of the problem.'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FormFieldSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the form field. ',
  ),
  'name?': type('string').describe('Label of the field.'),
  'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order that field appears on the form, starting from 0',
  ),
  'settings?': type({
    'description?': type('string').describe('Secondary description of field.'),
    'isRequired?': type('boolean').describe(
      'Whether this field must be completed before form can be submitted',
    ),
    'senderEmail?': 'boolean',
    'useAsFolderName?': type('boolean').describe(
      'Whether to place submitted files into a subfolder named the contents of this field. Only takes effect when the `fileDropCreateFolders` parameter on the receive folder is `true`. `isRequired` must be set to `true` if this setting is `true`.',
    ),
    'width?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('How much of the available width the field should occupy'),
  }).describe('Advanced field settings'),
  'type?': type("'email' | 'textarea' | 'name' | 'text'").describe('Field type'),
}).configure({ ref: 'FormField' })

export type FormField = typeof FormFieldSchema.infer

export const FormAttributesSchema = type({
  'cssStyles?': type('string').describe('CSS Styles of the form.'),
  'elements?': type(FormFieldSchema).array().describe('Array of form fields defined for the form'),
  'formDescription?': type('string').describe('Text that appears at the top of a receive form'),
  'submitButtonText?': type('string').describe(
    'Text that appears on the submit button for the form',
  ),
  'successMessage?': type('string').describe(
    'Message displayed to submitter after files are uploaded',
  ),
})
  .describe("Attributes of the form including it's included fields and css styles")
  .configure({ ref: 'FormAttributes' })

export type FormAttributes = typeof FormAttributesSchema.infer

export const FormSchema = type({
  'attributes?': FormAttributesSchema,
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the form.',
  ),
  'relationships?': type({
    'share?': type({
      'data?': type({
        'id?': type('number.integer').describe('ID of the share. '),
        'type?': type("'share'").describe('Type is share. '),
      }),
    }),
  }).describe('Share relationship data of the form. '),
  'type?': type('string').describe('Type is "form".'),
})
  .describe('Regular form object.')
  .configure({ ref: 'Form' })

export type Form = typeof FormSchema.infer

export const FormEntryFieldSchema = type({
  'name?': type('string').describe('Field name'),
  'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Field order in the form',
  ),
  'value?': type('string').describe('Field value'),
})
  .describe('Attributes of the form including its included fields and css styles')
  .configure({ ref: 'FormEntryField' })

export type FormEntryField = typeof FormEntryFieldSchema.infer

export const FormEntrySchema = type({
  'attributes?': type({
    'created?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp of the submission'),
    'fields?': type(FormEntryFieldSchema).array(),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Timestamp of the field modified date'),
    'paths?': type('string[]').describe('Full paths to files associated with the form submission'),
    'status?': type("'pending' | 'completed'").describe('Form entry status'),
  }),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Form entry id'),
  'type?': type('string').describe('Type of item. "formEntry"'),
})
  .describe('Contains the data submitted for a form.')
  .configure({ ref: 'FormEntry' })

export type FormEntry = typeof FormEntrySchema.infer

export const FormEntryResponseSchema = type({
  'data?': type(FormEntrySchema).array().describe('Object submissions data for form.'),
  'responseStatus?': type('number.integer').describe('Http status code of the response. '),
  'returnedResults?': type('number.integer').describe('Number of returned results. '),
  'totalResults?': type('number.integer').describe('Total results found. '),
})
  .describe('Response object of the form data.')
  .configure({ ref: 'FormEntryResponse' })

export type FormEntryResponse = typeof FormEntryResponseSchema.infer

export const FormFieldUploadAreaSchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the form field. ',
  ),
  'name?': type('string').describe('Label of the field (not used).'),
  'order?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Order that field appears on the form, starting from 0',
  ),
  'settings?': type({
    'fileTypes?': type('string').describe(
      'File types that can be uploaded. Comma-delimited string of MIME file types.',
    ),
  }).describe('Advanced field settings'),
  'type?': type("'upload_area'").describe('Type is upload_area.'),
}).configure({ ref: 'FormFieldUploadArea' })

export type FormFieldUploadArea = typeof FormFieldUploadAreaSchema.infer

export const ShareMessageSchema = type({
  'body?': type('string').describe('Share invitation message text.'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of message creation.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Message id.',
  ),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of message modification.'),
  'shareId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of associated share',
  ),
  'subject?': type('string').describe('Share invitation message subject.'),
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID who generated share invite',
  ),
}).configure({ ref: 'ShareMessage' })

export type ShareMessage = typeof ShareMessageSchema.infer

export const ShareRecipientSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of adding recipient to the share.'),
  'email?': type('string').describe('Recipient email address.'),
  'hash?': type('string').describe('Share hash.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the recipient.',
  ),
  'received?': type('true | false').describe(
    'Set to true if recipient has accessed the share. Note this is set to true when the recipient clicks the link to access the share; not when they download a file.',
  ),
  'sent?': type('true | false').describe('Set to true if invite email was sent; false otherwise.'),
  'shareId?': type('string').describe('ID of the share that the recipoient belongs to.'),
  'type?': type("'owner' | 'direct'").describe('Type of the recipient.'),
}).configure({ ref: 'ShareRecipient' })

export type ShareRecipient = typeof ShareRecipientSchema.infer

export const ShareAttributesSchema = type({
  'accessDescription?': type('string').describe('Description of the share access rights.'),
  'accessMode?': AccessModeSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of share creation.'),
  'embed?': type('boolean').describe('True if share can be embedded.'),
  'expiration?': type('string').describe('Expiration date of the share.'),
  'expired?': type('true | false').describe('True if the share has expired.'),
  'fileDropCreateFolders?': type('true | false').describe(
    'Flag to show if separate folders should be created for each file upload to receive folder.',
  ),
  'formId?': type('number.integer').describe('ID of the form.'),
  'hasNotification?': type('true | false').describe('True if share has notification.'),
  'hasPassword?': type('true | false').describe('True if the share has password.'),
  'hash?': type('string').describe('Share hash.'),
  'inherited?': type('true | false').describe('True if share inherited from parent folder.'),
  'messages?': type(ShareMessageSchema).array().describe('Array of invitation messages.'),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Timestamp of share modification. Can be `null` if it wasn't modified."),
  'name?': type('string').describe('Share name.'),
  'ownerHash?': type('string').describe("Share owner's hash."),
  'paths?': type('string[]').describe('Path to the shared resource in your account.'),
  'public?': type('true | false').describe('True if the share has a public url.'),
  'recipients?': type(ShareRecipientSchema).array().describe('Array of recipients.'),
  'requireEmail?': type('boolean').describe('True if share requires email to access.'),
  'resent?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Invitations resent date. Can be `null` if resent never happened.'),
  'status?': type('0 | 1').describe('Share activity status. Can be active (1) or deactivated (0).'),
  'trackingStatus?': type("'complete' | 'incomplete' | 'pending'").describe(
    "Checks recipient received status and returns whether it's been received (`complete`,) partial received (`incomplete`,) or not received yet (`pending`.)",
  ),
  'type?': type("'shared_folder' | 'send' | 'receive'").describe('Type of share.'),
})
  .describe('Attributes of the share including the name, path and share recipients. ')
  .configure({ ref: 'ShareAttributes' })

export type ShareAttributes = typeof ShareAttributesSchema.infer

export const ShareSchema = type({
  'attributes?': ShareAttributesSchema,
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the share.',
  ),
  'relationships?': type({
    'messages?': type(
      type({
        'data?': type({
          'id?': type('number.integer').describe('ID of the message.'),
          'type?': type("'message'").describe('Type is message. '),
        }),
      }),
    ).array(),
    'notifications?': type(
      type({
        'data?': type({
          'id?': type('number.integer').describe('ID of the notification. '),
          'type?': type("'notification'").describe('Type is notification. '),
        }),
      }),
    ).array(),
    'owner?': type({
      'data?': type({
        'id?': type('number.integer').describe('ID of the owner.'),
        'type?': type('string').describe('Type is user.'),
      }),
    }),
    'resources?': type(
      type({
        'data?': type({
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the shared resource.'),
          'type?': type("'resource'").describe('Type is resource. '),
        }),
      }),
    ).array(),
  }).describe('Message, owner, resource, and notification relationships of the share. '),
  'type?': type("'share'").describe('Type of the share. '),
})
  .describe('Object contains share properties.')
  .configure({ ref: 'Share' })

export type Share = typeof ShareSchema.infer

export const FormResponseSchema = type({
  'data?': FormSchema,
  'included?': type(ShareSchema).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response. '),
})
  .describe('Response object for forms.')
  .configure({ ref: 'FormResponse' })

export type FormResponse = typeof FormResponseSchema.infer

export const NotificationRecipientSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of adding notification recipient.'),
  'email?': type('string').describe('Recipient email.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the recipient.',
  ),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of notification recipient modification.'),
  'notificationId?': type('number.integer').describe(
    'ID of the notification that the recipient belongs to.',
  ),
}).configure({ ref: 'NotificationRecipient' })

export type NotificationRecipient = typeof NotificationRecipientSchema.infer

export const NotificationAttributesSchema = type({
  'action?': type("'upload' | 'download' | 'delete' | 'all'").describe(
    'Action that triggers notification.',
  ),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of notifiction creation.'),
  'message?': type('string').describe(
    'Custom message that will be sent to the notification recipients.',
  ),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of notification modification.'),
  'name?': type('string').describe('Name of the item that the notification is set on.'),
  'path?': type('string').describe('Path to the item that the notification is set on.'),
  'readableDescription?': type('string').describe(
    'Human readable description of the notification.',
  ),
  'readableDescriptionWithoutPath?': type('string').describe(
    'Human readable description of the notification without item path.',
  ),
  'recipients?': type(NotificationRecipientSchema).array().describe('Notification recipients.'),
  'sendEmail?': type('true | false').describe(
    'Whether or not an email will send when the notification is triggered.',
  ),
  'shareId?': type('string').describe('ID of the share that the notification belogns to.'),
  'type?': type(
    "'file' | 'folder' | 'shared_folder' | 'send_receipt' | 'share_receipt' | 'file_drop'",
  ).describe('Type of the resource the notification is attached to. '),
  'userId?': type('string').describe('ID of the user that the notification belongs to.'),
  'usernames?': type('string[]').describe('Detail on which users can trigger the notification.'),
})
  .describe('Attributes for the notification including the path, recipients, and share data. ')
  .configure({ ref: 'NotificationAttributes' })

export type NotificationAttributes = typeof NotificationAttributesSchema.infer

export const NotificationSchema = type({
  'attributes?': NotificationAttributesSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'relationships?': type({
    'ownerUser?': type({ 'data?': type({ 'id?': 'number.integer', 'type?': "'user'" }) }),
    'resource?': type({
      'data?': type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': 'string',
      }),
    }),
    'share?': type({
      'data?': type({
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string',
      }),
    }),
  }),
  'type?': 'string',
})
  .describe('Object containing notification properties.')
  .configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const ResourceAttributesSchema = type({
  'accessedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date-time of the time when resource was accessed.'),
  'accessedTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UNIX timestamp of last access',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date-time of resource creation.'),
  'createdBy?': type('string').describe('Username of the creator.'),
  'createdTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UNIX timestamp of resource creation',
  ),
  'extension?': type('string').describe(
    'Resource extension. Property exists only if resource `type` is file.',
  ),
  'fileCount?': type('number.integer').describe(
    'Number of files within folder. null if resource type is a file.',
  ),
  'hash?': type('string').describe('Unique hash of the resource.'),
  'name?': type('string').describe('Resource name, e.g. the name of the file or folder.'),
  'path?': type('string').describe('Full path to the resource.'),
  'previewable?': type('true | false').describe(
    'Can resource be previewed. Property equals `null` if resource `type` is dir.',
  ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Resource size in bytes'),
  'type?': type("'file' | 'dir'").describe('Type of the resource.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date-time of resource modification.'),
  'updatedTime?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UNIX timestamp of resource modification',
  ),
  'uploadDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of resource upload.'),
})
  .describe('Attributes of resource')
  .configure({ ref: 'ResourceAttributes' })

export type ResourceAttributes = typeof ResourceAttributesSchema.infer

export const ResourceSchema = type({
  'attributes?': ResourceAttributesSchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'relationships?': type({
    'directFile?': type({
      'data?': type({
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string',
      }),
    }),
    'notifications?': type(
      type({
        'data?': type({
          'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'type?': 'string',
        }),
      }),
    ).array(),
    'parentResource?': type({
      'data?': type({
        'id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'type?': 'string',
      }),
    }),
    'share?': type({
      'data?': type({
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string',
      }),
    }),
  }),
  'type?': type("'resource'").describe('Type of item. "resource"'),
})
  .describe('All properties of the resource.')
  .configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const NotificationCollectionResponseSchema = type({
  'data?': type(NotificationSchema).array(),
  'included?': type(type(type(ShareSchema).or(UserSchema)).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
  'returnedResults?': type('number.integer').describe('Number of returned results.'),
  'totalResults?': type('number.integer').describe('Total results found. '),
})
  .describe('Response object for notifications collection.')
  .configure({ ref: 'NotificationCollectionResponse' })

export type NotificationCollectionResponse = typeof NotificationCollectionResponseSchema.infer

export const NotificationResponseSchema = type({
  'data?': NotificationSchema,
  'included?': type(type(type(ShareSchema).or(UserSchema)).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
})
  .describe('Response object for notifications.')
  .configure({ ref: 'NotificationResponse' })

export type NotificationResponse = typeof NotificationResponseSchema.infer

export const PreviewFileSchema = type({
  'attributes?': type({
    'image?': type('string').describe('Binary image content, base64 encoded.'),
    'imageHash?': type('string').describe('hash of the image.'),
    'pageCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Amount of pages available in the file. Used only for multipage documents.',
    ),
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Size of the image in bytes.'),
  }),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': 'string',
})
  .describe('Object with preview image properties.')
  .configure({ ref: 'PreviewFile' })

export type PreviewFile = typeof PreviewFileSchema.infer

export const PreviewFileResponseSchema = type({
  'data?': PreviewFileSchema,
  'responseStatus?': type('number.integer').describe('HTTP Status Code'),
})
  .describe('Response object for preview file')
  .configure({ ref: 'PreviewFileResponse' })

export type PreviewFileResponse = typeof PreviewFileResponseSchema.infer

export const ResourceCollectionResponseSchema = type({
  'data?': type(ResourceSchema).array(),
  'included?': type(
    type(
      type(type(type(UserSchema).or(AccountSchema)).or(ResourceSchema)).or(NotificationSchema),
    ).or(ShareSchema),
  ).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
  'returnedResults?': type('number.integer').describe('Count of returned results.'),
  'totalResults?': type('number.integer').describe('Total count of results found.'),
})
  .describe('Response object for collection of resources.')
  .configure({ ref: 'ResourceCollectionResponse' })

export type ResourceCollectionResponse = typeof ResourceCollectionResponseSchema.infer

export const ResourceCopyMoveSchema = type({
  'data?': ResourceSchema,
  'meta?': type({}).describe(
    'Meta object containing non-standard meta-information about the operation.',
  ),
})
  .describe('Resource which was successfully copied or moved.')
  .configure({ ref: 'ResourceCopyMove' })

export type ResourceCopyMove = typeof ResourceCopyMoveSchema.infer

export const ResourceDeleteSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'meta?': type({}).describe(
    'Meta object containing non-standard meta-information about the delete operation.',
  ),
  'type?': type("'resource'").describe('Type of item. "resource"'),
})
  .describe('All properties of the resource delete object')
  .configure({ ref: 'ResourceDelete' })

export type ResourceDelete = typeof ResourceDeleteSchema.infer

export const ResourceMultiResponseSchema = type({
  'responses?': type(type(ResourceDeleteSchema).or(ErrorSchema)).array(),
}).configure({ ref: 'ResourceMultiResponse' })

export type ResourceMultiResponse = typeof ResourceMultiResponseSchema.infer

export const ResourceResponseSchema = type({
  'data?': ResourceSchema,
  'included?': type(
    type(
      type(type(type(UserSchema).or(AccountSchema)).or(ResourceSchema)).or(NotificationSchema),
    ).or(ShareSchema),
  ).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response. '),
})
  .describe('Response object for resources.')
  .configure({ ref: 'ResourceResponse' })

export type ResourceResponse = typeof ResourceResponseSchema.infer

export const SSHKeyAttributesSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date-time the SSH Key was created.'),
  'fingerprint?': type('string').describe(
    'The Key Fingerprint. The fingerprint can be used to identify and keep track of the key without exposing the actual credential. ',
  ),
  'lastLogin?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date-time the SSH Key was last used to access ExaVault. '),
}).configure({ ref: 'SSHKeyAttributes' })

export type SSHKeyAttributes = typeof SSHKeyAttributesSchema.infer

export const SSHKeySchema = type({
  'attributes?': SSHKeyAttributesSchema,
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the key.',
  ),
  'relationships?': type({
    'ownerUser?': type({ 'data?': type({ 'id?': 'number.integer', 'type?': 'string' }) }),
  }),
  'type?': type("'sshKey'").describe('Type of the object. '),
})
  .describe('Object representing an SSH Key associated with a user.')
  .configure({ ref: 'SSHKey' })

export type SSHKey = typeof SSHKeySchema.infer

export const SSHKeyCollectionResponseSchema = type({
  'data?': type(SSHKeySchema).array(),
  'included?': type(UserSchema).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
  'returnedResults?': type('number.integer').describe('Number of returned results.'),
  'totalResults?': type('number.integer').describe('Total results found. '),
}).configure({ ref: 'SSHKeyCollectionResponse' })

export type SSHKeyCollectionResponse = typeof SSHKeyCollectionResponseSchema.infer

export const SSHKeyResponseSchema = type({
  'data?': SSHKeySchema,
  'included?': type(UserSchema).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
}).configure({ ref: 'SSHKeyResponse' })

export type SSHKeyResponse = typeof SSHKeyResponseSchema.infer

export const SessionActivityEntrySchema = type({
  'attributes?': type({
    'bytesTransferred?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'created?': 'string',
    'duration?': 'number.integer',
    'fileName?': 'string',
    'fileSource?': 'string',
    'ipAddress?': 'string',
    'operation?': 'string',
    'protocol?': 'string',
    'sessionId?': 'string',
    'status?': 'string',
    'username?': 'string',
  }),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': "'sessionActivity'",
})
  .describe('Single entry of session activity')
  .configure({ ref: 'SessionActivityEntry' })

export type SessionActivityEntry = typeof SessionActivityEntrySchema.infer

export const SessionActivityResponseSchema = type({
  'data?': type(SessionActivityEntrySchema).array(),
  'responseStatus?': 'number.integer',
  'returnedResults?': 'number.integer',
  'totalResults?': 'number.integer',
})
  .describe('Session activity list response')
  .configure({ ref: 'SessionActivityResponse' })

export type SessionActivityResponse = typeof SessionActivityResponseSchema.infer

export const ShareCollectionResponseSchema = type({
  'data?': type(ShareSchema).array(),
  'included?': type(type(type(UserSchema).or(NotificationSchema)).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
  'returnedResults?': type('number.integer').describe('Number of returned results.'),
  'totalResults?': type('number.integer').describe('Total results found. '),
}).configure({ ref: 'ShareCollectionResponse' })

export type ShareCollectionResponse = typeof ShareCollectionResponseSchema.infer

export const ShareRecipientsResponseSchema = type({
  'data?': 'string.email[]',
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
}).configure({ ref: 'ShareRecipientsResponse' })

export type ShareRecipientsResponse = typeof ShareRecipientsResponseSchema.infer

export const ShareResponseSchema = type({
  'data?': ShareSchema,
  'included?': type(type(type(UserSchema).or(NotificationSchema)).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
})
  .describe('Response object for shares.')
  .configure({ ref: 'ShareResponse' })

export type ShareResponse = typeof ShareResponseSchema.infer

export const UserCollectionResponseSchema = type({
  'data?': type(UserSchema).array(),
  'included?': type(type(AccountSchema).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response. '),
  'returnedResults?': type('number.integer').describe('Number of results returned.'),
  'totalResults?': type('number.integer').describe('Total results found.'),
}).configure({ ref: 'UserCollectionResponse' })

export type UserCollectionResponse = typeof UserCollectionResponseSchema.infer

export const UserResponseSchema = type({
  'data?': UserSchema,
  'included?': type(type(AccountSchema).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http code for the response.'),
})
  .describe('Response object for users.')
  .configure({ ref: 'UserResponse' })

export type UserResponse = typeof UserResponseSchema.infer

export const WebhookTriggersSchema = type({
  'resources?': type({
    'compress?': type('boolean').describe(
      'Send webhook messages when resources are compressed into an archive.',
    ),
    'copy?': type('boolean').describe('Send webhook messages when resources are copied.'),
    'createFolder?': type('boolean').describe(
      'Send webhook messages when a new folder is created.',
    ),
    'delete?': type('boolean').describe('Send webhook messages when resources are deleted'),
    'download?': type('boolean').describe('Send webhook messages when resources are downloaded.'),
    'extract?': type('boolean').describe(
      'Send webhook messages when resources are extracted from an archive.',
    ),
    'move?': type('boolean').describe('Send webhook messages when resources are moved.'),
    'rename?': type('boolean').describe('Send webhook messages when resources are renamed.'),
    'upload?': type('boolean').describe('Send webhook messages when resources are uploaded.'),
  }),
  'shares?': type({
    'formSubmit?': type('boolean').describe(
      'Send webhook messages when a receive folder form is submitted.',
    ),
  }),
}).configure({ ref: 'WebhookTriggers' })

export type WebhookTriggers = typeof WebhookTriggersSchema.infer

export const WebhookAttributesSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when webhook configuration was added to system.'),
  'endpointUrl?': type('string.url').describe(
    'The endpoint is where the webhook request will be sent.',
  ),
  'failed?': type('boolean').describe(
    'Whether webhook has been disabled for too many consecutive failures',
  ),
  'modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when webhook configuration was last modified'),
  'responseVersion?': type("'v1' | 'v2'").describe(
    'The version of webhook request to send to the endpoint URL',
  ),
  'triggers?': WebhookTriggersSchema,
  'verificationToken?': type('string').describe('Token for verifying sender is ExaVault'),
}).configure({ ref: 'WebhookAttributes' })

export type WebhookAttributes = typeof WebhookAttributesSchema.infer

export const WebhookSchema = type({
  'attributes?': WebhookAttributesSchema,
  'id?': 'number.integer',
  'relationships?': type({
    'ownerAccount?': type({
      'data?': type({
        'id?': type('number.integer').describe('Account ID'),
        'type?': type('string').describe('Type of thing it is "account"'),
      }),
    }),
    'resource?': type({
      'data?': type({
        'id?': type('number.integer').describe('ID of the resource associated with the webhook'),
        'type?': type('string').describe('Type of thing it is. "resource"'),
      }),
    }),
  }),
  'type?': type('string').describe('Type of thing it is. "webhook"'),
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const WebhookActivityAttributesV1Schema = type({
  'accountId?': type('string').describe('Unique ID of account'),
  'attemptId?': type('string').describe('Event - retry identifier'),
  'created?': type('string').describe('Date and time of webhook message being generated by system'),
  'details?': type({
    'accountName?': type('string').describe('Account master username'),
    'attempt?': type('number.integer').describe('Number of times the system has attempted to send'),
    'attemptId?': type('string').describe('Entry - retry identifier'),
    'event?': type('string').describe('Type of related activity'),
    'protocol?': type('string').describe('Type of connection used for related activity'),
    'username?': type('string').describe(
      'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
    ),
  }),
  'endpointUrl?': type('string.url').describe('The URL the message was sent to'),
  'event?': type(
    "'resources.upload' | 'resources.download' | 'resources.delete' | 'resources.rename' | 'resources.copy' | 'resources.move' | 'resources.compress' | 'resources.extract' | 'resources.createFolder' | 'shares.formSubmit'",
  ).describe('Event type'),
  'ipAddress?': type('string').describe('IP Address of related activity'),
  'resend?': type('boolean').describe('Whether this attempt was a re-send of a previous attempt'),
  'resourcePath?': type('string').describe('Path of resource that matched webhook'),
  'response?': type('string').describe('Body of web response returned by webhook listener'),
  'status?': type('number.integer').describe('HTTP Status Code returned by webhook listener'),
  'username?': type('string').describe('Username of related activity'),
  'webhookFormat?': type('string').describe('What version of webhook message is being sent `v1`'),
  'webhookId?': type('number.integer').describe('Unique ID of webhook configuration'),
  'webhookPath?': type('string').describe('Path that webhook is watching'),
}).configure({ ref: 'WebhookActivityAttributesV1' })

export type WebhookActivityAttributesV1 = typeof WebhookActivityAttributesV1Schema.infer

export const WebhookActivityAttributesV2Schema = type({
  'accountId?': type('string').describe('Unique ID of account'),
  'attemptId?': type('string').describe('Event - retry identifier'),
  'created?': type('string').describe('Date and time of webhook message being generated by system'),
  'details?': type({
    'accountName?': type('string').describe('Account master username'),
    'attemptId?': type('string').describe('Entry - retry identifier'),
    'event?': type('string').describe('Type of related activity'),
    'eventData?': type({
      'formDetails?': type(type({})).array(),
      'resources?': type(
        type({
          'accessedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time resource was most recently downloaded'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time of resource creation'),
          'createdBy?': type('string').describe('Username who originally created resource'),
          'fileCount?': type('number.integer').describe(
            'Number of resources contained in this folder. If this is a file, fileCount is null',
          ),
          'hash?': type('string').describe('Resource hash value'),
          'id?': type('number.integer').describe('Resource ID'),
          'name?': type('string').describe('Resource name'),
          'path?': type('string').describe('Full path to resource'),
          'previewable?': type('boolean').describe('Whether the resource can be previewed'),
          'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Size of resource in bytes',
          ),
          'type?': type('string').describe('Type of resource `file` or `dir`'),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time resource was most recently changed'),
          'uploadDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date resource was first uploaded'),
        }),
      ).array(),
      'share?': type(
        type({
          'accessDescription?': type('string').describe(
            'Human readable description of what visitors are allowed to do with the receive folder',
          ),
          'accessMode?': AccessModeSchema,
          'assets?': type('string[]').describe('List of items included in the share'),
          'created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and ti'),
          'embed?': type('boolean').describe(
            'Whether the receive folder can be embedded within a web page',
          ),
          'expiration?': type('string').describe(
            'Date and time when the receive folder will no longer be ',
          ),
          'expired?': type('boolean').describe('Whether access to the receive folder has expired'),
          'fileDropCreateFolders?': type('boolean').describe(
            'Whether files should be automatically placed in subfolders of the receive folder',
          ),
          'formId?': type('number.integer').describe('ID of the associated form'),
          'hasNotification?': type('boolean').describe(
            'Whether delivery receipts are enabled for this share',
          ),
          'hasPassword?': type('boolean').describe(
            'Whether the receive folder requires visitors to enter a password',
          ),
          'hash?': type('string').describe('Hash value of the receive'),
          'id?': type('number.integer').describe('Unique ID of associated receive folder'),
          'inherited?': type('boolean').describe(
            'Whether this share is inherited from a parent fol',
          ),
          'isPublic?': type('boolean').describe(
            'Whether visitors can acccess the receive folder without an invitation link',
          ),
          'messages?': type(ShareMessageSchema)
            .array()
            .describe('Invitation messages sent for receive folder'),
          'modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date and time when the share was last changed'),
          'name?': type('string').describe('Name of receiv'),
          'ownerHash?': type('string').describe('Hash value of the user who "owns" the receive fo'),
          'paths?': type('string[]').describe('List'),
          'recipients?': type(ShareRecipientSchema)
            .array()
            .describe('List of recipients invited  to the receive folder'),
          'requireEmail?': type('boolean').describe(
            'Whether visitors must enter their email addresses to access the receive folder',
          ),
          'resent?': type('boolean').describe(
            'Whether invitations to the receive folder have been re-sent to recipients',
          ),
          'status?': type('number.integer').describe('1 if share is active. 0 if not.'),
          'trackingStatus?': type('string').describe(
            'Status of invitations sent for this receive folder',
          ),
          'type?': type('string').describe('Type of share **"receive"**'),
        }),
      ).array(),
      'transferStatus?': type('string').describe(
        'For uploads, and downloads, whether the file transferred OK. `success` means the transfer did not have errors',
      ),
    }),
    'eventTimestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date and time event originally took place'),
    'ipAddress?': type('string').describe('IP address of related activity'),
    'protocol?': type('string').describe('Type of connection used for related activity'),
    'username?': type('string').describe(
      'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
    ),
  }),
  'endpointUrl?': type('string.url').describe('The URL the message was sent to'),
  'event?': type(
    "'resources.upload' | 'resources.download' | 'resources.delete' | 'resources.rename' | 'resources.copy' | 'resources.move' | 'resources.compress' | 'resources.extract' | 'resources.createFolder' | 'shares.formSubmit'",
  ).describe('Event type'),
  'ipAddress?': type('string').describe('IP Address of related activity'),
  'resend?': type('boolean').describe('Whether this attempt was a re-send of a previous attempt'),
  'resourcePath?': type('string').describe('Path of resource that matched webhook'),
  'response?': type('string').describe('Body of web response returned by webhook listener'),
  'status?': type('number.integer').describe('HTTP Status Code returned by webhook listener'),
  'username?': type('string').describe('Username of related activity'),
  'webhookFormat?': type('string').describe('What version of webhook message is being sent `v2`'),
  'webhookId?': type('number.integer').describe('Unique ID of webhook configuration'),
  'webhookPath?': type('string').describe('Path that webhook is watching'),
}).configure({ ref: 'WebhookActivityAttributesV2' })

export type WebhookActivityAttributesV2 = typeof WebhookActivityAttributesV2Schema.infer

export const WebhookActivityEntrySchema = type({
  'attributes?': type(
    type(WebhookActivityAttributesV2Schema).and({ webhookFormat: "'WebhookActivityAttributesV2'" }),
  ).or(
    type(WebhookActivityAttributesV1Schema).and({ webhookFormat: "'WebhookActivityAttributesV1'" }),
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': "'webhookActivity'",
}).configure({ ref: 'WebhookActivityEntry' })

export type WebhookActivityEntry = typeof WebhookActivityEntrySchema.infer

export const WebhookActivityResponseSchema = type({
  'data?': type(WebhookActivityEntrySchema).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response.'),
  'returnedResults?': type('number.integer').describe('Number of results returned. '),
  'totalResults?': type('number.integer').describe('Total results found.'),
})
  .describe('Session activity list response')
  .configure({ ref: 'WebhookActivityResponse' })

export type WebhookActivityResponse = typeof WebhookActivityResponseSchema.infer

export const WebhookCollectionResponseSchema = type({
  'data?': type(WebhookSchema).array(),
  'included?': type(type(AccountSchema).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response. '),
  'returnedResults?': type('number.integer').describe('Number of results returned.'),
  'totalResults?': type('number.integer').describe('Total results found.'),
}).configure({ ref: 'WebhookCollectionResponse' })

export type WebhookCollectionResponse = typeof WebhookCollectionResponseSchema.infer

export const WebhookResponseSchema = type({
  'data?': type(WebhookSchema).array(),
  'included?': type(type(AccountSchema).or(ResourceSchema)).array(),
  'responseStatus?': type('number.integer').describe('Http status code of the response. '),
}).configure({ ref: 'WebhookResponse' })

export type WebhookResponse = typeof WebhookResponseSchema.infer

export const AccessTokenParamParamsSchema = resolver(type('string'))
export const ApiKeyParamParamsSchema = resolver(type('string'))

export const AccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'accountOnboarding?': 'boolean',
          'allowedIpRanges?': type({ 'ipEnd?': 'string.ip.v4', 'ipStart?': 'string.ip.v4' }),
          'brandingSettings?': type({
            'companyName?': 'string',
            'customEmail?': 'string.email',
            'logo?': 'string',
            'logoExt?': 'string',
            'theme?': 'string',
          }),
          'complexPasswords?': 'boolean',
          'customSignature?': 'string',
          'emailContent?': 'string',
          'emailSubject?': 'string',
          'externalDomain?': 'unknown[]',
          'quotaNoticeThreshold?': 'number.integer',
          'secureOnly?': 'boolean',
          'showReferralLinks?': 'boolean',
        }),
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
