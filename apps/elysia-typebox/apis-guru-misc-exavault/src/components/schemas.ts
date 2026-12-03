import { t } from 'elysia'

export const AccessModeSchema = t.Object(
  {
    delete: t.Optional(
      t.Boolean({ description: 'Whether share allows visitors to delete contents' }),
    ),
    download: t.Optional(t.Boolean({ description: 'Whether share allows visitors to download' })),
    modify: t.Optional(
      t.Boolean({ description: 'Whether share allows visitors to rename or move contents.' }),
    ),
    upload: t.Optional(t.Boolean({ description: 'Whether share allows visitors to upload' })),
  },
  {
    title: 'AccessMode',
    description: 'An object defining what a not-logged-in visitor can do with the share contents',
  },
)

export const BrandingSettingsSchema = t.Object(
  {
    companyName: t.Optional(t.String({ example: null })),
    customEmail: t.Optional(t.String({ format: 'email', example: 'custom@example.com' })),
    logo: t.Optional(t.String({ example: 'examplelogo.png' })),
    logoExt: t.Optional(t.String({ example: 'png' })),
    theme: t.Optional(t.String({ example: 'default' })),
    verifiedDomain: t.Optional(t.String()),
    verifiedDomainId: t.Optional(t.String()),
    verifiedDomainValid: t.Optional(t.Boolean()),
  },
  { title: 'BrandingSettings' },
)

export const PlanDetailsSchema = t.Object(
  {
    apiKeys: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    apiTokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    colorSchema: t.Optional(t.Boolean()),
    customDomain: t.Optional(t.Boolean()),
    customName: t.Optional(t.Boolean()),
    directLinks: t.Optional(t.Boolean()),
    ipWhitelist: t.Optional(t.Boolean()),
    sharingOptions: t.Optional(t.Array(t.String())),
    sshKeys: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    storageAddOn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unlimitedUsers: t.Optional(t.Boolean()),
    userExpiration: t.Optional(t.Boolean()),
    userImport: t.Optional(t.Boolean()),
    webhookOptions: t.Optional(
      t.Object({
        amount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        includeTriggers: t.Optional(t.String()),
        restrictionTypes: t.Optional(t.Array(t.String())),
      }),
    ),
  },
  { title: 'PlanDetails' },
)

export const QuotaSchema = t.Object(
  {
    bandwidthLimit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Total number of bytes that can be transferred per month.',
      }),
    ),
    bandwidthUsed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of bytes transferred this month.',
      }),
    ),
    diskLimit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 375809638400,
        description:
          'Amount of disk space that the account has available to it. This may be increased by upgrading to a larger plan.',
      }),
    ),
    diskUsed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1225352192,
        description: 'Amount of disk space currently in use.',
      }),
    ),
    noticeEnabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Should a quota warning be sent to the account owner when a threshold level of space utilization is reached?',
      }),
    ),
    noticeThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 80,
        description:
          'Treshold that triggers a quota notification. This represents the "percent full" your account must be before the quota notification is generated.',
      }),
    ),
    transactionsLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of transactions allowed in a 24-hour period.',
      }),
    ),
    transactionsNoticeEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether an email should be sent to the account owner up to once per day if transaction usage exceeds `transactionsNoticeThreshold` value.',
      }),
    ),
    transactionsNoticeThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Percent of daily transactions limit that will trigger an email if activity exceeds it.',
      }),
    ),
  },
  { title: 'Quota' },
)

export const AccountAttributesSchema = t.Object(
  {
    accountName: t.Optional(t.String({ description: 'Name of the account' })),
    accountOnboarding: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the web application onboarding help is enabled for new users in the account.',
      }),
    ),
    allowedIp: t.Optional(
      t.Array(t.Object({ ipEnd: t.Optional(t.String()), ipStart: t.Optional(t.String()) }), {
        example: [{ ipEnd: '192.30.24.5', ipStart: '192.30.23.2' }],
        description: 'Range of IP addresses allowed to access this account.',
      }),
    ),
    branding: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: true,
        description:
          'Branding flag. Set to `true` if the account has branding functionality enabled.',
      }),
    ),
    brandingSettings: t.Optional(BrandingSettingsSchema),
    clientId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: '(ExaVault Use Only) Internal ID of the account in CMS.',
      }),
    ),
    complexPasswords: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Flag to indicate whether the account requires complex passwords. Set to `true` to require complex passwords on all users and shares.',
      }),
    ),
    created: t.Optional(
      t.Date({ example: '2017-01-12T09:06:21Z', description: 'Timestamp of account creation.' }),
    ),
    customDomain: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: true,
        description:
          'Custom domain flag. Set to `true` if account type allows custom domain functionality.',
      }),
    ),
    customSignature: t.Optional(
      t.String({
        example: null,
        description: 'Custom signature for all account emails users or recipients will receive.',
      }),
    ),
    externalDomains: t.Optional(
      t.Array(t.String(), {
        example: [],
        description: 'Custom domain used to brand this account.',
      }),
    ),
    maxUsers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1000,
        description:
          'Maximum number of users the account can have. This can be increased by contacting ExaVault Support.',
      }),
    ),
    modified: t.Optional(
      t.Date({
        example: '2017-06-03T20:42:05Z',
        description: 'Timestamp of account modification.',
      }),
    ),
    planDetails: t.Optional(PlanDetailsSchema),
    quota: t.Optional(QuotaSchema),
    secureOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Flag to indicate whether the account disables connections via insecure protocols (e.g. FTP). Set to `true` to disable all traffic over port 21.',
      }),
    ),
    showReferralLinks: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Flag to indicate showing of referrals links in the account. Set to `true` to include marketing messages in share invitations.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum([1, 0], {
        example: 1,
        description:
          'Account status flag. A one (1) means the account is active; zero (0) means it is suspended.',
        default: undefined,
      }),
    ),
    userCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 3,
        description: 'Current number of users on the account.',
      }),
    ),
    welcomeEmailContent: t.Optional(
      t.String({
        example: 'Welcome to your new account!',
        description: 'Content of welcome email each new user will receive.',
      }),
    ),
    welcomeEmailSubject: t.Optional(
      t.String({
        example: 'ExaVault File Sharing Account',
        description: 'Subject of welcome email each new user will receive.',
      }),
    ),
  },
  { title: '', description: '' },
)

export const AccountSchema = t.Object(
  {
    attributes: t.Optional(AccountAttributesSchema),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 13758,
        description: 'Account ID',
      }),
    ),
    relationships: t.Optional(
      t.Object(
        {
          masterUser: t.Optional(
            t.Object({
              data: t.Optional(
                t.Object({
                  id: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'ID of master user for account',
                    }),
                  ),
                  type: t.Optional(t.Literal('user', { example: 'user' })),
                }),
              ),
            }),
          ),
        },
        { title: 'MasterUser' },
      ),
    ),
    type: t.Optional(t.Literal('account', { description: 'Type of item. "account"' })),
  },
  { title: 'Account', description: 'Object contains all account properties.' },
)

