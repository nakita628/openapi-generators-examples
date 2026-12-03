import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccessModeSchema = Type.Object(
  {
    delete: Type.Optional(
      Type.Boolean({ description: 'Whether share allows visitors to delete contents' }),
    ),
    download: Type.Optional(
      Type.Boolean({ description: 'Whether share allows visitors to download' }),
    ),
    modify: Type.Optional(
      Type.Boolean({ description: 'Whether share allows visitors to rename or move contents.' }),
    ),
    upload: Type.Optional(Type.Boolean({ description: 'Whether share allows visitors to upload' })),
  },
  {
    ref: 'AccessMode',
    description: 'An object defining what a not-logged-in visitor can do with the share contents',
  },
)

export type AccessMode = Static<typeof AccessModeSchema>

export const BrandingSettingsSchema = Type.Object(
  {
    companyName: Type.Optional(Type.String({ examples: [null] })),
    customEmail: Type.Optional(Type.String({ format: 'email', examples: ['custom@example.com'] })),
    logo: Type.Optional(Type.String({ examples: ['examplelogo.png'] })),
    logoExt: Type.Optional(Type.String({ examples: ['png'] })),
    theme: Type.Optional(Type.String({ examples: ['default'] })),
    verifiedDomain: Type.Optional(Type.String()),
    verifiedDomainId: Type.Optional(Type.String()),
    verifiedDomainValid: Type.Optional(Type.Boolean()),
  },
  { ref: 'BrandingSettings' },
)

export type BrandingSettings = Static<typeof BrandingSettingsSchema>

export const PlanDetailsSchema = Type.Object(
  {
    apiKeys: Type.Optional(Type.Integer()),
    apiTokens: Type.Optional(Type.Integer()),
    colorSchema: Type.Optional(Type.Boolean()),
    customDomain: Type.Optional(Type.Boolean()),
    customName: Type.Optional(Type.Boolean()),
    directLinks: Type.Optional(Type.Boolean()),
    ipWhitelist: Type.Optional(Type.Boolean()),
    sharingOptions: Type.Optional(Type.Array(Type.String())),
    sshKeys: Type.Optional(Type.Integer()),
    storageAddOn: Type.Optional(Type.Integer()),
    unlimitedUsers: Type.Optional(Type.Boolean()),
    userExpiration: Type.Optional(Type.Boolean()),
    userImport: Type.Optional(Type.Boolean()),
    webhookOptions: Type.Optional(
      Type.Object({
        amount: Type.Optional(Type.Integer()),
        includeTriggers: Type.Optional(Type.String()),
        restrictionTypes: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  },
  { ref: 'PlanDetails' },
)

export type PlanDetails = Static<typeof PlanDetailsSchema>

export const QuotaSchema = Type.Object(
  {
    bandwidthLimit: Type.Optional(
      Type.Integer({ description: 'Total number of bytes that can be transferred per month.' }),
    ),
    bandwidthUsed: Type.Optional(
      Type.Integer({ description: 'Number of bytes transferred this month.' }),
    ),
    diskLimit: Type.Optional(
      Type.Integer({
        description:
          'Amount of disk space that the account has available to it. This may be increased by upgrading to a larger plan.',
        examples: [375809638400],
      }),
    ),
    diskUsed: Type.Optional(
      Type.Integer({
        description: 'Amount of disk space currently in use.',
        examples: [1225352192],
      }),
    ),
    noticeEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Should a quota warning be sent to the account owner when a threshold level of space utilization is reached?',
        examples: [true],
      }),
    ),
    noticeThreshold: Type.Optional(
      Type.Integer({
        description:
          'Treshold that triggers a quota notification. This represents the "percent full" your account must be before the quota notification is generated.',
        examples: [80],
      }),
    ),
    transactionsLimit: Type.Optional(
      Type.Integer({ description: 'Total number of transactions allowed in a 24-hour period.' }),
    ),
    transactionsNoticeEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether an email should be sent to the account owner up to once per day if transaction usage exceeds `transactionsNoticeThreshold` value.',
      }),
    ),
    transactionsNoticeThreshold: Type.Optional(
      Type.Integer({
        description:
          'Percent of daily transactions limit that will trigger an email if activity exceeds it.',
      }),
    ),
  },
  { ref: 'Quota' },
)

export type Quota = Static<typeof QuotaSchema>

export const AccountAttributesSchema = Type.Object(
  {
    accountName: Type.Optional(Type.String({ description: 'Name of the account' })),
    accountOnboarding: Type.Optional(
      Type.Boolean({
        description:
          'Whether the web application onboarding help is enabled for new users in the account.',
        examples: [false],
      }),
    ),
    allowedIp: Type.Optional(
      Type.Array(
        Type.Object({ ipEnd: Type.Optional(Type.String()), ipStart: Type.Optional(Type.String()) }),
        {
          description: 'Range of IP addresses allowed to access this account.',
          examples: [[{ ipEnd: '192.30.24.5', ipStart: '192.30.23.2' }]],
        },
      ),
    ),
    branding: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description:
          'Branding flag. Set to `true` if the account has branding functionality enabled.',
        examples: [true],
      }),
    ),
    brandingSettings: Type.Optional(BrandingSettingsSchema),
    clientId: Type.Optional(
      Type.Integer({
        description: '(ExaVault Use Only) Internal ID of the account in CMS.',
        examples: [1],
      }),
    ),
    complexPasswords: Type.Optional(
      Type.Boolean({
        description:
          'Flag to indicate whether the account requires complex passwords. Set to `true` to require complex passwords on all users and shares.',
        examples: [false],
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of account creation.',
        examples: ['2017-01-12T09:06:21Z'],
      }),
    ),
    customDomain: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description:
          'Custom domain flag. Set to `true` if account type allows custom domain functionality.',
        examples: [true],
      }),
    ),
    customSignature: Type.Optional(
      Type.String({
        description: 'Custom signature for all account emails users or recipients will receive.',
        examples: [null],
      }),
    ),
    externalDomains: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Custom domain used to brand this account.',
        examples: [[]],
      }),
    ),
    maxUsers: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of users the account can have. This can be increased by contacting ExaVault Support.',
        examples: [1000],
      }),
    ),
    modified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of account modification.',
        examples: ['2017-06-03T20:42:05Z'],
      }),
    ),
    planDetails: Type.Optional(PlanDetailsSchema),
    quota: Type.Optional(QuotaSchema),
    secureOnly: Type.Optional(
      Type.Boolean({
        description:
          'Flag to indicate whether the account disables connections via insecure protocols (e.g. FTP). Set to `true` to disable all traffic over port 21.',
        examples: [false],
      }),
    ),
    showReferralLinks: Type.Optional(
      Type.Boolean({
        description:
          'Flag to indicate showing of referrals links in the account. Set to `true` to include marketing messages in share invitations.',
        examples: [true],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(0)], {
        description:
          'Account status flag. A one (1) means the account is active; zero (0) means it is suspended.',
        examples: [1],
      }),
    ),
    userCount: Type.Optional(
      Type.Integer({ description: 'Current number of users on the account.', examples: [3] }),
    ),
    welcomeEmailContent: Type.Optional(
      Type.String({
        description: 'Content of welcome email each new user will receive.',
        examples: ['Welcome to your new account!'],
      }),
    ),
    welcomeEmailSubject: Type.Optional(
      Type.String({
        description: 'Subject of welcome email each new user will receive.',
        examples: ['ExaVault File Sharing Account'],
      }),
    ),
  },
  { ref: 'AccountAttributes', description: '' },
)

export type AccountAttributes = Static<typeof AccountAttributesSchema>

export const AccountSchema = Type.Object(
  {
    attributes: Type.Optional(AccountAttributesSchema),
    id: Type.Optional(Type.Integer({ description: 'Account ID', examples: [13758] })),
    relationships: Type.Optional(
      Type.Object({
        masterUser: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ description: 'ID of master user for account' })),
                type: Type.Optional(Type.Literal('user', { examples: ['user'] })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Optional(Type.Literal('account', { description: 'Type of item. "account"' })),
  },
  { ref: 'Account', description: 'Object contains all account properties.' },
)

export type Account = Static<typeof AccountSchema>

export const UserPermissionsSchema = Type.Object(
  {
    changePassword: Type.Boolean({ description: 'Change (own) password permission flag' }),
    delete: Type.Boolean({ description: 'Delete permission flag' }),
    deleteFormData: Type.Boolean({
      description:
        'Delete form data permission flag. If true, user can remove data that was submitted for a receive folder. This applies only to data submitted in the receive folder form, not the actual files uploaded.',
    }),
    download: Type.Boolean({ description: 'Download permission flag' }),
    list: Type.Boolean({ description: 'View folder contents permission flag' }),
    modify: Type.Boolean({ description: 'Modify permission flag' }),
    notification: Type.Boolean({ description: 'Notifications permission flag' }),
    share: Type.Boolean({ description: 'Sharing permission flag' }),
    upload: Type.Boolean({ description: 'Upload permission flag' }),
    viewFormData: Type.Boolean({
      description:
        'Access Form Data permission flag. If true, user can view submissions that have been stored for a receive folder. This includes any data submitted in the receive folder form.',
    }),
  },
  { ref: 'UserPermissions' },
)

export type UserPermissions = Static<typeof UserPermissionsSchema>

export const UserAttributesSchema = Type.Object(
  {
    accessTimestamp: Type.Optional(
      Type.String({
        description: 'Timestamp of most recent successful user login.',
        examples: ['2011-03-21T00:18:56-07:00'],
      }),
    ),
    accountName: Type.String({
      description: 'Name of the account this user belongs to.',
      examples: ['exampleaccount'],
    }),
    created: Type.String({
      format: 'date-time',
      description: 'Timestamp of user creation.',
      examples: ['2018-07-27T15:43:55-07:00'],
    }),
    email: Type.Optional(
      Type.String({
        description: 'Email address of the user.',
        examples: ['example@exavault.mail'],
      }),
    ),
    expiration: Type.Optional(
      Type.String({
        description: 'Timestamp of user expiration.',
        examples: ['2020-06-30T13:33:30-07:00'],
      }),
    ),
    firstLogin: Type.Optional(
      Type.Boolean({
        description: '`true` if the user has logged into the system.',
        examples: [false],
      }),
    ),
    homePath: Type.Optional(
      Type.String({ description: "Path to the user's home folder.", examples: ['/'] }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description: '`true` if the user is locked and cannot log in.',
        examples: [false],
      }),
    ),
    modified: Type.String({
      format: 'date-time',
      description: 'Timestamp of user modification.',
      examples: ['2018-07-29T15:43:55-07:00'],
    }),
    nickname: Type.String({ description: 'Nickname of the user.', examples: ['exampleuser'] }),
    onboarding: Type.Boolean({
      description:
        'Whether the onboarding help system is enabled for this user. `true` means that additional help popups are displayed in the web application for this user.',
      examples: [false],
    }),
    permissions: UserPermissionsSchema,
    role: Type.Union([Type.Literal('user'), Type.Literal('admin'), Type.Literal('master')], {
      description: "User's access level",
      examples: ['user'],
    }),
    status: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Indicates user activity status. `0` means the user is locked and cannot log in. `1` means the user is active and can log in.',
      examples: [1],
    }),
    timeZone: Type.String({
      description:
        "User's timezone. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.",
      examples: ['America/Chicago'],
    }),
    username: Type.String({ description: 'Username of the user.', examples: ['exampleuser'] }),
    homeResource: Type.Unknown(),
  },
  {
    ref: 'UserAttributes',
    description: 'Attributes of the user including expiration, home directory, and permissions. ',
  },
)

export type UserAttributes = Static<typeof UserAttributesSchema>

export const UserSchema = Type.Object(
  {
    attributes: Type.Optional(UserAttributesSchema),
    id: Type.Optional(Type.Integer({ description: 'ID of the user.', examples: [655621] })),
    relationships: Type.Optional(
      Type.Object(
        {
          homeResource: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({
                  id: Type.Optional(
                    Type.Integer({ description: 'ID of home directory resource.' }),
                  ),
                  type: Type.Optional(
                    Type.Literal('resource', {
                      description: 'Type is resource.',
                      examples: ['resource'],
                    }),
                  ),
                }),
              ),
            }),
          ),
          ownerAccount: Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ description: 'ID of the account.' })),
                type: Type.Optional(
                  Type.Literal('account', {
                    description: 'Type is account.',
                    examples: ['account'],
                  }),
                ),
              }),
            ),
          }),
        },
        { description: 'Home resource and owner account relationship data for the user. ' },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Type of object being returned. Always "user"',
        examples: ['user'],
      }),
    ),
  },
  { ref: 'User', description: 'Object contains user properties.' },
)

export type User = Static<typeof UserSchema>

export const AccountResponseSchema = Type.Object(
  {
    data: Type.Optional(AccountSchema),
    included: Type.Optional(
      Type.Array(UserSchema, {
        description:
          'Array can contain objects specified in include param of the get call e.g User object',
      }),
    ),
    responseStatus: Type.Optional(Type.Integer({ examples: [200] })),
  },
  { ref: 'AccountResponse' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const EmailListAttributesSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time', description: 'Created datetime' })),
    emails: Type.Optional(
      Type.Array(Type.String(), { description: 'Recipient emails in the email list' }),
    ),
    modified: Type.Optional(Type.String({ format: 'date-time', description: 'Modified datetime' })),
    name: Type.Optional(Type.String({ description: 'Short title for email list' })),
  },
  {
    ref: 'EmailListAttributes',
    description: 'Information for the email list, including its short title and recipient emails',
  },
)

export type EmailListAttributes = Static<typeof EmailListAttributesSchema>

export const RelationshipDataSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'ID number of related record' })),
    type: Type.Optional(Type.String({ description: 'Kind of record' })),
  },
  { ref: 'RelationshipData', description: 'Identifying info for related record' },
)

export type RelationshipData = Static<typeof RelationshipDataSchema>

export const EmailListOwnerUserSchema = Type.Object(
  { data: Type.Optional(RelationshipDataSchema) },
  { ref: 'EmailListOwnerUser', description: 'Information for user who owns the email list' },
)

export type EmailListOwnerUser = Static<typeof EmailListOwnerUserSchema>

export const EmailListRelationshipsSchema = Type.Object(
  { ownerUser: Type.Optional(EmailListOwnerUserSchema) },
  { ref: 'EmailListRelationships', description: 'Related record summary info' },
)

export type EmailListRelationships = Static<typeof EmailListRelationshipsSchema>

export const EmailListSchema = Type.Object(
  {
    attributes: Type.Optional(EmailListAttributesSchema),
    id: Type.Optional(Type.Integer({ description: 'ID of the email list' })),
    relationships: Type.Optional(EmailListRelationshipsSchema),
    type: Type.Optional(Type.String({ description: 'Type of record. "emailList"' })),
  },
  { ref: 'EmailList', description: 'A single email group list' },
)

export type EmailList = Static<typeof EmailListSchema>

export const EmailListCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(EmailListSchema)),
    included: Type.Optional(Type.Array(UserSchema)),
    responseStatus: Type.Optional(Type.Integer({ description: 'Http status of response' })),
    returnedResults: Type.Optional(Type.Integer({ minimum: 0 })),
    totalResults: Type.Optional(Type.Integer({ minimum: 0 })),
  },
  { ref: 'EmailListCollectionResponse', description: 'Response object for list of email lists' },
)

export type EmailListCollectionResponse = Static<typeof EmailListCollectionResponseSchema>