export const UserPermissionsSchema = t.Object(
  {
    changePassword: t.Boolean({ description: 'Change (own) password permission flag' }),
    delete: t.Boolean({ description: 'Delete permission flag' }),
    deleteFormData: t.Boolean({
      description:
        'Delete form data permission flag. If true, user can remove data that was submitted for a receive folder. This applies only to data submitted in the receive folder form, not the actual files uploaded.',
    }),
    download: t.Boolean({ description: 'Download permission flag' }),
    list: t.Boolean({ description: 'View folder contents permission flag' }),
    modify: t.Boolean({ description: 'Modify permission flag' }),
    notification: t.Boolean({ description: 'Notifications permission flag' }),
    share: t.Boolean({ description: 'Sharing permission flag' }),
    upload: t.Boolean({ description: 'Upload permission flag' }),
    viewFormData: t.Boolean({
      description:
        'Access Form Data permission flag. If true, user can view submissions that have been stored for a receive folder. This includes any data submitted in the receive folder form.',
    }),
  },
  { title: 'UserPermissions' },
)

export const UserAttributesSchema = t.Object(
  {
    accessTimestamp: t.Optional(
      t.String({
        example: '2011-03-21T00:18:56-07:00',
        description: 'Timestamp of most recent successful user login.',
      }),
    ),
    accountName: t.String({
      example: 'exampleaccount',
      description: 'Name of the account this user belongs to.',
    }),
    created: t.Date({
      example: '2018-07-27T15:43:55-07:00',
      description: 'Timestamp of user creation.',
    }),
    email: t.Optional(
      t.String({ example: 'example@exavault.mail', description: 'Email address of the user.' }),
    ),
    expiration: t.Optional(
      t.String({
        example: '2020-06-30T13:33:30-07:00',
        description: 'Timestamp of user expiration.',
      }),
    ),
    firstLogin: t.Optional(
      t.Boolean({ example: false, description: '`true` if the user has logged into the system.' }),
    ),
    homePath: t.Optional(
      t.String({ example: '/', description: "Path to the user's home folder." }),
    ),
    locked: t.Optional(
      t.Boolean({ example: false, description: '`true` if the user is locked and cannot log in.' }),
    ),
    modified: t.Date({
      example: '2018-07-29T15:43:55-07:00',
      description: 'Timestamp of user modification.',
    }),
    nickname: t.String({ example: 'exampleuser', description: 'Nickname of the user.' }),
    onboarding: t.Boolean({
      example: false,
      description:
        'Whether the onboarding help system is enabled for this user. `true` means that additional help popups are displayed in the web application for this user.',
    }),
    permissions: UserPermissionsSchema,
    role: t.UnionEnum(['user', 'admin', 'master'], {
      example: 'user',
      description: "User's access level",
      default: undefined,
    }),
    status: t.UnionEnum([0, 1], {
      example: 1,
      description:
        'Indicates user activity status. `0` means the user is locked and cannot log in. `1` means the user is active and can log in.',
      default: undefined,
    }),
    timeZone: t.String({
      example: 'America/Chicago',
      description:
        "User's timezone. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.",
    }),
    username: t.String({ example: 'exampleuser', description: 'Username of the user.' }),
  },
  {
    title: 'UserAttributes',
    description: 'Attributes of the user including expiration, home directory, and permissions. ',
  },
)

export const UserSchema = t.Object(
  {
    attributes: t.Optional(UserAttributesSchema),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 655621,
        description: 'ID of the user.',
      }),
    ),
    relationships: t.Optional(
      t.Object(
        {
          homeResource: t.Optional(
            t.Object({
              data: t.Optional(
                t.Object({
                  id: t.Optional(
                    t.Integer({
                      format: 'int64',
                      maximum: 9007199254740991,
                      description: 'ID of home directory resource.',
                    }),
                  ),
                  type: t.Optional(
                    t.Literal('resource', {
                      example: 'resource',
                      description: 'Type is resource.',
                    }),
                  ),
                }),
              ),
            }),
          ),
          ownerAccount: t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description: 'ID of the account.',
                  }),
                ),
                type: t.Optional(
                  t.Literal('account', { example: 'account', description: 'Type is account.' }),
                ),
              }),
            ),
          }),
        },
        { description: 'Home resource and owner account relationship data for the user. ' },
      ),
    ),
    type: t.Optional(
      t.String({ example: 'user', description: 'Type of object being returned. Always "user"' }),
    ),
  },
  { title: 'User', description: 'Object contains user properties.' },
)

export const AccountResponseSchema = t.Object(
  {
    data: t.Optional(AccountSchema),
    included: t.Optional(
      t.Array(UserSchema, {
        description:
          'Array can contain objects specified in include param of the get call e.g User object',
      }),
    ),
    responseStatus: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
  },
  { title: 'AccountResponse' },
)

export const EmailListAttributesSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'Created datetime' })),
    emails: t.Optional(t.Array(t.String(), { description: 'Recipient emails in the email list' })),
    modified: t.Optional(t.Date({ description: 'Modified datetime' })),
    name: t.Optional(t.String({ description: 'Short title for email list' })),
  },
  {
    title: 'EmailListAttributes',
    description: 'Information for the email list, including its short title and recipient emails',
  },
)

export const RelationshipDataSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID number of related record' }),
    ),
    type: t.Optional(t.String({ description: 'Kind of record' })),
  },
  { title: 'RelationshipData', description: 'Identifying info for related record' },
)

export const EmailListOwnerUserSchema = t.Object(
  { data: t.Optional(RelationshipDataSchema) },
  { title: 'EmailListOwnerUser', description: 'Information for user who owns the email list' },
)

export const EmailListRelationshipsSchema = t.Object(
  { ownerUser: t.Optional(EmailListOwnerUserSchema) },
  { title: 'EmailListRelationships', description: 'Related record summary info' },
)

export const EmailListSchema = t.Object(
  {
    attributes: t.Optional(EmailListAttributesSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the email list' })),
    relationships: t.Optional(EmailListRelationshipsSchema),
    type: t.Optional(t.String({ description: 'Type of record. "emailList"' })),
  },
  { title: 'EmailList', description: 'A single email group list' },
)

export const EmailListCollectionResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(EmailListSchema)),
    included: t.Optional(t.Array(UserSchema)),
    responseStatus: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Http status of response' }),
    ),
    returnedResults: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    totalResults: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  },
  { title: 'EmailListCollectionResponse', description: 'Response object for list of email lists' },
)

export const EmailListResponseSchema = t.Object(
  {
    data: t.Optional(EmailListSchema),
    included: t.Optional(t.Array(UserSchema)),
    responseStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'Http Status code',
      }),
    ),
  },
  { title: 'EmailListResponse', description: 'Response object for a single email list.' },
)