export const EmailListResponseSchema = Type.Object(
  {
    data: Type.Optional(EmailListSchema),
    included: Type.Optional(Type.Array(UserSchema)),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http Status code', examples: [200] }),
    ),
  },
  { ref: 'EmailListResponse', description: 'Response object for a single email list.' },
)

export type EmailListResponse = Static<typeof EmailListResponseSchema>

export const EmptyResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(Type.String(), { examples: [[]] })),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response. ', examples: [200] }),
    ),
  },
  { ref: 'EmptyResponse' },
)

export type EmptyResponse = Static<typeof EmptyResponseSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'Specific internal error string.', examples: ['<_ERROR_CODE>'] }),
    ),
    detail: Type.Optional(
      Type.String({
        description: 'human-readable explanation specific to this occurrence of the problem.',
        examples: ['<_DETAIL>'],
      }),
    ),
    meta: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Meta object containing non-standard meta-information about the error.',
          examples: ['<_META_OBJECT>'],
        },
      ),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Human readable summary of the problem.',
        examples: ['<_TITLE>'],
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const FormFieldSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'ID of the form field. ', examples: [1185] })),
    name: Type.Optional(
      Type.String({ description: 'Label of the field.', examples: ['Your Name'] }),
    ),
    order: Type.Optional(
      Type.Integer({
        description: 'Order that field appears on the form, starting from 0',
        examples: [0],
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ description: 'Secondary description of field.', examples: [null] }),
          ),
          isRequired: Type.Optional(
            Type.Boolean({
              description: 'Whether this field must be completed before form can be submitted',
              examples: [false],
            }),
          ),
          senderEmail: Type.Optional(Type.Boolean()),
          useAsFolderName: Type.Optional(
            Type.Boolean({
              description:
                'Whether to place submitted files into a subfolder named the contents of this field. Only takes effect when the `fileDropCreateFolders` parameter on the receive folder is `true`. `isRequired` must be set to `true` if this setting is `true`.',
              examples: [false],
            }),
          ),
          width: Type.Optional(
            Type.Number({
              description: 'How much of the available width the field should occupy',
              examples: [0.5],
            }),
          ),
        },
        { description: 'Advanced field settings' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('email'),
          Type.Literal('textarea'),
          Type.Literal('name'),
          Type.Literal('text'),
        ],
        { description: 'Field type' },
      ),
    ),
  },
  { ref: 'FormField' },
)

export type FormField = Static<typeof FormFieldSchema>

export const FormAttributesSchema = Type.Object(
  {
    cssStyles: Type.Optional(
      Type.String({
        description: 'CSS Styles of the form.',
        examples: [
          '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
        ],
      }),
    ),
    elements: Type.Optional(
      Type.Array(FormFieldSchema, {
        description: 'Array of form fields defined for the form',
        examples: [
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
    formDescription: Type.Optional(
      Type.String({
        description: 'Text that appears at the top of a receive form',
        examples: ['Upload your photos to us'],
      }),
    ),
    submitButtonText: Type.Optional(
      Type.String({
        description: 'Text that appears on the submit button for the form',
        examples: ['Send Files'],
      }),
    ),
    successMessage: Type.Optional(
      Type.String({
        description: 'Message displayed to submitter after files are uploaded',
        examples: ['Your files were uploaded'],
      }),
    ),
  },
  {
    ref: 'FormAttributes',
    description: "Attributes of the form including it's included fields and css styles",
  },
)

export type FormAttributes = Static<typeof FormAttributesSchema>

export const FormSchema = Type.Object(
  {
    attributes: Type.Optional(FormAttributesSchema),
    id: Type.Optional(Type.Integer({ description: 'ID of the form.', examples: [823752] })),
    relationships: Type.Optional(
      Type.Object(
        {
          share: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({
                  id: Type.Optional(
                    Type.Integer({ description: 'ID of the share. ', examples: [22] }),
                  ),
                  type: Type.Optional(
                    Type.Literal('share', { description: 'Type is share. ', examples: ['share'] }),
                  ),
                }),
              ),
            }),
          ),
        },
        { description: 'Share relationship data of the form. ' },
      ),
    ),
    type: Type.Optional(Type.String({ description: 'Type is "form".', examples: ['form'] })),
  },
  { ref: 'Form', description: 'Regular form object.' },
)

export type Form = Static<typeof FormSchema>

export const FormEntryFieldSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Field name', examples: ['Email Adress'] })),
    order: Type.Optional(Type.Integer({ description: 'Field order in the form', examples: [1] })),
    value: Type.Optional(
      Type.String({ description: 'Field value', examples: ['example@example.com'] }),
    ),
  },
  {
    ref: 'FormEntryField',
    description: 'Attributes of the form including its included fields and css styles',
  },
)

export type FormEntryField = Static<typeof FormEntryFieldSchema>

export const FormEntrySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        created: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Timestamp of the submission',
            examples: ['2019-09-19T18:00:00Z'],
          }),
        ),
        fields: Type.Optional(Type.Array(FormEntryFieldSchema)),
        modified: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Timestamp of the field modified date',
            examples: ['2019-09-20T18:00:00Z'],
          }),
        ),
        paths: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Full paths to files associated with the form submission',
            examples: [['/image1.jpg', '/image2.jpg', '/image3.jpg']],
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('completed')], {
            description: 'Form entry status',
            examples: ['completed'],
          }),
        ),
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Form entry id', examples: [12345] })),
    type: Type.Optional(
      Type.String({ description: 'Type of item. "formEntry"', examples: ['formEntry'] }),
    ),
  },
  { ref: 'FormEntry', description: 'Contains the data submitted for a form.' },
)

export type FormEntry = Static<typeof FormEntrySchema>

export const FormEntryResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(FormEntrySchema, { description: 'Object submissions data for form.' }),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response. ', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Number of returned results. ', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total results found. ', examples: [2] }),
    ),
  },
  {
    ref: 'FormEntryResponse',
    description: 'Response object of the form data.',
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
  },
)

export type FormEntryResponse = Static<typeof FormEntryResponseSchema>

export const FormFieldUploadAreaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'ID of the form field. ', examples: [1103] })),
    name: Type.Optional(
      Type.String({ description: 'Label of the field (not used).', examples: ['Upload Area'] }),
    ),
    order: Type.Optional(
      Type.Integer({
        description: 'Order that field appears on the form, starting from 0',
        examples: [0],
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          fileTypes: Type.Optional(
            Type.String({
              description:
                'File types that can be uploaded. Comma-delimited string of MIME file types.',
              examples: [null],
            }),
          ),
        },
        { description: 'Advanced field settings' },
      ),
    ),
    type: Type.Optional(Type.Literal('upload_area', { description: 'Type is upload_area.' })),
  },
  { ref: 'FormFieldUploadArea' },
)

export type FormFieldUploadArea = Static<typeof FormFieldUploadAreaSchema>

export const ShareMessageSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description: 'Share invitation message text.',
        examples: ['You have files available for download.'],
      }),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of message creation.',
        examples: ['2017-01-26T18:10:47Z'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Message id.', examples: [397584] })),
    modified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of message modification.',
        examples: ['2017-01-28T13:10:47Z'],
      }),
    ),
    shareId: Type.Optional(
      Type.Integer({ description: 'ID of associated share', examples: [3544253] }),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'Share invitation message subject.',
        examples: ['Files available for download'],
      }),
    ),
    userId: Type.Optional(
      Type.Integer({ description: 'User ID who generated share invite', examples: [119394] }),
    ),
  },
  { ref: 'ShareMessage' },
)

export type ShareMessage = Static<typeof ShareMessageSchema>