export const EmptyResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(t.String(), { example: [] })),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response. ',
      }),
    ),
  },
  { title: 'EmptyResponse' },
)

export const ErrorSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: '<_ERROR_CODE>', description: 'Specific internal error string.' }),
    ),
    detail: t.Optional(
      t.String({
        example: '<_DETAIL>',
        description: 'human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    meta: t.Optional(
      t.Object(
        {},
        {
          example: '<_META_OBJECT>',
          description: 'Meta object containing non-standard meta-information about the error.',
        },
      ),
    ),
    title: t.Optional(
      t.String({ example: '<_TITLE>', description: 'Human readable summary of the problem.' }),
    ),
  },
  { title: 'Error' },
)

export const FormFieldSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1185,
        description: 'ID of the form field. ',
      }),
    ),
    name: t.Optional(t.String({ example: 'Your Name', description: 'Label of the field.' })),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
        description: 'Order that field appears on the form, starting from 0',
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          description: t.Optional(
            t.String({ example: null, description: 'Secondary description of field.' }),
          ),
          isRequired: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether this field must be completed before form can be submitted',
            }),
          ),
          senderEmail: t.Optional(t.Boolean()),
          useAsFolderName: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether to place submitted files into a subfolder named the contents of this field. Only takes effect when the `fileDropCreateFolders` parameter on the receive folder is `true`. `isRequired` must be set to `true` if this setting is `true`.',
            }),
          ),
          width: t.Optional(
            t.Number({
              format: 'float',
              example: 0.5,
              description: 'How much of the available width the field should occupy',
            }),
          ),
        },
        { description: 'Advanced field settings' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(['email', 'textarea', 'name', 'text'], {
        description: 'Field type',
        default: undefined,
      }),
    ),
  },
  { title: 'FormField' },
)

export const FormAttributesSchema = t.Object(
  {
    cssStyles: t.Optional(
      t.String({
        example:
          '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
        description: 'CSS Styles of the form.',
      }),
    ),
    elements: t.Optional(
      t.Array(FormFieldSchema, {
        example: [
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
        description: 'Array of form fields defined for the form',
      }),
    ),
    formDescription: t.Optional(
      t.String({
        example: 'Upload your photos to us',
        description: 'Text that appears at the top of a receive form',
      }),
    ),
    submitButtonText: t.Optional(
      t.String({
        example: 'Send Files',
        description: 'Text that appears on the submit button for the form',
      }),
    ),
    successMessage: t.Optional(
      t.String({
        example: 'Your files were uploaded',
        description: 'Message displayed to submitter after files are uploaded',
      }),
    ),
  },
  {
    title: 'FormAttributes',
    description: "Attributes of the form including it's included fields and css styles",
  },
)

export const FormSchema = t.Object(
  {
    attributes: t.Optional(FormAttributesSchema),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 823752,
        description: 'ID of the form.',
      }),
    ),
    relationships: t.Optional(
      t.Object(
        {
          share: t.Optional(
            t.Object({
              data: t.Optional(
                t.Object({
                  id: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 22,
                      description: 'ID of the share. ',
                    }),
                  ),
                  type: t.Optional(
                    t.Literal('share', { example: 'share', description: 'Type is share. ' }),
                  ),
                }),
              ),
            }),
          ),
        },
        { description: 'Share relationship data of the form. ' },
      ),
    ),
    type: t.Optional(t.String({ example: 'form', description: 'Type is "form".' })),
  },
  { title: 'Form', description: 'Regular form object.' },
)

export const FormEntryFieldSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'Email Adress', description: 'Field name' })),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Field order in the form',
      }),
    ),
    value: t.Optional(t.String({ example: 'example@example.com', description: 'Field value' })),
  },
  {
    title: 'FormEntryField',
    description: 'Attributes of the form including its included fields and css styles',
  },
)

export const FormEntrySchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        created: t.Optional(
          t.Date({ example: '2019-09-19T18:00:00Z', description: 'Timestamp of the submission' }),
        ),
        fields: t.Optional(t.Array(FormEntryFieldSchema)),
        modified: t.Optional(
          t.Date({
            example: '2019-09-20T18:00:00Z',
            description: 'Timestamp of the field modified date',
          }),
        ),
        paths: t.Optional(
          t.Array(t.String(), {
            example: ['/image1.jpg', '/image2.jpg', '/image3.jpg'],
            description: 'Full paths to files associated with the form submission',
          }),
        ),
        status: t.Optional(
          t.UnionEnum(['pending', 'completed'], {
            example: 'completed',
            description: 'Form entry status',
            default: undefined,
          }),
        ),
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 12345,
        description: 'Form entry id',
      }),
    ),
    type: t.Optional(t.String({ example: 'formEntry', description: 'Type of item. "formEntry"' })),
  },
  { title: 'FormEntry', description: 'Contains the data submitted for a form.' },
)

export const FormEntryResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(FormEntrySchema, { description: 'Object submissions data for form.' }),
    ),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response. ',
      }),
    ),
    returnedResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Number of returned results. ',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total results found. ' }),
    ),
  },
  {
    example: {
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
    title: 'FormEntryResponse',
    description: 'Response object of the form data.',
  },
)

export const FormFieldUploadAreaSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1103,
        description: 'ID of the form field. ',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Upload Area', description: 'Label of the field (not used).' }),
    ),
    order: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
        description: 'Order that field appears on the form, starting from 0',
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          fileTypes: t.Optional(
            t.String({
              example: null,
              description:
                'File types that can be uploaded. Comma-delimited string of MIME file types.',
            }),
          ),
        },
        { description: 'Advanced field settings' },
      ),
    ),
    type: t.Optional(t.Literal('upload_area', { description: 'Type is upload_area.' })),
  },
  { title: 'FormFieldUploadArea' },
)

export const ShareMessageSchema = t.Object(
  {
    body: t.Optional(
      t.String({
        example: 'You have files available for download.',
        description: 'Share invitation message text.',
      }),
    ),
    created: t.Optional(
      t.Date({ example: '2017-01-26T18:10:47Z', description: 'Timestamp of message creation.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 397584,
        description: 'Message id.',
      }),
    ),
    modified: t.Optional(
      t.Date({
        example: '2017-01-28T13:10:47Z',
        description: 'Timestamp of message modification.',
      }),
    ),
    shareId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 3544253,
        description: 'ID of associated share',
      }),
    ),
    subject: t.Optional(
      t.String({
        example: 'Files available for download',
        description: 'Share invitation message subject.',
      }),
    ),
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 119394,
        description: 'User ID who generated share invite',
      }),
    ),
  },
  { title: 'Message' },
)

export const ShareRecipientSchema = t.Object(
  {
    created: t.Optional(
      t.Date({
        example: '2017-01-26T18:10:47Z',
        description: 'Timestamp of adding recipient to the share.',
      }),
    ),
    email: t.Optional(
      t.String({ example: 'recipient@example.com', description: 'Recipient email address.' }),
    ),
    hash: t.Optional(t.String({ example: 'fseowxan', description: 'Share hash.' })),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2,
        description: 'ID of the recipient.',
      }),
    ),
    received: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: false,
        description:
          'Set to true if recipient has accessed the share. Note this is set to true when the recipient clicks the link to access the share; not when they download a file.',
      }),
    ),
    sent: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: true,
        description: 'Set to true if invite email was sent; false otherwise.',
      }),
    ),
    shareId: t.Optional(
      t.String({ example: 23, description: 'ID of the share that the recipoient belongs to.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['owner', 'direct'], {
        example: 'owner',
        description: 'Type of the recipient.',
        default: undefined,
      }),
    ),
  },
  { title: 'ShareRecipient' },
)

export const ShareAttributesSchema = t.Object(
  {
    accessDescription: t.Optional(
      t.String({
        example: 'Download only',
        description: 'Description of the share access rights.',
      }),
    ),
    accessMode: t.Optional(AccessModeSchema),
    created: t.Optional(
      t.Date({ example: '2017-01-28T13:10:47Z', description: 'Timestamp of share creation.' }),
    ),
    embed: t.Optional(t.Boolean({ example: false, description: 'True if share can be embedded.' })),
    expiration: t.Optional(
      t.String({ example: null, description: 'Expiration date of the share.' }),
    ),
    expired: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: false,
        description: 'True if the share has expired.',
      }),
    ),
    fileDropCreateFolders: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: false,
        description:
          'Flag to show if separate folders should be created for each file upload to receive folder.',
      }),
    ),
    formId: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the form.' })),
    hasNotification: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: false,
        description: 'True if share has notification.',
      }),
    ),
    hasPassword: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: false,
        description: 'True if the share has password.',
      }),
    ),
    hash: t.Optional(t.String({ example: 'hd1e-3erufo72', description: 'Share hash.' })),
    inherited: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: false,
        description: 'True if share inherited from parent folder.',
      }),
    ),
    messages: t.Optional(
      t.Array(ShareMessageSchema, { description: 'Array of invitation messages.' }),
    ),
    modified: t.Optional(
      t.Date({
        example: null,
        description: "Timestamp of share modification. Can be `null` if it wasn't modified.",
      }),
    ),
    name: t.Optional(t.String({ example: 'Example Folder', description: 'Share name.' })),
    ownerHash: t.Optional(
      t.String({ example: 'hd1e-3erufo72-fsxak999', description: "Share owner's hash." }),
    ),
    paths: t.Optional(
      t.Array(t.String(), {
        example: ['/Example Folder'],
        description: 'Path to the shared resource in your account.',
      }),
    ),
    public: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: true,
        description: 'True if the share has a public url.',
      }),
    ),
    recipients: t.Optional(
      t.Array(ShareRecipientSchema, {
        example: [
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
        description: 'Array of recipients.',
      }),
    ),
    requireEmail: t.Optional(
      t.Boolean({ example: true, description: 'True if share requires email to access.' }),
    ),
    resent: t.Optional(
      t.Date({
        example: null,
        description: 'Invitations resent date. Can be `null` if resent never happened.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum([0, 1], {
        example: 1,
        description: 'Share activity status. Can be active (1) or deactivated (0).',
        default: undefined,
      }),
    ),
    trackingStatus: t.Optional(
      t.UnionEnum(['complete', 'incomplete', 'pending'], {
        description:
          "Checks recipient received status and returns whether it's been received (`complete`,) partial received (`incomplete`,) or not received yet (`pending`.)",
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['shared_folder', 'send', 'receive'], {
        example: 'shared_folder',
        description: 'Type of share.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'ShareAttributes',
    description: 'Attributes of the share including the name, path and share recipients. ',
  },
)

export const ShareSchema = t.Object(
  {
    attributes: t.Optional(ShareAttributesSchema),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 655621,
        description: 'ID of the share.',
      }),
    ),
    relationships: t.Optional(
      t.Object(
        {
          messages: t.Optional(
            t.Array(
              t.Object(
                {
                  data: t.Optional(
                    t.Object(
                      {
                        id: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            example: 21,
                            description: 'ID of the message.',
                          }),
                        ),
                        type: t.Optional(
                          t.Literal('message', {
                            example: 'message',
                            description: 'Type is message. ',
                          }),
                        ),
                      },
                      { title: 'ShareMessageData' },
                    ),
                  ),
                },
                { title: 'ShareRelationshipsMessage' },
              ),
            ),
          ),
          notifications: t.Optional(
            t.Array(
              t.Object(
                {
                  data: t.Optional(
                    t.Object({
                      id: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 9,
                          description: 'ID of the notification. ',
                        }),
                      ),
                      type: t.Optional(
                        t.Literal('notification', {
                          example: 'notification',
                          description: 'Type is notification. ',
                        }),
                      ),
                    }),
                  ),
                },
                { title: 'ShareRelationshipsNotification' },
              ),
            ),
          ),
          owner: t.Optional(
            t.Object(
              {
                data: t.Optional(
                  t.Object({
                    id: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        example: 12345,
                        description: 'ID of the owner.',
                      }),
                    ),
                    type: t.Optional(t.String({ description: 'Type is user.' })),
                  }),
                ),
              },
              { title: 'ShareRelationshipsOwner' },
            ),
          ),
          resources: t.Optional(
            t.Array(
              t.Object(
                {
                  data: t.Optional(
                    t.Object(
                      {
                        id: t.Optional(
                          t.Integer({
                            format: 'int64',
                            maximum: 9007199254740991,
                            example: 12345,
                            description: 'ID of the shared resource.',
                          }),
                        ),
                        type: t.Optional(
                          t.Literal('resource', {
                            example: 'resource',
                            description: 'Type is resource. ',
                          }),
                        ),
                      },
                      { title: 'ShareResourceData' },
                    ),
                  ),
                },
                { title: 'ShareRelationshipsResource' },
              ),
            ),
          ),
        },
        {
          title: 'ShareRelationships',
          description: 'Message, owner, resource, and notification relationships of the share. ',
        },
      ),
    ),
    type: t.Optional(t.Literal('share', { example: 'share', description: 'Type of the share. ' })),
  },
  { title: 'Share', description: 'Object contains share properties.' },
)

export const FormResponseSchema = t.Object(
  {
    data: t.Optional(FormSchema),
    included: t.Optional(t.Array(ShareSchema)),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response. ',
      }),
    ),
  },
  { title: 'Regular form response', description: 'Response object for forms.' },
)