export const ShareRecipientSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of adding recipient to the share.',
        examples: ['2017-01-26T18:10:47Z'],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Recipient email address.', examples: ['recipient@example.com'] }),
    ),
    hash: Type.Optional(Type.String({ description: 'Share hash.', examples: ['fseowxan'] })),
    id: Type.Optional(Type.Integer({ description: 'ID of the recipient.', examples: [2] })),
    received: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description:
          'Set to true if recipient has accessed the share. Note this is set to true when the recipient clicks the link to access the share; not when they download a file.',
        examples: [false],
      }),
    ),
    sent: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Set to true if invite email was sent; false otherwise.',
        examples: [true],
      }),
    ),
    shareId: Type.Optional(
      Type.String({
        description: 'ID of the share that the recipoient belongs to.',
        examples: [23],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('owner'), Type.Literal('direct')], {
        description: 'Type of the recipient.',
        examples: ['owner'],
      }),
    ),
  },
  { ref: 'ShareRecipient' },
)

export type ShareRecipient = Static<typeof ShareRecipientSchema>

export const ShareAttributesSchema = Type.Object(
  {
    accessDescription: Type.Optional(
      Type.String({
        description: 'Description of the share access rights.',
        examples: ['Download only'],
      }),
    ),
    accessMode: Type.Optional(AccessModeSchema),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of share creation.',
        examples: ['2017-01-28T13:10:47Z'],
      }),
    ),
    embed: Type.Optional(
      Type.Boolean({ description: 'True if share can be embedded.', examples: [false] }),
    ),
    expiration: Type.Optional(
      Type.String({ description: 'Expiration date of the share.', examples: [null] }),
    ),
    expired: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'True if the share has expired.',
        examples: [false],
      }),
    ),
    fileDropCreateFolders: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description:
          'Flag to show if separate folders should be created for each file upload to receive folder.',
        examples: [false],
      }),
    ),
    formId: Type.Optional(Type.Integer({ description: 'ID of the form.' })),
    hasNotification: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'True if share has notification.',
        examples: [false],
      }),
    ),
    hasPassword: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'True if the share has password.',
        examples: [false],
      }),
    ),
    hash: Type.Optional(Type.String({ description: 'Share hash.', examples: ['hd1e-3erufo72'] })),
    inherited: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'True if share inherited from parent folder.',
        examples: [false],
      }),
    ),
    messages: Type.Optional(
      Type.Array(ShareMessageSchema, { description: 'Array of invitation messages.' }),
    ),
    modified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Timestamp of share modification. Can be `null` if it wasn't modified.",
        examples: [null],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Share name.', examples: ['Example Folder'] })),
    ownerHash: Type.Optional(
      Type.String({ description: "Share owner's hash.", examples: ['hd1e-3erufo72-fsxak999'] }),
    ),
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Path to the shared resource in your account.',
        examples: [['/Example Folder']],
      }),
    ),
    public: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'True if the share has a public url.',
        examples: [true],
      }),
    ),
    recipients: Type.Optional(
      Type.Array(ShareRecipientSchema, {
        description: 'Array of recipients.',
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
    requireEmail: Type.Optional(
      Type.Boolean({ description: 'True if share requires email to access.', examples: [true] }),
    ),
    resent: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Invitations resent date. Can be `null` if resent never happened.',
        examples: [null],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Share activity status. Can be active (1) or deactivated (0).',
        examples: [1],
      }),
    ),
    trackingStatus: Type.Optional(
      Type.Union([Type.Literal('complete'), Type.Literal('incomplete'), Type.Literal('pending')], {
        description:
          "Checks recipient received status and returns whether it's been received (`complete`,) partial received (`incomplete`,) or not received yet (`pending`.)",
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('shared_folder'), Type.Literal('send'), Type.Literal('receive')], {
        description: 'Type of share.',
        examples: ['shared_folder'],
      }),
    ),
  },
  {
    ref: 'ShareAttributes',
    description: 'Attributes of the share including the name, path and share recipients. ',
  },
)

export type ShareAttributes = Static<typeof ShareAttributesSchema>

export const ShareSchema = Type.Object(
  {
    attributes: Type.Optional(ShareAttributesSchema),
    id: Type.Optional(Type.Integer({ description: 'ID of the share.', examples: [655621] })),
    relationships: Type.Optional(
      Type.Object(
        {
          messages: Type.Optional(
            Type.Array(
              Type.Object({
                data: Type.Optional(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({ description: 'ID of the message.', examples: [21] }),
                    ),
                    type: Type.Optional(
                      Type.Literal('message', {
                        description: 'Type is message. ',
                        examples: ['message'],
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
          notifications: Type.Optional(
            Type.Array(
              Type.Object({
                data: Type.Optional(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({ description: 'ID of the notification. ', examples: [9] }),
                    ),
                    type: Type.Optional(
                      Type.Literal('notification', {
                        description: 'Type is notification. ',
                        examples: ['notification'],
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
          owner: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({
                  id: Type.Optional(
                    Type.Integer({ description: 'ID of the owner.', examples: [12345] }),
                  ),
                  type: Type.Optional(Type.String({ description: 'Type is user.' })),
                }),
              ),
            }),
          ),
          resources: Type.Optional(
            Type.Array(
              Type.Object({
                data: Type.Optional(
                  Type.Object({
                    id: Type.Optional(
                      Type.Integer({
                        description: 'ID of the shared resource.',
                        examples: [12345],
                      }),
                    ),
                    type: Type.Optional(
                      Type.Literal('resource', {
                        description: 'Type is resource. ',
                        examples: ['resource'],
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        },
        { description: 'Message, owner, resource, and notification relationships of the share. ' },
      ),
    ),
    type: Type.Optional(
      Type.Literal('share', { description: 'Type of the share. ', examples: ['share'] }),
    ),
  },
  { ref: 'Share', description: 'Object contains share properties.' },
)

export type Share = Static<typeof ShareSchema>

export const FormResponseSchema = Type.Object(
  {
    data: Type.Optional(FormSchema),
    included: Type.Optional(Type.Array(ShareSchema)),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response. ', examples: [200] }),
    ),
  },
  { ref: 'FormResponse', description: 'Response object for forms.' },
)

export type FormResponse = Static<typeof FormResponseSchema>

export const NotificationRecipientSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of adding notification recipient.',
        examples: ['2011-03-21T00:18:56Z'],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Recipient email.', examples: ['exampleuser@example.com'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'ID of the recipient.', examples: [2] })),
    modified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of notification recipient modification.',
        examples: ['2011-03-21T00:18:56Z'],
      }),
    ),
    notificationId: Type.Optional(
      Type.Integer({
        description: 'ID of the notification that the recipient belongs to.',
        examples: [23],
      }),
    ),
  },
  { ref: 'NotificationRecipient' },
)

export type NotificationRecipient = Static<typeof NotificationRecipientSchema>

export const NotificationAttributesSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('upload'),
          Type.Literal('download'),
          Type.Literal('delete'),
          Type.Literal('all'),
        ],
        { description: 'Action that triggers notification.', examples: ['all'] },
      ),
    ),
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of notifiction creation.',
        examples: ['2011-03-21T00:18:56Z'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Custom message that will be sent to the notification recipients.',
        examples: [null],
      }),
    ),
    modified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of notification modification.',
        examples: ['2011-03-21T00:18:56Z'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the item that the notification is set on.',
        examples: ['examplefolder'],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'Path to the item that the notification is set on.',
        examples: ['/examplefolder'],
      }),
    ),
    readableDescription: Type.Optional(
      Type.String({
        description: 'Human readable description of the notification.',
        examples: ["anybody changes, downloads or deletes '/examplefile.jpg'"],
      }),
    ),
    readableDescriptionWithoutPath: Type.Optional(
      Type.String({
        description: 'Human readable description of the notification without item path.',
        examples: ['anybody changes or downloads this file'],
      }),
    ),
    recipients: Type.Optional(
      Type.Array(NotificationRecipientSchema, { description: 'Notification recipients.' }),
    ),
    sendEmail: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Whether or not an email will send when the notification is triggered.',
        examples: [true],
      }),
    ),
    shareId: Type.Optional(
      Type.String({
        description: 'ID of the share that the notification belogns to.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('file'),
          Type.Literal('folder'),
          Type.Literal('shared_folder'),
          Type.Literal('send_receipt'),
          Type.Literal('share_receipt'),
          Type.Literal('file_drop'),
        ],
        {
          description: 'Type of the resource the notification is attached to. ',
          examples: ['folder'],
        },
      ),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'ID of the user that the notification belongs to.',
        examples: [2],
      }),
    ),
    usernames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Detail on which users can trigger the notification.',
        examples: [['notice_user_all']],
      }),
    ),
  },
  {
    ref: 'NotificationAttributes',
    description: 'Attributes for the notification including the path, recipients, and share data. ',
  },
)