export const NotificationRecipientSchema = t.Object(
  {
    created: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56Z',
        description: 'Timestamp of adding notification recipient.',
      }),
    ),
    email: t.Optional(
      t.String({ example: 'exampleuser@example.com', description: 'Recipient email.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2,
        description: 'ID of the recipient.',
      }),
    ),
    modified: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56Z',
        description: 'Timestamp of notification recipient modification.',
      }),
    ),
    notificationId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 23,
        description: 'ID of the notification that the recipient belongs to.',
      }),
    ),
  },
  { title: 'NotificationRecipient' },
)

export const NotificationAttributesSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['upload', 'download', 'delete', 'all'], {
        example: 'all',
        description: 'Action that triggers notification.',
        default: undefined,
      }),
    ),
    created: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56Z',
        description: 'Timestamp of notifiction creation.',
      }),
    ),
    message: t.Optional(
      t.String({
        example: null,
        description: 'Custom message that will be sent to the notification recipients.',
      }),
    ),
    modified: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56Z',
        description: 'Timestamp of notification modification.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'examplefolder',
        description: 'Name of the item that the notification is set on.',
      }),
    ),
    path: t.Optional(
      t.String({
        example: '/examplefolder',
        description: 'Path to the item that the notification is set on.',
      }),
    ),
    readableDescription: t.Optional(
      t.String({
        example: "anybody changes, downloads or deletes '/examplefile.jpg'",
        description: 'Human readable description of the notification.',
      }),
    ),
    readableDescriptionWithoutPath: t.Optional(
      t.String({
        example: 'anybody changes or downloads this file',
        description: 'Human readable description of the notification without item path.',
      }),
    ),
    recipients: t.Optional(
      t.Array(NotificationRecipientSchema, { description: 'Notification recipients.' }),
    ),
    sendEmail: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: true,
        description: 'Whether or not an email will send when the notification is triggered.',
      }),
    ),
    shareId: t.Optional(
      t.String({ example: null, description: 'ID of the share that the notification belogns to.' }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['file', 'folder', 'shared_folder', 'send_receipt', 'share_receipt', 'file_drop'],
        {
          example: 'folder',
          description: 'Type of the resource the notification is attached to. ',
          default: undefined,
        },
      ),
    ),
    userId: t.Optional(
      t.String({ example: 2, description: 'ID of the user that the notification belongs to.' }),
    ),
    usernames: t.Optional(
      t.Array(t.String(), {
        example: ['notice_user_all'],
        description: 'Detail on which users can trigger the notification.',
      }),
    ),
  },
  {
    title: 'NotificationAttributes',
    description: 'Attributes for the notification including the path, recipients, and share data. ',
  },
)

export const NotificationSchema = t.Object(
  {
    attributes: t.Optional(NotificationAttributesSchema),
    id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    relationships: t.Optional(
      t.Object({
        ownerUser: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12345 })),
                type: t.Optional(t.Literal('user', { example: 'user' })),
              }),
            ),
          }),
        ),
        resource: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2345 }),
                ),
                type: t.Optional(t.String({ example: 'resource' })),
              }),
            ),
          }),
        ),
        share: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    example: 2,
                  }),
                ),
                type: t.Optional(t.String({ example: 'share' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Optional(t.String({ example: 'notification' })),
  },
  { title: 'Notification', description: 'Object containing notification properties.' },
)

export const ResourceAttributesSchema = t.Object(
  {
    accessedAt: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56-07:00',
        description: 'Date-time of the time when resource was accessed.',
      }),
    ),
    accessedTime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UNIX timestamp of last access',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56-07:00',
        description: 'Date-time of resource creation.',
      }),
    ),
    createdBy: t.Optional(
      t.String({ example: 'exampleuser', description: 'Username of the creator.' }),
    ),
    createdTime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UNIX timestamp of resource creation',
      }),
    ),
    extension: t.Optional(
      t.String({
        description: 'Resource extension. Property exists only if resource `type` is file.',
      }),
    ),
    fileCount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of files within folder. null if resource type is a file.',
      }),
    ),
    hash: t.Optional(
      t.String({
        example: 'ec4aa9a91be282666a165899a14f29b1',
        description: 'Unique hash of the resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'examplefolder',
        description: 'Resource name, e.g. the name of the file or folder.',
      }),
    ),
    path: t.Optional(
      t.String({ example: '/examplefolder', description: 'Full path to the resource.' }),
    ),
    previewable: t.Optional(
      t.Union([t.Literal(true), t.Literal(false)], {
        example: true,
        description: 'Can resource be previewed. Property equals `null` if resource `type` is dir.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'Resource size in bytes',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['file', 'dir'], { description: 'Type of the resource.', default: undefined }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56-07:00',
        description: 'Date-time of resource modification.',
      }),
    ),
    updatedTime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UNIX timestamp of resource modification',
      }),
    ),
    uploadDate: t.Optional(
      t.Date({
        example: '2011-03-21T00:18:56-07:00',
        description: 'Timestamp of resource upload.',
      }),
    ),
  },
  { title: 'ResourceAttributes', description: 'Attributes of resource' },
)

export const ResourceSchema = t.Object(
  {
    attributes: t.Optional(ResourceAttributesSchema),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    relationships: t.Optional(
      t.Object({
        directFile: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    example: 2,
                  }),
                ),
                type: t.Optional(t.String({ example: 'directFile' })),
              }),
            ),
          }),
        ),
        notifications: t.Optional(
          t.Array(
            t.Object({
              data: t.Optional(
                t.Object({
                  id: t.Optional(
                    t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                      example: 2,
                    }),
                  ),
                  type: t.Optional(t.String({ example: 'notification' })),
                }),
              ),
            }),
          ),
        ),
        parentResource: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 }),
                ),
                type: t.Optional(t.String({ example: 'resource' })),
              }),
            ),
          }),
        ),
        share: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    example: 2345,
                  }),
                ),
                type: t.Optional(t.String({ example: 'share' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Optional(
      t.Literal('resource', { example: 'resource', description: 'Type of item. "resource"' }),
    ),
  },
  { title: 'Resource', description: 'All properties of the resource.' },
)

export const NotificationCollectionResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(NotificationSchema)),
    included: t.Optional(t.Array(t.Union([ShareSchema, UserSchema, ResourceSchema]))),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
    returnedResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Number of returned results.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total results found. ' }),
    ),
  },
  {
    title: 'NotificationCollectionResponse',
    description: 'Response object for notifications collection.',
  },
)

export const NotificationResponseSchema = t.Object(
  {
    data: t.Optional(NotificationSchema),
    included: t.Optional(t.Array(t.Union([ShareSchema, UserSchema, ResourceSchema]))),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
  },
  { title: 'NotificationResponse', description: 'Response object for notifications.' },
)