export type NotificationAttributes = Static<typeof NotificationAttributesSchema>

export const NotificationSchema = Type.Object(
  {
    attributes: Type.Optional(NotificationAttributesSchema),
    id: Type.Optional(Type.Integer({ examples: [1] })),
    relationships: Type.Optional(
      Type.Object({
        ownerUser: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ examples: [12345] })),
                type: Type.Optional(Type.Literal('user', { examples: ['user'] })),
              }),
            ),
          }),
        ),
        resource: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ examples: [2345] })),
                type: Type.Optional(Type.String({ examples: ['resource'] })),
              }),
            ),
          }),
        ),
        share: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ examples: [2] })),
                type: Type.Optional(Type.String({ examples: ['share'] })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['notification'] })),
  },
  { ref: 'Notification', description: 'Object containing notification properties.' },
)

export type Notification = Static<typeof NotificationSchema>

export const ResourceAttributesSchema = Type.Object(
  {
    accessedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date-time of the time when resource was accessed.',
        examples: ['2011-03-21T00:18:56-07:00'],
      }),
    ),
    accessedTime: Type.Optional(Type.Integer({ description: 'UNIX timestamp of last access' })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date-time of resource creation.',
        examples: ['2011-03-21T00:18:56-07:00'],
      }),
    ),
    createdBy: Type.Optional(
      Type.String({ description: 'Username of the creator.', examples: ['exampleuser'] }),
    ),
    createdTime: Type.Optional(
      Type.Integer({ description: 'UNIX timestamp of resource creation' }),
    ),
    extension: Type.Optional(
      Type.String({
        description: 'Resource extension. Property exists only if resource `type` is file.',
      }),
    ),
    fileCount: Type.Optional(
      Type.Integer({
        description: 'Number of files within folder. null if resource type is a file.',
      }),
    ),
    hash: Type.Optional(
      Type.String({
        description: 'Unique hash of the resource.',
        examples: ['ec4aa9a91be282666a165899a14f29b1'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Resource name, e.g. the name of the file or folder.',
        examples: ['examplefolder'],
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Full path to the resource.', examples: ['/examplefolder'] }),
    ),
    previewable: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description: 'Can resource be previewed. Property equals `null` if resource `type` is dir.',
        examples: [true],
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Resource size in bytes', examples: [0] })),
    type: Type.Optional(
      Type.Union([Type.Literal('file'), Type.Literal('dir')], {
        description: 'Type of the resource.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date-time of resource modification.',
        examples: ['2011-03-21T00:18:56-07:00'],
      }),
    ),
    updatedTime: Type.Optional(
      Type.Integer({ description: 'UNIX timestamp of resource modification' }),
    ),
    uploadDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of resource upload.',
        examples: ['2011-03-21T00:18:56-07:00'],
      }),
    ),
  },
  { ref: 'ResourceAttributes', description: 'Attributes of resource' },
)

export type ResourceAttributes = Static<typeof ResourceAttributesSchema>

export const ResourceSchema = Type.Object(
  {
    attributes: Type.Optional(ResourceAttributesSchema),
    id: Type.Optional(Type.Integer({ examples: [1] })),
    relationships: Type.Optional(
      Type.Object({
        directFile: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ examples: [2] })),
                type: Type.Optional(Type.String({ examples: ['directFile'] })),
              }),
            ),
          }),
        ),
        notifications: Type.Optional(
          Type.Array(
            Type.Object({
              data: Type.Optional(
                Type.Object({
                  id: Type.Optional(Type.Integer({ examples: [2] })),
                  type: Type.Optional(Type.String({ examples: ['notification'] })),
                }),
              ),
            }),
          ),
        ),
        parentResource: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ examples: [2] })),
                type: Type.Optional(Type.String({ examples: ['resource'] })),
              }),
            ),
          }),
        ),
        share: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ examples: [2345] })),
                type: Type.Optional(Type.String({ examples: ['share'] })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Optional(
      Type.Literal('resource', { description: 'Type of item. "resource"', examples: ['resource'] }),
    ),
  },
  { ref: 'Resource', description: 'All properties of the resource.' },
)

export type Resource = Static<typeof ResourceSchema>

export const NotificationCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(NotificationSchema)),
    included: Type.Optional(Type.Array(Type.Union([ShareSchema, UserSchema, ResourceSchema]))),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Number of returned results.', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total results found. ', examples: [2] }),
    ),
  },
  {
    ref: 'NotificationCollectionResponse',
    description: 'Response object for notifications collection.',
  },
)

export type NotificationCollectionResponse = Static<typeof NotificationCollectionResponseSchema>

export const NotificationResponseSchema = Type.Object(
  {
    data: Type.Optional(NotificationSchema),
    included: Type.Optional(Type.Array(Type.Union([ShareSchema, UserSchema, ResourceSchema]))),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
  },
  { ref: 'NotificationResponse', description: 'Response object for notifications.' },
)

export type NotificationResponse = Static<typeof NotificationResponseSchema>

export const PreviewFileSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        image: Type.Optional(
          Type.String({
            description: 'Binary image content, base64 encoded.',
            examples: ['iVBORw0KGgoAAAANSUhEUgAAACIAAAAoCAYAAACb3CikAAAABGdBTUEAALGPC'],
          }),
        ),
        imageHash: Type.Optional(
          Type.String({
            description: 'hash of the image.',
            examples: ['6afaa3ef4056dc602ccfc69ab52d6f40'],
          }),
        ),
        pageCount: Type.Optional(
          Type.Integer({
            description:
              'Amount of pages available in the file. Used only for multipage documents.',
            examples: [10],
          }),
        ),
        size: Type.Optional(
          Type.Integer({ description: 'Size of the image in bytes.', examples: [2186] }),
        ),
      }),
    ),
    id: Type.Optional(Type.Integer({ examples: [1] })),
    type: Type.Optional(Type.String({ examples: ['preview'] })),
  },
  { ref: 'PreviewFile', description: 'Object with preview image properties.' },
)

export type PreviewFile = Static<typeof PreviewFileSchema>

export const PreviewFileResponseSchema = Type.Object(
  {
    data: Type.Optional(PreviewFileSchema),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'HTTP Status Code', examples: [200] }),
    ),
  },
  { ref: 'PreviewFileResponse', description: 'Response object for preview file' },
)

export type PreviewFileResponse = Static<typeof PreviewFileResponseSchema>

export const ResourceCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ResourceSchema)),
    included: Type.Optional(
      Type.Array(
        Type.Union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
      ),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Count of returned results.', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total count of results found.', examples: [2] }),
    ),
  },
  {
    ref: 'ResourceCollectionResponse',
    description: 'Response object for collection of resources.',
  },
)

export type ResourceCollectionResponse = Static<typeof ResourceCollectionResponseSchema>

export const ResourceCopyMoveSchema = Type.Object(
  {
    data: Type.Optional(ResourceSchema),
    meta: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Meta object containing non-standard meta-information about the operation.',
          examples: [{ id: 2321 }],
        },
      ),
    ),
  },
  { ref: 'ResourceCopyMove', description: 'Resource which was successfully copied or moved.' },
)