export const PreviewFileSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        image: t.Optional(
          t.String({
            example: 'iVBORw0KGgoAAAANSUhEUgAAACIAAAAoCAYAAACb3CikAAAABGdBTUEAALGPC',
            description: 'Binary image content, base64 encoded.',
          }),
        ),
        imageHash: t.Optional(
          t.String({
            example: '6afaa3ef4056dc602ccfc69ab52d6f40',
            description: 'hash of the image.',
          }),
        ),
        pageCount: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 10,
            description:
              'Amount of pages available in the file. Used only for multipage documents.',
          }),
        ),
        size: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2186,
            description: 'Size of the image in bytes.',
          }),
        ),
      }),
    ),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    type: t.Optional(t.String({ example: 'preview' })),
  },
  { title: 'PreviewFile', description: 'Object with preview image properties.' },
)

export const PreviewFileResponseSchema = t.Object(
  {
    data: t.Optional(PreviewFileSchema),
    responseStatus: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 200, description: 'HTTP Status Code' }),
    ),
  },
  { title: 'PreivewFileResponse', description: 'Response object for preview file' },
)

export const ResourceCollectionResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(ResourceSchema)),
    included: t.Optional(
      t.Array(
        t.Union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
      ),
    ),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
    returnedResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Count of returned results.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Total count of results found.',
      }),
    ),
  },
  {
    title: 'ResourceCollectionResponse',
    description: 'Response object for collection of resources.',
  },
)

export const ResourceCopyMoveSchema = t.Object(
  {
    data: t.Optional(ResourceSchema),
    meta: t.Optional(
      t.Object(
        {},
        {
          example: { id: 2321 },
          description: 'Meta object containing non-standard meta-information about the operation.',
        },
      ),
    ),
  },
  { title: 'ResourceCopyMove', description: 'Resource which was successfully copied or moved.' },
)

export const ResourceDeleteSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    meta: t.Optional(
      t.Object(
        {},
        {
          example: { id: 2321 },
          description:
            'Meta object containing non-standard meta-information about the delete operation.',
        },
      ),
    ),
    type: t.Optional(
      t.Literal('resource', { example: 'resource', description: 'Type of item. "resource"' }),
    ),
  },
  { title: 'ResourceDelete', description: 'All properties of the resource delete object' },
)

export const ResourceMultiResponseSchema = t.Object(
  { responses: t.Optional(t.Array(t.Union([ResourceDeleteSchema, ErrorSchema]))) },
  { title: 'ResourceDeleteMultiResponse' },
)

export const ResourceResponseSchema = t.Object(
  {
    data: t.Optional(ResourceSchema),
    included: t.Optional(
      t.Array(
        t.Union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]),
      ),
    ),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response. ',
      }),
    ),
  },
  { title: 'ResourceResponse', description: 'Response object for resources.' },
)

export const SSHKeyAttributesSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'The date-time the SSH Key was created.' })),
    fingerprint: t.Optional(
      t.String({
        description:
          'The Key Fingerprint. The fingerprint can be used to identify and keep track of the key without exposing the actual credential. ',
      }),
    ),
    lastLogin: t.Optional(
      t.Date({ description: 'The date-time the SSH Key was last used to access ExaVault. ' }),
    ),
  },
  { title: 'SSHKeysAttributes' },
)

export const SSHKeySchema = t.Object(
  {
    attributes: t.Optional(SSHKeyAttributesSchema),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 655621,
        description: 'ID of the key.',
      }),
    ),
    relationships: t.Optional(
      t.Object({
        ownerUser: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                type: t.Optional(t.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Optional(
      t.Literal('sshKey', { example: 'sshKey', description: 'Type of the object. ' }),
    ),
  },
  { title: 'SSH Key', description: 'Object representing an SSH Key associated with a user.' },
)

export const SSHKeyCollectionResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SSHKeySchema)),
    included: t.Optional(t.Array(UserSchema)),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
    returnedResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Number of returned results.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total results found. ' }),
    ),
  },
  { title: 'SSHKeyCollectionResponse' },
)

export const SSHKeyResponseSchema = t.Object(
  {
    data: t.Optional(SSHKeySchema),
    included: t.Optional(t.Array(UserSchema)),
    responseStatus: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Http status code of the response.' }),
    ),
  },
  { title: 'SSHKeyResponse' },
)

export const SessionActivityEntrySchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        bytesTransferred: t.Optional(
          t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10815676 }),
        ),
        created: t.Optional(t.String({ example: '2019-10-18T06:48:40Z' })),
        duration: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5 })),
        fileName: t.Optional(
          t.String({ example: '/test2/Cassandra2020The20Definitive20Guide.2030947496.pdf' }),
        ),
        fileSource: t.Optional(t.String({ example: '' })),
        ipAddress: t.Optional(t.String({ example: '185.223.113.224' })),
        operation: t.Optional(t.String({ example: 'PASS' })),
        protocol: t.Optional(t.String({ example: 'web' })),
        sessionId: t.Optional(
          t.String({ example: '5da9b4a8bd961dfa0a56fa0dc15aaffe57069271b389e' }),
        ),
        status: t.Optional(t.String({ example: '-' })),
        username: t.Optional(t.String({ example: 'ykravchuk' })),
      }),
    ),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 })),
    type: t.Optional(t.Literal('sessionActivity', { example: 'sessionActivity' })),
  },
  { title: 'SessionActivityEntry', description: 'Single entry of session activity' },
)

export const SessionActivityResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(SessionActivityEntrySchema)),
    responseStatus: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
    returnedResults: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
    totalResults: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
  },
  { title: 'SessionActivityResponse', description: 'Session activity list response' },
)

export const ShareCollectionResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(ShareSchema)),
    included: t.Optional(t.Array(t.Union([UserSchema, NotificationSchema, ResourceSchema]))),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
    returnedResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Number of returned results.',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total results found. ' }),
    ),
  },
  { title: 'ShareCollectionResponse' },
)

export const ShareRecipientsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(t.String({ format: 'email' }), {
        example: ['test+3@example.com', 'test+4@example.com'],
      }),
    ),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
  },
  { title: 'ShareRecipientsResponse' },
)

export const ShareResponseSchema = t.Object(
  {
    data: t.Optional(ShareSchema),
    included: t.Optional(t.Array(t.Union([UserSchema, NotificationSchema, ResourceSchema]))),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
  },
  { title: 'ShareResponse', description: 'Response object for shares.' },
)

export const UserCollectionResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  included: t.Optional(t.Array(t.Union([AccountSchema, ResourceSchema]))),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'Http status code of the response. ',
    }),
  ),
  returnedResults: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Number of results returned.',
    }),
  ),
  totalResults: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total results found.' }),
  ),
})

export const UserResponseSchema = t.Object(
  {
    data: t.Optional(UserSchema),
    included: t.Optional(t.Array(t.Union([AccountSchema, ResourceSchema]))),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http code for the response.',
      }),
    ),
  },
  { title: 'UserResponse', description: 'Response object for users.' },
)

export const WebhookTriggersSchema = t.Object(
  {
    resources: t.Optional(
      t.Object({
        compress: t.Optional(
          t.Boolean({
            description: 'Send webhook messages when resources are compressed into an archive.',
          }),
        ),
        copy: t.Optional(
          t.Boolean({ description: 'Send webhook messages when resources are copied.' }),
        ),
        createFolder: t.Optional(
          t.Boolean({ description: 'Send webhook messages when a new folder is created.' }),
        ),
        delete: t.Optional(
          t.Boolean({ description: 'Send webhook messages when resources are deleted' }),
        ),
        download: t.Optional(
          t.Boolean({ description: 'Send webhook messages when resources are downloaded.' }),
        ),
        extract: t.Optional(
          t.Boolean({
            description: 'Send webhook messages when resources are extracted from an archive.',
          }),
        ),
        move: t.Optional(
          t.Boolean({ description: 'Send webhook messages when resources are moved.' }),
        ),
        rename: t.Optional(
          t.Boolean({ description: 'Send webhook messages when resources are renamed.' }),
        ),
        upload: t.Optional(
          t.Boolean({ description: 'Send webhook messages when resources are uploaded.' }),
        ),
      }),
    ),
    shares: t.Optional(
      t.Object({
        formSubmit: t.Optional(
          t.Boolean({
            description: 'Send webhook messages when a receive folder form is submitted.',
          }),
        ),
      }),
    ),
  },
  { title: 'WebhookTriggers' },
)

export const WebhookAttributesSchema = t.Object(
  {
    created: t.Optional(
      t.Date({
        example: '2021-03-04T22:22:00-08:00',
        description: 'Timestamp when webhook configuration was added to system.',
      }),
    ),
    endpointUrl: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com/webhook',
        description: 'The endpoint is where the webhook request will be sent.',
      }),
    ),
    failed: t.Optional(
      t.Boolean({
        description: 'Whether webhook has been disabled for too many consecutive failures',
      }),
    ),
    modified: t.Optional(
      t.Date({
        example: '2021-03-04T22:23:03-08:00',
        description: 'Timestamp when webhook configuration was last modified',
      }),
    ),
    responseVersion: t.Optional(
      t.UnionEnum(['v1', 'v2'], {
        example: 'v2',
        description: 'The version of webhook request to send to the endpoint URL',
        default: undefined,
      }),
    ),
    triggers: t.Optional(WebhookTriggersSchema),
    verificationToken: t.Optional(
      t.String({
        example: '8df8200f7dee90ba4a41abe39c858c6c',
        description: 'Token for verifying sender is ExaVault',
      }),
    ),
  },
  { title: 'WebhookAttributes' },
)

export const WebhookSchema = t.Object(
  {
    attributes: t.Optional(WebhookAttributesSchema),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    relationships: t.Optional(
      t.Object({
        ownerAccount: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 23422,
                    description: 'Account ID',
                  }),
                ),
                type: t.Optional(
                  t.String({ example: 'account', description: 'Type of thing it is "account"' }),
                ),
              }),
            ),
          }),
        ),
        resource: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 134122,
                    description: 'ID of the resource associated with the webhook',
                  }),
                ),
                type: t.Optional(
                  t.String({ example: 'resource', description: 'Type of thing it is. "resource"' }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Optional(
      t.String({ example: 'webhook', description: 'Type of thing it is. "webhook"' }),
    ),
  },
  { title: 'Webhook' },
)

export const WebhookActivityAttributesV1Schema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Unique ID of account' })),
    attemptId: t.Optional(t.String({ description: 'Event - retry identifier' })),
    created: t.Optional(
      t.String({ description: 'Date and time of webhook message being generated by system' }),
    ),
    details: t.Optional(
      t.Object(
        {
          accountName: t.Optional(t.String({ description: 'Account master username' })),
          attempt: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of times the system has attempted to send',
            }),
          ),
          attemptId: t.Optional(t.String({ description: 'Entry - retry identifier' })),
          event: t.Optional(t.String({ description: 'Type of related activity' })),
          protocol: t.Optional(
            t.String({ description: 'Type of connection used for related activity' }),
          ),
          username: t.Optional(
            t.String({
              description:
                'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
            }),
          ),
        },
        { title: 'WebhookV1Details' },
      ),
    ),
    endpointUrl: t.Optional(
      t.String({ format: 'uri', description: 'The URL the message was sent to' }),
    ),
    event: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Event type', default: undefined },
      ),
    ),
    ipAddress: t.Optional(t.String({ description: 'IP Address of related activity' })),
    resend: t.Optional(
      t.Boolean({ description: 'Whether this attempt was a re-send of a previous attempt' }),
    ),
    resourcePath: t.Optional(t.String({ description: 'Path of resource that matched webhook' })),
    response: t.Optional(
      t.String({ description: 'Body of web response returned by webhook listener' }),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'HTTP Status Code returned by webhook listener',
      }),
    ),
    username: t.Optional(t.String({ description: 'Username of related activity' })),
    webhookFormat: t.Optional(
      t.String({ description: 'What version of webhook message is being sent `v1`' }),
    ),
    webhookId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Unique ID of webhook configuration' }),
    ),
    webhookPath: t.Optional(t.String({ description: 'Path that webhook is watching' })),
  },
  { title: 'WebhookActivityAttributesV1' },
)