export type ResourceCopyMove = Static<typeof ResourceCopyMoveSchema>

export const ResourceDeleteSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    meta: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Meta object containing non-standard meta-information about the delete operation.',
          examples: [{ id: 2321 }],
        },
      ),
    ),
    type: Type.Optional(
      Type.Literal('resource', { description: 'Type of item. "resource"', examples: ['resource'] }),
    ),
  },
  { ref: 'ResourceDelete', description: 'All properties of the resource delete object' },
)

export type ResourceDelete = Static<typeof ResourceDeleteSchema>

export const ResourceMultiResponseSchema = Type.Object(
  { responses: Type.Optional(Type.Array(Type.Union([ResourceDeleteSchema, ErrorSchema]))) },
  { ref: 'ResourceMultiResponse' },
)

export type ResourceMultiResponse = Static<typeof ResourceMultiResponseSchema>

export const ResourceResponseSchema = Type.Object(
  {
    data: Type.Optional(ResourceSchema),
    included: Type.Optional(
      Type.Array(
        Type.Union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
      ),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response. ', examples: [200] }),
    ),
  },
  { ref: 'ResourceResponse', description: 'Response object for resources.' },
)

export type ResourceResponse = Static<typeof ResourceResponseSchema>

export const SSHKeyAttributesSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date-time the SSH Key was created.' }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'The Key Fingerprint. The fingerprint can be used to identify and keep track of the key without exposing the actual credential. ',
      }),
    ),
    lastLogin: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date-time the SSH Key was last used to access ExaVault. ',
      }),
    ),
  },
  { ref: 'SSHKeyAttributes' },
)

export type SSHKeyAttributes = Static<typeof SSHKeyAttributesSchema>

export const SSHKeySchema = Type.Object(
  {
    attributes: Type.Optional(SSHKeyAttributesSchema),
    id: Type.Optional(Type.Integer({ description: 'ID of the key.', examples: [655621] })),
    relationships: Type.Optional(
      Type.Object({
        ownerUser: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer()),
                type: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Optional(
      Type.Literal('sshKey', { description: 'Type of the object. ', examples: ['sshKey'] }),
    ),
  },
  { ref: 'SSHKey', description: 'Object representing an SSH Key associated with a user.' },
)

export type SSHKey = Static<typeof SSHKeySchema>

export const SSHKeyCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SSHKeySchema)),
    included: Type.Optional(Type.Array(UserSchema)),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Number of returned results.', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total results found. ', examples: [2] }),
    ),
  },
  { ref: 'SSHKeyCollectionResponse' },
)

export type SSHKeyCollectionResponse = Static<typeof SSHKeyCollectionResponseSchema>

export const SSHKeyResponseSchema = Type.Object(
  {
    data: Type.Optional(SSHKeySchema),
    included: Type.Optional(Type.Array(UserSchema)),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.' }),
    ),
  },
  { ref: 'SSHKeyResponse' },
)

export type SSHKeyResponse = Static<typeof SSHKeyResponseSchema>

export const SessionActivityEntrySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        bytesTransferred: Type.Optional(Type.Integer({ examples: [10815676] })),
        created: Type.Optional(Type.String({ examples: ['2019-10-18T06:48:40Z'] })),
        duration: Type.Optional(Type.Integer({ examples: [5] })),
        fileName: Type.Optional(
          Type.String({ examples: ['/test2/Cassandra2020The20Definitive20Guide.2030947496.pdf'] }),
        ),
        fileSource: Type.Optional(Type.String({ examples: [''] })),
        ipAddress: Type.Optional(Type.String({ examples: ['185.223.113.224'] })),
        operation: Type.Optional(Type.String({ examples: ['PASS'] })),
        protocol: Type.Optional(Type.String({ examples: ['web'] })),
        sessionId: Type.Optional(
          Type.String({ examples: ['5da9b4a8bd961dfa0a56fa0dc15aaffe57069271b389e'] }),
        ),
        status: Type.Optional(Type.String({ examples: ['-'] })),
        username: Type.Optional(Type.String({ examples: ['ykravchuk'] })),
      }),
    ),
    id: Type.Optional(Type.Integer({ examples: [12345] })),
    type: Type.Optional(Type.Literal('sessionActivity', { examples: ['sessionActivity'] })),
  },
  { ref: 'SessionActivityEntry', description: 'Single entry of session activity' },
)

export type SessionActivityEntry = Static<typeof SessionActivityEntrySchema>

export const SessionActivityResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SessionActivityEntrySchema)),
    responseStatus: Type.Optional(Type.Integer({ examples: [200] })),
    returnedResults: Type.Optional(Type.Integer({ examples: [2] })),
    totalResults: Type.Optional(Type.Integer({ examples: [2] })),
  },
  { ref: 'SessionActivityResponse', description: 'Session activity list response' },
)

export type SessionActivityResponse = Static<typeof SessionActivityResponseSchema>

export const ShareCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ShareSchema)),
    included: Type.Optional(
      Type.Array(Type.Union([UserSchema, NotificationSchema, ResourceSchema])),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Number of returned results.', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total results found. ', examples: [2] }),
    ),
  },
  { ref: 'ShareCollectionResponse' },
)

export type ShareCollectionResponse = Static<typeof ShareCollectionResponseSchema>

export const ShareRecipientsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(Type.String({ format: 'email' }), {
        examples: [['test+3@example.com', 'test+4@example.com']],
      }),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
  },
  { ref: 'ShareRecipientsResponse' },
)

export type ShareRecipientsResponse = Static<typeof ShareRecipientsResponseSchema>

export const ShareResponseSchema = Type.Object(
  {
    data: Type.Optional(ShareSchema),
    included: Type.Optional(
      Type.Array(Type.Union([UserSchema, NotificationSchema, ResourceSchema])),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
  },
  { ref: 'ShareResponse', description: 'Response object for shares.' },
)

export type ShareResponse = Static<typeof ShareResponseSchema>

export const UserCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema)),
    included: Type.Optional(Type.Array(Type.Union([AccountSchema, ResourceSchema]))),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response. ', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Number of results returned.', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total results found.', examples: [2] }),
    ),
  },
  { ref: 'UserCollectionResponse' },
)

export type UserCollectionResponse = Static<typeof UserCollectionResponseSchema>

export const UserResponseSchema = Type.Object(
  {
    data: Type.Optional(UserSchema),
    included: Type.Optional(Type.Array(Type.Union([AccountSchema, ResourceSchema]))),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http code for the response.', examples: [200] }),
    ),
  },
  { ref: 'UserResponse', description: 'Response object for users.' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const WebhookTriggersSchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Object({
        compress: Type.Optional(
          Type.Boolean({
            description: 'Send webhook messages when resources are compressed into an archive.',
          }),
        ),
        copy: Type.Optional(
          Type.Boolean({ description: 'Send webhook messages when resources are copied.' }),
        ),
        createFolder: Type.Optional(
          Type.Boolean({ description: 'Send webhook messages when a new folder is created.' }),
        ),
        delete: Type.Optional(
          Type.Boolean({ description: 'Send webhook messages when resources are deleted' }),
        ),
        download: Type.Optional(
          Type.Boolean({ description: 'Send webhook messages when resources are downloaded.' }),
        ),
        extract: Type.Optional(
          Type.Boolean({
            description: 'Send webhook messages when resources are extracted from an archive.',
          }),
        ),
        move: Type.Optional(
          Type.Boolean({ description: 'Send webhook messages when resources are moved.' }),
        ),
        rename: Type.Optional(
          Type.Boolean({ description: 'Send webhook messages when resources are renamed.' }),
        ),
        upload: Type.Optional(
          Type.Boolean({ description: 'Send webhook messages when resources are uploaded.' }),
        ),
      }),
    ),
    shares: Type.Optional(
      Type.Object({
        formSubmit: Type.Optional(
          Type.Boolean({
            description: 'Send webhook messages when a receive folder form is submitted.',
          }),
        ),
      }),
    ),
  },
  { ref: 'WebhookTriggers' },
)

export type WebhookTriggers = Static<typeof WebhookTriggersSchema>

export const WebhookAttributesSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when webhook configuration was added to system.',
        examples: ['2021-03-04T22:22:00-08:00'],
      }),
    ),
    endpointUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The endpoint is where the webhook request will be sent.',
        examples: ['https://example.com/webhook'],
      }),
    ),
    failed: Type.Optional(
      Type.Boolean({
        description: 'Whether webhook has been disabled for too many consecutive failures',
      }),
    ),
    modified: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when webhook configuration was last modified',
        examples: ['2021-03-04T22:23:03-08:00'],
      }),
    ),
    responseVersion: Type.Optional(
      Type.Union([Type.Literal('v1'), Type.Literal('v2')], {
        description: 'The version of webhook request to send to the endpoint URL',
        examples: ['v2'],
      }),
    ),
    triggers: Type.Optional(WebhookTriggersSchema),
    verificationToken: Type.Optional(
      Type.String({
        description: 'Token for verifying sender is ExaVault',
        examples: ['8df8200f7dee90ba4a41abe39c858c6c'],
      }),
    ),
  },
  { ref: 'WebhookAttributes' },
)

export type WebhookAttributes = Static<typeof WebhookAttributesSchema>

export const WebhookSchema = Type.Object(
  {
    attributes: Type.Optional(WebhookAttributesSchema),
    id: Type.Optional(Type.Integer()),
    relationships: Type.Optional(
      Type.Object({
        ownerAccount: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.Integer({ description: 'Account ID', examples: [23422] })),
                type: Type.Optional(
                  Type.String({
                    description: 'Type of thing it is "account"',
                    examples: ['account'],
                  }),
                ),
              }),
            ),
          }),
        ),
        resource: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.Optional(
                  Type.Integer({
                    description: 'ID of the resource associated with the webhook',
                    examples: [134122],
                  }),
                ),
                type: Type.Optional(
                  Type.String({
                    description: 'Type of thing it is. "resource"',
                    examples: ['resource'],
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Type of thing it is. "webhook"', examples: ['webhook'] }),
    ),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookActivityAttributesV1Schema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Unique ID of account' })),
    attemptId: Type.Optional(Type.String({ description: 'Event - retry identifier' })),
    created: Type.Optional(
      Type.String({ description: 'Date and time of webhook message being generated by system' }),
    ),
    details: Type.Optional(
      Type.Object({
        accountName: Type.Optional(Type.String({ description: 'Account master username' })),
        attempt: Type.Optional(
          Type.Integer({ description: 'Number of times the system has attempted to send' }),
        ),
        attemptId: Type.Optional(Type.String({ description: 'Entry - retry identifier' })),
        event: Type.Optional(Type.String({ description: 'Type of related activity' })),
        protocol: Type.Optional(
          Type.String({ description: 'Type of connection used for related activity' }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
          }),
        ),
      }),
    ),
    endpointUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL the message was sent to' }),
    ),
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('resources.upload'),
          Type.Literal('resources.download'),
          Type.Literal('resources.delete'),
          Type.Literal('resources.rename'),
          Type.Literal('resources.copy'),
          Type.Literal('resources.move'),
          Type.Literal('resources.compress'),
          Type.Literal('resources.extract'),
          Type.Literal('resources.createFolder'),
          Type.Literal('shares.formSubmit'),
        ],
        { description: 'Event type' },
      ),
    ),
    ipAddress: Type.Optional(Type.String({ description: 'IP Address of related activity' })),
    resend: Type.Optional(
      Type.Boolean({ description: 'Whether this attempt was a re-send of a previous attempt' }),
    ),
    resourcePath: Type.Optional(
      Type.String({ description: 'Path of resource that matched webhook' }),
    ),
    response: Type.Optional(
      Type.String({ description: 'Body of web response returned by webhook listener' }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'HTTP Status Code returned by webhook listener' }),
    ),
    username: Type.Optional(Type.String({ description: 'Username of related activity' })),
    webhookFormat: Type.Optional(
      Type.String({ description: 'What version of webhook message is being sent `v1`' }),
    ),
    webhookId: Type.Optional(Type.Integer({ description: 'Unique ID of webhook configuration' })),
    webhookPath: Type.Optional(Type.String({ description: 'Path that webhook is watching' })),
  },
  { ref: 'WebhookActivityAttributesV1' },
)

export type WebhookActivityAttributesV1 = Static<typeof WebhookActivityAttributesV1Schema>