export const WebhookActivityAttributesV2Schema = t.Object(
  {
    accountId: t.Optional(t.String({ description: 'Unique ID of account' })),
    attemptId: t.Optional(t.String({ description: 'Event - retry identifier' })),
    created: t.Optional(
      t.String({ description: 'Date and time of webhook message being generated by system' }),
    ),
    details: t.Optional(
      t.Object(
        {
          accountName: t.Optional(t.String({ description: 'Account master username' })),
          attemptId: t.Optional(t.String({ description: 'Entry - retry identifier' })),
          event: t.Optional(t.String({ description: 'Type of related activity' })),
          eventData: t.Optional(
            t.Object(
              {
                formDetails: t.Optional(t.Array(t.Object({}))),
                resources: t.Optional(
                  t.Array(
                    t.Object({
                      accessedAt: t.Optional(
                        t.Date({
                          description: 'Date and time resource was most recently downloaded',
                        }),
                      ),
                      createdAt: t.Optional(
                        t.Date({ description: 'Date and time of resource creation' }),
                      ),
                      createdBy: t.Optional(
                        t.String({ description: 'Username who originally created resource' }),
                      ),
                      fileCount: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description:
                            'Number of resources contained in this folder. If this is a file, fileCount is null',
                        }),
                      ),
                      hash: t.Optional(t.String({ description: 'Resource hash value' })),
                      id: t.Optional(
                        t.Integer({ maximum: 9007199254740991, description: 'Resource ID' }),
                      ),
                      name: t.Optional(t.String({ description: 'Resource name' })),
                      path: t.Optional(t.String({ description: 'Full path to resource' })),
                      previewable: t.Optional(
                        t.Boolean({ description: 'Whether the resource can be previewed' }),
                      ),
                      size: t.Optional(
                        t.Integer({
                          format: 'int32',
                          minimum: -2147483648,
                          maximum: 2147483647,
                          description: 'Size of resource in bytes',
                        }),
                      ),
                      type: t.Optional(
                        t.String({ description: 'Type of resource `file` or `dir`' }),
                      ),
                      updatedAt: t.Optional(
                        t.Date({ description: 'Date and time resource was most recently changed' }),
                      ),
                      uploadDate: t.Optional(
                        t.Date({ description: 'Date resource was first uploaded' }),
                      ),
                    }),
                  ),
                ),
                share: t.Optional(
                  t.Array(
                    t.Object({
                      accessDescription: t.Optional(
                        t.String({
                          description:
                            'Human readable description of what visitors are allowed to do with the receive folder',
                        }),
                      ),
                      accessMode: t.Optional(AccessModeSchema),
                      assets: t.Optional(
                        t.Array(t.String(), { description: 'List of items included in the share' }),
                      ),
                      created: t.Optional(t.Date({ description: 'Date and ti' })),
                      embed: t.Optional(
                        t.Boolean({
                          description:
                            'Whether the receive folder can be embedded within a web page',
                        }),
                      ),
                      expiration: t.Optional(
                        t.String({
                          description: 'Date and time when the receive folder will no longer be ',
                        }),
                      ),
                      expired: t.Optional(
                        t.Boolean({
                          description: 'Whether access to the receive folder has expired',
                        }),
                      ),
                      fileDropCreateFolders: t.Optional(
                        t.Boolean({
                          description:
                            'Whether files should be automatically placed in subfolders of the receive folder',
                        }),
                      ),
                      formId: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'ID of the associated form',
                        }),
                      ),
                      hasNotification: t.Optional(
                        t.Boolean({
                          description: 'Whether delivery receipts are enabled for this share',
                        }),
                      ),
                      hasPassword: t.Optional(
                        t.Boolean({
                          description:
                            'Whether the receive folder requires visitors to enter a password',
                        }),
                      ),
                      hash: t.Optional(t.String({ description: 'Hash value of the receive' })),
                      id: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Unique ID of associated receive folder',
                        }),
                      ),
                      inherited: t.Optional(
                        t.Boolean({
                          description: 'Whether this share is inherited from a parent fol',
                        }),
                      ),
                      isPublic: t.Optional(
                        t.Boolean({
                          description:
                            'Whether visitors can acccess the receive folder without an invitation link',
                        }),
                      ),
                      messages: t.Optional(
                        t.Array(ShareMessageSchema, {
                          description: 'Invitation messages sent for receive folder',
                        }),
                      ),
                      modified: t.Optional(
                        t.Date({ description: 'Date and time when the share was last changed' }),
                      ),
                      name: t.Optional(t.String({ description: 'Name of receiv' })),
                      ownerHash: t.Optional(
                        t.String({
                          description: 'Hash value of the user who "owns" the receive fo',
                        }),
                      ),
                      paths: t.Optional(t.Array(t.String(), { description: 'List' })),
                      recipients: t.Optional(
                        t.Array(ShareRecipientSchema, {
                          description: 'List of recipients invited  to the receive folder',
                        }),
                      ),
                      requireEmail: t.Optional(
                        t.Boolean({
                          description:
                            'Whether visitors must enter their email addresses to access the receive folder',
                        }),
                      ),
                      resent: t.Optional(
                        t.Boolean({
                          description:
                            'Whether invitations to the receive folder have been re-sent to recipients',
                        }),
                      ),
                      status: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: '1 if share is active. 0 if not.',
                        }),
                      ),
                      trackingStatus: t.Optional(
                        t.String({
                          description: 'Status of invitations sent for this receive folder',
                        }),
                      ),
                      type: t.Optional(t.String({ description: 'Type of share **"receive"**' })),
                    }),
                  ),
                ),
                transferStatus: t.Optional(
                  t.String({
                    description:
                      'For uploads, and downloads, whether the file transferred OK. `success` means the transfer did not have errors',
                  }),
                ),
              },
              { title: 'WebhookV2EventData' },
            ),
          ),
          eventTimestamp: t.Optional(
            t.Date({ description: 'Date and time event originally took place' }),
          ),
          ipAddress: t.Optional(t.String({ description: 'IP address of related activity' })),
          protocol: t.Optional(
            t.String({ description: 'Type of connection used for related activity' }),
          ),
          username: t.Optional(
            t.String({
              description:
                'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
            }),
          ),
        },
        { title: 'WebhookV2Details' },
      ),
    ),
    endpointUrl: t.Optional(
      t.String({ format: 'uri', description: 'The URL the message was sent to' }),
    ),
    event: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Event type', default: undefined },
      ),
    ),
    ipAddress: t.Optional(t.String({ description: 'IP Address of related activity' })),
    resend: t.Optional(
      t.Boolean({ description: 'Whether this attempt was a re-send of a previous attempt' }),
    ),
    resourcePath: t.Optional(t.String({ description: 'Path of resource that matched webhook' })),
    response: t.Optional(
      t.String({ description: 'Body of web response returned by webhook listener' }),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'HTTP Status Code returned by webhook listener',
      }),
    ),
    username: t.Optional(t.String({ description: 'Username of related activity' })),
    webhookFormat: t.Optional(
      t.String({ description: 'What version of webhook message is being sent `v2`' }),
    ),
    webhookId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Unique ID of webhook configuration' }),
    ),
    webhookPath: t.Optional(t.String({ description: 'Path that webhook is watching' })),
  },
  { title: 'WebhookActivityAttributesV2' },
)

export const WebhookActivityEntrySchema = t.Object(
  {
    attributes: t.Optional(
      t.Union([WebhookActivityAttributesV2Schema, WebhookActivityAttributesV1Schema]),
    ),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 })),
    type: t.Optional(t.Literal('webhookActivity', { example: 'webhookActivity' })),
  },
  { title: 'WebhookActivityEntry' },
)

export const WebhookActivityResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(WebhookActivityEntrySchema)),
    responseStatus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'Http status code of the response.',
      }),
    ),
    returnedResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'Number of results returned. ',
      }),
    ),
    totalResults: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total results found.' }),
    ),
  },
  { title: 'WebhookActivityResponse', description: 'Session activity list response' },
)

export const WebhookCollectionResponseSchema = t.Object({
  data: t.Optional(t.Array(WebhookSchema)),
  included: t.Optional(t.Array(t.Union([AccountSchema, ResourceSchema]))),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'Http status code of the response. ',
    }),
  ),
  returnedResults: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Number of results returned.',
    }),
  ),
  totalResults: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Total results found.' }),
  ),
})

export const WebhookResponseSchema = t.Object({
  data: t.Optional(t.Array(WebhookSchema)),
  included: t.Optional(t.Array(t.Union([AccountSchema, ResourceSchema]))),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'Http status code of the response. ',
    }),
  ),
})