export const WebhookActivityAttributesV2Schema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Unique ID of account' })),
    attemptId: Type.Optional(Type.String({ description: 'Event - retry identifier' })),
    created: Type.Optional(
      Type.String({ description: 'Date and time of webhook message being generated by system' }),
    ),
    details: Type.Optional(
      Type.Object({
        accountName: Type.Optional(Type.String({ description: 'Account master username' })),
        attemptId: Type.Optional(Type.String({ description: 'Entry - retry identifier' })),
        event: Type.Optional(Type.String({ description: 'Type of related activity' })),
        eventData: Type.Optional(
          Type.Object({
            formDetails: Type.Optional(Type.Array(Type.Object({}))),
            resources: Type.Optional(
              Type.Array(
                Type.Object({
                  accessedAt: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Date and time resource was most recently downloaded',
                    }),
                  ),
                  createdAt: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Date and time of resource creation',
                    }),
                  ),
                  createdBy: Type.Optional(
                    Type.String({ description: 'Username who originally created resource' }),
                  ),
                  fileCount: Type.Optional(
                    Type.Integer({
                      description:
                        'Number of resources contained in this folder. If this is a file, fileCount is null',
                    }),
                  ),
                  hash: Type.Optional(Type.String({ description: 'Resource hash value' })),
                  id: Type.Optional(Type.Integer({ description: 'Resource ID' })),
                  name: Type.Optional(Type.String({ description: 'Resource name' })),
                  path: Type.Optional(Type.String({ description: 'Full path to resource' })),
                  previewable: Type.Optional(
                    Type.Boolean({ description: 'Whether the resource can be previewed' }),
                  ),
                  size: Type.Optional(Type.Integer({ description: 'Size of resource in bytes' })),
                  type: Type.Optional(
                    Type.String({ description: 'Type of resource `file` or `dir`' }),
                  ),
                  updatedAt: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Date and time resource was most recently changed',
                    }),
                  ),
                  uploadDate: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Date resource was first uploaded',
                    }),
                  ),
                }),
              ),
            ),
            share: Type.Optional(
              Type.Array(
                Type.Object({
                  accessDescription: Type.Optional(
                    Type.String({
                      description:
                        'Human readable description of what visitors are allowed to do with the receive folder',
                    }),
                  ),
                  accessMode: Type.Optional(AccessModeSchema),
                  assets: Type.Optional(
                    Type.Array(Type.String(), {
                      description: 'List of items included in the share',
                    }),
                  ),
                  created: Type.Optional(
                    Type.String({ format: 'date-time', description: 'Date and ti' }),
                  ),
                  embed: Type.Optional(
                    Type.Boolean({
                      description: 'Whether the receive folder can be embedded within a web page',
                    }),
                  ),
                  expiration: Type.Optional(
                    Type.String({
                      description: 'Date and time when the receive folder will no longer be ',
                    }),
                  ),
                  expired: Type.Optional(
                    Type.Boolean({
                      description: 'Whether access to the receive folder has expired',
                    }),
                  ),
                  fileDropCreateFolders: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether files should be automatically placed in subfolders of the receive folder',
                    }),
                  ),
                  formId: Type.Optional(Type.Integer({ description: 'ID of the associated form' })),
                  hasNotification: Type.Optional(
                    Type.Boolean({
                      description: 'Whether delivery receipts are enabled for this share',
                    }),
                  ),
                  hasPassword: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether the receive folder requires visitors to enter a password',
                    }),
                  ),
                  hash: Type.Optional(Type.String({ description: 'Hash value of the receive' })),
                  id: Type.Optional(
                    Type.Integer({ description: 'Unique ID of associated receive folder' }),
                  ),
                  inherited: Type.Optional(
                    Type.Boolean({
                      description: 'Whether this share is inherited from a parent fol',
                    }),
                  ),
                  isPublic: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether visitors can acccess the receive folder without an invitation link',
                    }),
                  ),
                  messages: Type.Optional(
                    Type.Array(ShareMessageSchema, {
                      description: 'Invitation messages sent for receive folder',
                    }),
                  ),
                  modified: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description: 'Date and time when the share was last changed',
                    }),
                  ),
                  name: Type.Optional(Type.String({ description: 'Name of receiv' })),
                  ownerHash: Type.Optional(
                    Type.String({
                      description: 'Hash value of the user who "owns" the receive fo',
                    }),
                  ),
                  paths: Type.Optional(Type.Array(Type.String(), { description: 'List' })),
                  recipients: Type.Optional(
                    Type.Array(ShareRecipientSchema, {
                      description: 'List of recipients invited  to the receive folder',
                    }),
                  ),
                  requireEmail: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether visitors must enter their email addresses to access the receive folder',
                    }),
                  ),
                  resent: Type.Optional(
                    Type.Boolean({
                      description:
                        'Whether invitations to the receive folder have been re-sent to recipients',
                    }),
                  ),
                  status: Type.Optional(
                    Type.Integer({ description: '1 if share is active. 0 if not.' }),
                  ),
                  trackingStatus: Type.Optional(
                    Type.String({
                      description: 'Status of invitations sent for this receive folder',
                    }),
                  ),
                  type: Type.Optional(Type.String({ description: 'Type of share **"receive"**' })),
                }),
              ),
            ),
            transferStatus: Type.Optional(
              Type.String({
                description:
                  'For uploads, and downloads, whether the file transferred OK. `success` means the transfer did not have errors',
              }),
            ),
          }),
        ),
        eventTimestamp: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Date and time event originally took place',
          }),
        ),
        ipAddress: Type.Optional(Type.String({ description: 'IP address of related activity' })),
        protocol: Type.Optional(
          Type.String({ description: 'Type of connection used for related activity' }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
          }),
        ),
      }),
    ),
    endpointUrl: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL the message was sent to' }),
    ),
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('resources.upload'),
          Type.Literal('resources.download'),
          Type.Literal('resources.delete'),
          Type.Literal('resources.rename'),
          Type.Literal('resources.copy'),
          Type.Literal('resources.move'),
          Type.Literal('resources.compress'),
          Type.Literal('resources.extract'),
          Type.Literal('resources.createFolder'),
          Type.Literal('shares.formSubmit'),
        ],
        { description: 'Event type' },
      ),
    ),
    ipAddress: Type.Optional(Type.String({ description: 'IP Address of related activity' })),
    resend: Type.Optional(
      Type.Boolean({ description: 'Whether this attempt was a re-send of a previous attempt' }),
    ),
    resourcePath: Type.Optional(
      Type.String({ description: 'Path of resource that matched webhook' }),
    ),
    response: Type.Optional(
      Type.String({ description: 'Body of web response returned by webhook listener' }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'HTTP Status Code returned by webhook listener' }),
    ),
    username: Type.Optional(Type.String({ description: 'Username of related activity' })),
    webhookFormat: Type.Optional(
      Type.String({ description: 'What version of webhook message is being sent `v2`' }),
    ),
    webhookId: Type.Optional(Type.Integer({ description: 'Unique ID of webhook configuration' })),
    webhookPath: Type.Optional(Type.String({ description: 'Path that webhook is watching' })),
  },
  { ref: 'WebhookActivityAttributesV2' },
)

export type WebhookActivityAttributesV2 = Static<typeof WebhookActivityAttributesV2Schema>

export const WebhookActivityEntrySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Union([
        Type.Intersect([
          WebhookActivityAttributesV2Schema,
          Type.Object({ webhookFormat: Type.Literal('WebhookActivityAttributesV2') }),
        ]),
        Type.Intersect([
          WebhookActivityAttributesV1Schema,
          Type.Object({ webhookFormat: Type.Literal('WebhookActivityAttributesV1') }),
        ]),
      ]),
    ),
    id: Type.Optional(Type.Integer({ examples: [12345] })),
    type: Type.Optional(Type.Literal('webhookActivity', { examples: ['webhookActivity'] })),
  },
  { ref: 'WebhookActivityEntry' },
)

export type WebhookActivityEntry = Static<typeof WebhookActivityEntrySchema>

export const WebhookActivityResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(WebhookActivityEntrySchema)),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response.', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Number of results returned. ', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total results found.', examples: [2] }),
    ),
  },
  { ref: 'WebhookActivityResponse', description: 'Session activity list response' },
)

export type WebhookActivityResponse = Static<typeof WebhookActivityResponseSchema>

export const WebhookCollectionResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(WebhookSchema)),
    included: Type.Optional(Type.Array(Type.Union([AccountSchema, ResourceSchema]))),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response. ', examples: [200] }),
    ),
    returnedResults: Type.Optional(
      Type.Integer({ description: 'Number of results returned.', examples: [2] }),
    ),
    totalResults: Type.Optional(
      Type.Integer({ description: 'Total results found.', examples: [2] }),
    ),
  },
  { ref: 'WebhookCollectionResponse' },
)

export type WebhookCollectionResponse = Static<typeof WebhookCollectionResponseSchema>

export const WebhookResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(WebhookSchema)),
    included: Type.Optional(Type.Array(Type.Union([AccountSchema, ResourceSchema]))),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'Http status code of the response. ', examples: [200] }),
    ),
  },
  { ref: 'WebhookResponse' },
)

export type WebhookResponse = Static<typeof WebhookResponseSchema>

export const AccessTokenParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ApiKeyParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const AccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            accountOnboarding: Type.Optional(Type.Boolean({ examples: [true] })),
            allowedIpRanges: Type.Optional(
              Type.Object({
                ipEnd: Type.Optional(
                  Type.String({ format: 'ipv4', examples: ['255.255.255.255'] }),
                ),
                ipStart: Type.Optional(Type.String({ format: 'ipv4', examples: ['127.0.0.1'] })),
              }),
            ),
            brandingSettings: Type.Optional(
              Type.Object({
                companyName: Type.Optional(Type.String({ examples: [null] })),
                customEmail: Type.Optional(
                  Type.String({ format: 'email', examples: ['custom@example.com'] }),
                ),
                logo: Type.Optional(Type.String({ examples: ['examplelogo.png'] })),
                logoExt: Type.Optional(Type.String({ examples: ['png'] })),
                theme: Type.Optional(Type.String({ examples: ['default'] })),
              }),
            ),
            complexPasswords: Type.Optional(Type.Boolean({ examples: [false] })),
            customSignature: Type.Optional(Type.String({ examples: [null] })),
            emailContent: Type.Optional(
              Type.String({
                examples: [
                  "Great news, your new account is ready! For your records, we've listed information you'll use to log in below: FTP Server: [[ftpserver]] Username (Web and FTP access): [[username]] [[setpassword]]",
                ],
              }),
            ),
            emailSubject: Type.Optional(
              Type.String({ examples: ['ExaVault File Sharing Account'] }),
            ),
            externalDomain: Type.Optional(Type.Array(Type.Any())),
            quotaNoticeThreshold: Type.Optional(Type.Integer({ examples: [90] })),
            secureOnly: Type.Optional(Type.Boolean({ examples: [false] })),
            showReferralLinks: Type.Optional(Type.Boolean({ examples: [false] })),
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
