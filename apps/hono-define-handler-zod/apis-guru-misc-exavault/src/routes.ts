import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessModeSchema = z
  .object({
    delete: z
      .boolean()
      .meta({ description: 'Whether share allows visitors to delete contents' })
      .exactOptional(),
    download: z
      .boolean()
      .meta({ description: 'Whether share allows visitors to download' })
      .exactOptional(),
    modify: z
      .boolean()
      .meta({ description: 'Whether share allows visitors to rename or move contents.' })
      .exactOptional(),
    upload: z
      .boolean()
      .meta({ description: 'Whether share allows visitors to upload' })
      .exactOptional(),
  })
  .meta({
    description: 'An object defining what a not-logged-in visitor can do with the share contents',
  })

export type AccessMode = z.infer<typeof AccessModeSchema>

export const BrandingSettingsSchema = z.object({
  companyName: z
    .string()
    .meta({ examples: [null] })
    .exactOptional(),
  customEmail: z
    .email()
    .meta({ examples: ['custom@example.com'] })
    .exactOptional(),
  logo: z
    .string()
    .meta({ examples: ['examplelogo.png'] })
    .exactOptional(),
  logoExt: z
    .string()
    .meta({ examples: ['png'] })
    .exactOptional(),
  theme: z
    .string()
    .meta({ examples: ['default'] })
    .exactOptional(),
  verifiedDomain: z.string().exactOptional(),
  verifiedDomainId: z.string().exactOptional(),
  verifiedDomainValid: z.boolean().exactOptional(),
})

export type BrandingSettings = z.infer<typeof BrandingSettingsSchema>

export const PlanDetailsSchema = z.object({
  apiKeys: z.int().exactOptional(),
  apiTokens: z.int().exactOptional(),
  colorSchema: z.boolean().exactOptional(),
  customDomain: z.boolean().exactOptional(),
  customName: z.boolean().exactOptional(),
  directLinks: z.boolean().exactOptional(),
  ipWhitelist: z.boolean().exactOptional(),
  sharingOptions: z.array(z.string()).exactOptional(),
  sshKeys: z.int().exactOptional(),
  storageAddOn: z.int().exactOptional(),
  unlimitedUsers: z.boolean().exactOptional(),
  userExpiration: z.boolean().exactOptional(),
  userImport: z.boolean().exactOptional(),
  webhookOptions: z
    .object({
      amount: z.int().exactOptional(),
      includeTriggers: z.string().exactOptional(),
      restrictionTypes: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
})

export type PlanDetails = z.infer<typeof PlanDetailsSchema>

export const QuotaSchema = z.object({
  bandwidthLimit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of bytes that can be transferred per month.' })
    .exactOptional(),
  bandwidthUsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of bytes transferred this month.' })
    .exactOptional(),
  diskLimit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Amount of disk space that the account has available to it. This may be increased by upgrading to a larger plan.',
      examples: [375809638400],
    })
    .exactOptional(),
  diskUsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Amount of disk space currently in use.', examples: [1225352192] })
    .exactOptional(),
  noticeEnabled: z
    .boolean()
    .meta({
      description:
        'Should a quota warning be sent to the account owner when a threshold level of space utilization is reached?',
      examples: [true],
    })
    .exactOptional(),
  noticeThreshold: z
    .int32()
    .meta({
      description:
        'Treshold that triggers a quota notification. This represents the "percent full" your account must be before the quota notification is generated.',
      examples: [80],
    })
    .exactOptional(),
  transactionsLimit: z
    .int32()
    .meta({ description: 'Total number of transactions allowed in a 24-hour period.' })
    .exactOptional(),
  transactionsNoticeEnabled: z
    .boolean()
    .meta({
      description:
        'Whether an email should be sent to the account owner up to once per day if transaction usage exceeds `transactionsNoticeThreshold` value.',
    })
    .exactOptional(),
  transactionsNoticeThreshold: z
    .int32()
    .meta({
      description:
        'Percent of daily transactions limit that will trigger an email if activity exceeds it.',
    })
    .exactOptional(),
})

export type Quota = z.infer<typeof QuotaSchema>

export const AccountAttributesSchema = z
  .object({
    accountName: z.string().meta({ description: 'Name of the account' }).exactOptional(),
    accountOnboarding: z
      .boolean()
      .meta({
        description:
          'Whether the web application onboarding help is enabled for new users in the account.',
        examples: [false],
      })
      .exactOptional(),
    allowedIp: z
      .array(z.object({ ipEnd: z.string().exactOptional(), ipStart: z.string().exactOptional() }))
      .meta({
        description: 'Range of IP addresses allowed to access this account.',
        examples: [[{ ipEnd: '192.30.24.5', ipStart: '192.30.23.2' }]],
      })
      .exactOptional(),
    branding: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description:
          'Branding flag. Set to `true` if the account has branding functionality enabled.',
        examples: [true],
      })
      .exactOptional(),
    brandingSettings: BrandingSettingsSchema.exactOptional(),
    clientId: z
      .int32()
      .meta({
        description: '(ExaVault Use Only) Internal ID of the account in CMS.',
        examples: [1],
      })
      .exactOptional(),
    complexPasswords: z
      .boolean()
      .meta({
        description:
          'Flag to indicate whether the account requires complex passwords. Set to `true` to require complex passwords on all users and shares.',
        examples: [false],
      })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of account creation.', examples: ['2017-01-12T09:06:21Z'] })
      .exactOptional(),
    customDomain: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description:
          'Custom domain flag. Set to `true` if account type allows custom domain functionality.',
        examples: [true],
      })
      .exactOptional(),
    customSignature: z
      .string()
      .meta({
        description: 'Custom signature for all account emails users or recipients will receive.',
        examples: [null],
      })
      .exactOptional(),
    externalDomains: z
      .array(z.string())
      .meta({ description: 'Custom domain used to brand this account.', examples: [[]] })
      .exactOptional(),
    maxUsers: z
      .int32()
      .meta({
        description:
          'Maximum number of users the account can have. This can be increased by contacting ExaVault Support.',
        examples: [1000],
      })
      .exactOptional(),
    modified: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of account modification.',
        examples: ['2017-06-03T20:42:05Z'],
      })
      .exactOptional(),
    planDetails: PlanDetailsSchema.exactOptional(),
    quota: QuotaSchema.exactOptional(),
    secureOnly: z
      .boolean()
      .meta({
        description:
          'Flag to indicate whether the account disables connections via insecure protocols (e.g. FTP). Set to `true` to disable all traffic over port 21.',
        examples: [false],
      })
      .exactOptional(),
    showReferralLinks: z
      .boolean()
      .meta({
        description:
          'Flag to indicate showing of referrals links in the account. Set to `true` to include marketing messages in share invitations.',
        examples: [true],
      })
      .exactOptional(),
    status: z
      .union([z.literal(1), z.literal(0)])
      .meta({
        description:
          'Account status flag. A one (1) means the account is active; zero (0) means it is suspended.',
        examples: [1],
      })
      .exactOptional(),
    userCount: z
      .int32()
      .meta({ description: 'Current number of users on the account.', examples: [3] })
      .exactOptional(),
    welcomeEmailContent: z
      .string()
      .meta({
        description: 'Content of welcome email each new user will receive.',
        examples: ['Welcome to your new account!'],
      })
      .exactOptional(),
    welcomeEmailSubject: z
      .string()
      .meta({
        description: 'Subject of welcome email each new user will receive.',
        examples: ['ExaVault File Sharing Account'],
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type AccountAttributes = z.infer<typeof AccountAttributesSchema>

export const AccountSchema = z
  .object({
    attributes: AccountAttributesSchema.exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Account ID', examples: [13758] })
      .exactOptional(),
    relationships: z
      .object({
        masterUser: z
          .object({
            data: z
              .object({
                id: z.int().meta({ description: 'ID of master user for account' }).exactOptional(),
                type: z
                  .literal('user')
                  .meta({ examples: ['user'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('account').meta({ description: 'Type of item. "account"' }).exactOptional(),
  })
  .meta({ description: 'Object contains all account properties.' })

export type Account = z.infer<typeof AccountSchema>

export const UserPermissionsSchema = z.object({
  changePassword: z.boolean().meta({ description: 'Change (own) password permission flag' }),
  delete: z.boolean().meta({ description: 'Delete permission flag' }),
  deleteFormData: z
    .boolean()
    .meta({
      description:
        'Delete form data permission flag. If true, user can remove data that was submitted for a receive folder. This applies only to data submitted in the receive folder form, not the actual files uploaded.',
    }),
  download: z.boolean().meta({ description: 'Download permission flag' }),
  list: z.boolean().meta({ description: 'View folder contents permission flag' }),
  modify: z.boolean().meta({ description: 'Modify permission flag' }),
  notification: z.boolean().meta({ description: 'Notifications permission flag' }),
  share: z.boolean().meta({ description: 'Sharing permission flag' }),
  upload: z.boolean().meta({ description: 'Upload permission flag' }),
  viewFormData: z
    .boolean()
    .meta({
      description:
        'Access Form Data permission flag. If true, user can view submissions that have been stored for a receive folder. This includes any data submitted in the receive folder form.',
    }),
})

export type UserPermissions = z.infer<typeof UserPermissionsSchema>

export const UserAttributesSchema = z
  .looseObject({
    accessTimestamp: z
      .string()
      .meta({
        description: 'Timestamp of most recent successful user login.',
        examples: ['2011-03-21T00:18:56-07:00'],
      })
      .exactOptional(),
    accountName: z
      .string()
      .meta({
        description: 'Name of the account this user belongs to.',
        examples: ['exampleaccount'],
      }),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of user creation.',
        examples: ['2018-07-27T15:43:55-07:00'],
      }),
    email: z
      .string()
      .meta({ description: 'Email address of the user.', examples: ['example@exavault.mail'] })
      .exactOptional(),
    expiration: z
      .string()
      .meta({
        description: 'Timestamp of user expiration.',
        examples: ['2020-06-30T13:33:30-07:00'],
      })
      .exactOptional(),
    firstLogin: z
      .boolean()
      .meta({ description: '`true` if the user has logged into the system.', examples: [false] })
      .exactOptional(),
    homePath: z
      .string()
      .meta({ description: "Path to the user's home folder.", examples: ['/'] })
      .exactOptional(),
    locked: z
      .boolean()
      .meta({ description: '`true` if the user is locked and cannot log in.', examples: [false] })
      .exactOptional(),
    modified: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of user modification.',
        examples: ['2018-07-29T15:43:55-07:00'],
      }),
    nickname: z.string().meta({ description: 'Nickname of the user.', examples: ['exampleuser'] }),
    onboarding: z
      .boolean()
      .meta({
        description:
          'Whether the onboarding help system is enabled for this user. `true` means that additional help popups are displayed in the web application for this user.',
        examples: [false],
      }),
    permissions: UserPermissionsSchema,
    role: z
      .enum(['user', 'admin', 'master'])
      .meta({ description: "User's access level", examples: ['user'] }),
    status: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Indicates user activity status. `0` means the user is locked and cannot log in. `1` means the user is active and can log in.',
        examples: [1],
      }),
    timeZone: z
      .string()
      .meta({
        description:
          "User's timezone. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.",
        examples: ['America/Chicago'],
      }),
    username: z.string().meta({ description: 'Username of the user.', examples: ['exampleuser'] }),
  })
  .refine((val) => ['homeResource'].every((key) => key in val))
  .meta({
    description: 'Attributes of the user including expiration, home directory, and permissions. ',
  })

export type UserAttributes = z.infer<typeof UserAttributesSchema>

export const UserSchema = z
  .object({
    attributes: UserAttributesSchema.exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID of the user.', examples: [655621] })
      .exactOptional(),
    relationships: z
      .object({
        homeResource: z
          .object({
            data: z
              .object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of home directory resource.' })
                  .exactOptional(),
                type: z
                  .literal('resource')
                  .meta({ description: 'Type is resource.', examples: ['resource'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        ownerAccount: z.object({
          data: z
            .object({
              id: z.int32().meta({ description: 'ID of the account.' }).exactOptional(),
              type: z
                .literal('account')
                .meta({ description: 'Type is account.', examples: ['account'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'Home resource and owner account relationship data for the user. ' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type of object being returned. Always "user"', examples: ['user'] })
      .exactOptional(),
  })
  .meta({ description: 'Object contains user properties.' })

export type User = z.infer<typeof UserSchema>

export const AccountResponseSchema = z.object({
  data: AccountSchema.exactOptional(),
  included: z
    .array(UserSchema)
    .meta({
      description:
        'Array can contain objects specified in include param of the get call e.g User object',
    })
    .exactOptional(),
  responseStatus: z
    .int()
    .meta({ examples: [200] })
    .exactOptional(),
})

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const EmailListAttributesSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Created datetime' })
      .exactOptional(),
    emails: z
      .array(z.string())
      .meta({ description: 'Recipient emails in the email list' })
      .exactOptional(),
    modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modified datetime' })
      .exactOptional(),
    name: z.string().meta({ description: 'Short title for email list' }).exactOptional(),
  })
  .meta({
    description: 'Information for the email list, including its short title and recipient emails',
  })

export type EmailListAttributes = z.infer<typeof EmailListAttributesSchema>

export const RelationshipDataSchema = z
  .object({
    id: z.int().meta({ description: 'ID number of related record' }).exactOptional(),
    type: z.string().meta({ description: 'Kind of record' }).exactOptional(),
  })
  .meta({ description: 'Identifying info for related record' })

export type RelationshipData = z.infer<typeof RelationshipDataSchema>

export const EmailListOwnerUserSchema = z
  .object({ data: RelationshipDataSchema.exactOptional() })
  .meta({ description: 'Information for user who owns the email list' })

export type EmailListOwnerUser = z.infer<typeof EmailListOwnerUserSchema>

export const EmailListRelationshipsSchema = z
  .object({ ownerUser: EmailListOwnerUserSchema.exactOptional() })
  .meta({ description: 'Related record summary info' })

export type EmailListRelationships = z.infer<typeof EmailListRelationshipsSchema>

export const EmailListSchema = z
  .object({
    attributes: EmailListAttributesSchema.exactOptional(),
    id: z.int().meta({ description: 'ID of the email list' }).exactOptional(),
    relationships: EmailListRelationshipsSchema.exactOptional(),
    type: z.string().meta({ description: 'Type of record. "emailList"' }).exactOptional(),
  })
  .meta({ description: 'A single email group list' })

export type EmailList = z.infer<typeof EmailListSchema>

export const EmailListCollectionResponseSchema = z
  .object({
    data: z.array(EmailListSchema).exactOptional(),
    included: z.array(UserSchema).exactOptional(),
    responseStatus: z.int().meta({ description: 'Http status of response' }).exactOptional(),
    returnedResults: z.int().min(0).exactOptional(),
    totalResults: z.int().min(0).exactOptional(),
  })
  .meta({ description: 'Response object for list of email lists' })

export type EmailListCollectionResponse = z.infer<typeof EmailListCollectionResponseSchema>

export const EmailListResponseSchema = z
  .object({
    data: EmailListSchema.exactOptional(),
    included: z.array(UserSchema).exactOptional(),
    responseStatus: z
      .int32()
      .meta({ description: 'Http Status code', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for a single email list.' })

export type EmailListResponse = z.infer<typeof EmailListResponseSchema>

export const EmptyResponseSchema = z.object({
  data: z
    .array(z.string())
    .meta({ examples: [[]] })
    .exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response. ', examples: [200] })
    .exactOptional(),
})

export type EmptyResponse = z.infer<typeof EmptyResponseSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({ description: 'Specific internal error string.', examples: ['<_ERROR_CODE>'] })
    .exactOptional(),
  detail: z
    .string()
    .meta({
      description: 'human-readable explanation specific to this occurrence of the problem.',
      examples: ['<_DETAIL>'],
    })
    .exactOptional(),
  meta: z
    .object({})
    .meta({
      description: 'Meta object containing non-standard meta-information about the error.',
      examples: ['<_META_OBJECT>'],
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'Human readable summary of the problem.', examples: ['<_TITLE>'] })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const FormFieldSchema = z.object({
  id: z
    .int32()
    .meta({ description: 'ID of the form field. ', examples: [1185] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Label of the field.', examples: ['Your Name'] })
    .exactOptional(),
  order: z
    .int32()
    .meta({ description: 'Order that field appears on the form, starting from 0', examples: [0] })
    .exactOptional(),
  settings: z
    .object({
      description: z
        .string()
        .meta({ description: 'Secondary description of field.', examples: [null] })
        .exactOptional(),
      isRequired: z
        .boolean()
        .meta({
          description: 'Whether this field must be completed before form can be submitted',
          examples: [false],
        })
        .exactOptional(),
      senderEmail: z.boolean().exactOptional(),
      useAsFolderName: z
        .boolean()
        .meta({
          description:
            'Whether to place submitted files into a subfolder named the contents of this field. Only takes effect when the `fileDropCreateFolders` parameter on the receive folder is `true`. `isRequired` must be set to `true` if this setting is `true`.',
          examples: [false],
        })
        .exactOptional(),
      width: z
        .float32()
        .meta({
          description: 'How much of the available width the field should occupy',
          examples: [0.5],
        })
        .exactOptional(),
    })
    .meta({ description: 'Advanced field settings' })
    .exactOptional(),
  type: z
    .enum(['email', 'textarea', 'name', 'text'])
    .meta({ description: 'Field type' })
    .exactOptional(),
})

export type FormField = z.infer<typeof FormFieldSchema>

export const FormAttributesSchema = z
  .object({
    cssStyles: z
      .string()
      .meta({
        description: 'CSS Styles of the form.',
        examples: [
          '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}',
        ],
      })
      .exactOptional(),
    elements: z
      .array(FormFieldSchema)
      .meta({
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
      })
      .exactOptional(),
    formDescription: z
      .string()
      .meta({
        description: 'Text that appears at the top of a receive form',
        examples: ['Upload your photos to us'],
      })
      .exactOptional(),
    submitButtonText: z
      .string()
      .meta({
        description: 'Text that appears on the submit button for the form',
        examples: ['Send Files'],
      })
      .exactOptional(),
    successMessage: z
      .string()
      .meta({
        description: 'Message displayed to submitter after files are uploaded',
        examples: ['Your files were uploaded'],
      })
      .exactOptional(),
  })
  .meta({ description: "Attributes of the form including it's included fields and css styles" })

export type FormAttributes = z.infer<typeof FormAttributesSchema>

export const FormSchema = z
  .object({
    attributes: FormAttributesSchema.exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID of the form.', examples: [823752] })
      .exactOptional(),
    relationships: z
      .object({
        share: z
          .object({
            data: z
              .object({
                id: z
                  .int()
                  .meta({ description: 'ID of the share. ', examples: [22] })
                  .exactOptional(),
                type: z
                  .literal('share')
                  .meta({ description: 'Type is share. ', examples: ['share'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'Share relationship data of the form. ' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type is "form".', examples: ['form'] })
      .exactOptional(),
  })
  .meta({ description: 'Regular form object.' })

export type Form = z.infer<typeof FormSchema>

export const FormEntryFieldSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Field name', examples: ['Email Adress'] })
      .exactOptional(),
    order: z
      .int32()
      .meta({ description: 'Field order in the form', examples: [1] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'Field value', examples: ['example@example.com'] })
      .exactOptional(),
  })
  .meta({ description: 'Attributes of the form including its included fields and css styles' })

export type FormEntryField = z.infer<typeof FormEntryFieldSchema>

export const FormEntrySchema = z
  .object({
    attributes: z
      .object({
        created: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp of the submission', examples: ['2019-09-19T18:00:00Z'] })
          .exactOptional(),
        fields: z.array(FormEntryFieldSchema).exactOptional(),
        modified: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Timestamp of the field modified date',
            examples: ['2019-09-20T18:00:00Z'],
          })
          .exactOptional(),
        paths: z
          .array(z.string())
          .meta({
            description: 'Full paths to files associated with the form submission',
            examples: [['/image1.jpg', '/image2.jpg', '/image3.jpg']],
          })
          .exactOptional(),
        status: z
          .enum(['pending', 'completed'])
          .meta({ description: 'Form entry status', examples: ['completed'] })
          .exactOptional(),
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Form entry id', examples: [12345] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type of item. "formEntry"', examples: ['formEntry'] })
      .exactOptional(),
  })
  .meta({ description: 'Contains the data submitted for a form.' })

export type FormEntry = z.infer<typeof FormEntrySchema>

export const FormEntryResponseSchema = z
  .object({
    data: z
      .array(FormEntrySchema)
      .meta({ description: 'Object submissions data for form.' })
      .exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response. ', examples: [200] })
      .exactOptional(),
    returnedResults: z
      .int()
      .meta({ description: 'Number of returned results. ', examples: [2] })
      .exactOptional(),
    totalResults: z
      .int()
      .meta({ description: 'Total results found. ', examples: [2] })
      .exactOptional(),
  })
  .meta({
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
  })

export type FormEntryResponse = z.infer<typeof FormEntryResponseSchema>

export const FormFieldUploadAreaSchema = z.object({
  id: z
    .int32()
    .meta({ description: 'ID of the form field. ', examples: [1103] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Label of the field (not used).', examples: ['Upload Area'] })
    .exactOptional(),
  order: z
    .int32()
    .meta({ description: 'Order that field appears on the form, starting from 0', examples: [0] })
    .exactOptional(),
  settings: z
    .object({
      fileTypes: z
        .string()
        .meta({
          description:
            'File types that can be uploaded. Comma-delimited string of MIME file types.',
          examples: [null],
        })
        .exactOptional(),
    })
    .meta({ description: 'Advanced field settings' })
    .exactOptional(),
  type: z.literal('upload_area').meta({ description: 'Type is upload_area.' }).exactOptional(),
})

export type FormFieldUploadArea = z.infer<typeof FormFieldUploadAreaSchema>

export const ShareMessageSchema = z.object({
  body: z
    .string()
    .meta({
      description: 'Share invitation message text.',
      examples: ['You have files available for download.'],
    })
    .exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of message creation.', examples: ['2017-01-26T18:10:47Z'] })
    .exactOptional(),
  id: z
    .int32()
    .meta({ description: 'Message id.', examples: [397584] })
    .exactOptional(),
  modified: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp of message modification.', examples: ['2017-01-28T13:10:47Z'] })
    .exactOptional(),
  shareId: z
    .int32()
    .meta({ description: 'ID of associated share', examples: [3544253] })
    .exactOptional(),
  subject: z
    .string()
    .meta({
      description: 'Share invitation message subject.',
      examples: ['Files available for download'],
    })
    .exactOptional(),
  userId: z
    .int32()
    .meta({ description: 'User ID who generated share invite', examples: [119394] })
    .exactOptional(),
})

export type ShareMessage = z.infer<typeof ShareMessageSchema>

export const ShareRecipientSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp of adding recipient to the share.',
      examples: ['2017-01-26T18:10:47Z'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'Recipient email address.', examples: ['recipient@example.com'] })
    .exactOptional(),
  hash: z
    .string()
    .meta({ description: 'Share hash.', examples: ['fseowxan'] })
    .exactOptional(),
  id: z
    .int32()
    .meta({ description: 'ID of the recipient.', examples: [2] })
    .exactOptional(),
  received: z
    .union([z.literal(true), z.literal(false)])
    .meta({
      description:
        'Set to true if recipient has accessed the share. Note this is set to true when the recipient clicks the link to access the share; not when they download a file.',
      examples: [false],
    })
    .exactOptional(),
  sent: z
    .union([z.literal(true), z.literal(false)])
    .meta({
      description: 'Set to true if invite email was sent; false otherwise.',
      examples: [true],
    })
    .exactOptional(),
  shareId: z
    .string()
    .meta({ description: 'ID of the share that the recipoient belongs to.', examples: [23] })
    .exactOptional(),
  type: z
    .enum(['owner', 'direct'])
    .meta({ description: 'Type of the recipient.', examples: ['owner'] })
    .exactOptional(),
})

export type ShareRecipient = z.infer<typeof ShareRecipientSchema>

export const ShareAttributesSchema = z
  .object({
    accessDescription: z
      .string()
      .meta({ description: 'Description of the share access rights.', examples: ['Download only'] })
      .exactOptional(),
    accessMode: AccessModeSchema.exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of share creation.', examples: ['2017-01-28T13:10:47Z'] })
      .exactOptional(),
    embed: z
      .boolean()
      .meta({ description: 'True if share can be embedded.', examples: [false] })
      .exactOptional(),
    expiration: z
      .string()
      .meta({ description: 'Expiration date of the share.', examples: [null] })
      .exactOptional(),
    expired: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'True if the share has expired.', examples: [false] })
      .exactOptional(),
    fileDropCreateFolders: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description:
          'Flag to show if separate folders should be created for each file upload to receive folder.',
        examples: [false],
      })
      .exactOptional(),
    formId: z.int().meta({ description: 'ID of the form.' }).exactOptional(),
    hasNotification: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'True if share has notification.', examples: [false] })
      .exactOptional(),
    hasPassword: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'True if the share has password.', examples: [false] })
      .exactOptional(),
    hash: z
      .string()
      .meta({ description: 'Share hash.', examples: ['hd1e-3erufo72'] })
      .exactOptional(),
    inherited: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'True if share inherited from parent folder.', examples: [false] })
      .exactOptional(),
    messages: z
      .array(ShareMessageSchema)
      .meta({ description: 'Array of invitation messages.' })
      .exactOptional(),
    modified: z.iso
      .datetime({ offset: true })
      .meta({
        description: "Timestamp of share modification. Can be `null` if it wasn't modified.",
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Share name.', examples: ['Example Folder'] })
      .exactOptional(),
    ownerHash: z
      .string()
      .meta({ description: "Share owner's hash.", examples: ['hd1e-3erufo72-fsxak999'] })
      .exactOptional(),
    paths: z
      .array(z.string())
      .meta({
        description: 'Path to the shared resource in your account.',
        examples: [['/Example Folder']],
      })
      .exactOptional(),
    public: z
      .union([z.literal(true), z.literal(false)])
      .meta({ description: 'True if the share has a public url.', examples: [true] })
      .exactOptional(),
    recipients: z
      .array(ShareRecipientSchema)
      .meta({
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
      })
      .exactOptional(),
    requireEmail: z
      .boolean()
      .meta({ description: 'True if share requires email to access.', examples: [true] })
      .exactOptional(),
    resent: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Invitations resent date. Can be `null` if resent never happened.',
        examples: [null],
      })
      .exactOptional(),
    status: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description: 'Share activity status. Can be active (1) or deactivated (0).',
        examples: [1],
      })
      .exactOptional(),
    trackingStatus: z
      .enum(['complete', 'incomplete', 'pending'])
      .meta({
        description:
          "Checks recipient received status and returns whether it's been received (`complete`,) partial received (`incomplete`,) or not received yet (`pending`.)",
      })
      .exactOptional(),
    type: z
      .enum(['shared_folder', 'send', 'receive'])
      .meta({ description: 'Type of share.', examples: ['shared_folder'] })
      .exactOptional(),
  })
  .meta({ description: 'Attributes of the share including the name, path and share recipients. ' })

export type ShareAttributes = z.infer<typeof ShareAttributesSchema>

export const ShareSchema = z
  .object({
    attributes: ShareAttributesSchema.exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID of the share.', examples: [655621] })
      .exactOptional(),
    relationships: z
      .object({
        messages: z
          .array(
            z.object({
              data: z
                .object({
                  id: z
                    .int()
                    .meta({ description: 'ID of the message.', examples: [21] })
                    .exactOptional(),
                  type: z
                    .literal('message')
                    .meta({ description: 'Type is message. ', examples: ['message'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        notifications: z
          .array(
            z.object({
              data: z
                .object({
                  id: z
                    .int()
                    .meta({ description: 'ID of the notification. ', examples: [9] })
                    .exactOptional(),
                  type: z
                    .literal('notification')
                    .meta({ description: 'Type is notification. ', examples: ['notification'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        owner: z
          .object({
            data: z
              .object({
                id: z
                  .int()
                  .meta({ description: 'ID of the owner.', examples: [12345] })
                  .exactOptional(),
                type: z.string().meta({ description: 'Type is user.' }).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        resources: z
          .array(
            z.object({
              data: z
                .object({
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'ID of the shared resource.', examples: [12345] })
                    .exactOptional(),
                  type: z
                    .literal('resource')
                    .meta({ description: 'Type is resource. ', examples: ['resource'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Message, owner, resource, and notification relationships of the share. ',
      })
      .exactOptional(),
    type: z
      .literal('share')
      .meta({ description: 'Type of the share. ', examples: ['share'] })
      .exactOptional(),
  })
  .meta({ description: 'Object contains share properties.' })

export type Share = z.infer<typeof ShareSchema>

export const FormResponseSchema = z
  .object({
    data: FormSchema.exactOptional(),
    included: z.array(ShareSchema).exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response. ', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for forms.' })

export type FormResponse = z.infer<typeof FormResponseSchema>

export const NotificationRecipientSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp of adding notification recipient.',
      examples: ['2011-03-21T00:18:56Z'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'Recipient email.', examples: ['exampleuser@example.com'] })
    .exactOptional(),
  id: z
    .int32()
    .meta({ description: 'ID of the recipient.', examples: [2] })
    .exactOptional(),
  modified: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp of notification recipient modification.',
      examples: ['2011-03-21T00:18:56Z'],
    })
    .exactOptional(),
  notificationId: z
    .int()
    .meta({ description: 'ID of the notification that the recipient belongs to.', examples: [23] })
    .exactOptional(),
})

export type NotificationRecipient = z.infer<typeof NotificationRecipientSchema>

export const NotificationAttributesSchema = z
  .object({
    action: z
      .enum(['upload', 'download', 'delete', 'all'])
      .meta({ description: 'Action that triggers notification.', examples: ['all'] })
      .exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of notifiction creation.',
        examples: ['2011-03-21T00:18:56Z'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Custom message that will be sent to the notification recipients.',
        examples: [null],
      })
      .exactOptional(),
    modified: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of notification modification.',
        examples: ['2011-03-21T00:18:56Z'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the item that the notification is set on.',
        examples: ['examplefolder'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'Path to the item that the notification is set on.',
        examples: ['/examplefolder'],
      })
      .exactOptional(),
    readableDescription: z
      .string()
      .meta({
        description: 'Human readable description of the notification.',
        examples: ["anybody changes, downloads or deletes '/examplefile.jpg'"],
      })
      .exactOptional(),
    readableDescriptionWithoutPath: z
      .string()
      .meta({
        description: 'Human readable description of the notification without item path.',
        examples: ['anybody changes or downloads this file'],
      })
      .exactOptional(),
    recipients: z
      .array(NotificationRecipientSchema)
      .meta({ description: 'Notification recipients.' })
      .exactOptional(),
    sendEmail: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description: 'Whether or not an email will send when the notification is triggered.',
        examples: [true],
      })
      .exactOptional(),
    shareId: z
      .string()
      .meta({ description: 'ID of the share that the notification belogns to.', examples: [null] })
      .exactOptional(),
    type: z
      .enum(['file', 'folder', 'shared_folder', 'send_receipt', 'share_receipt', 'file_drop'])
      .meta({
        description: 'Type of the resource the notification is attached to. ',
        examples: ['folder'],
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({ description: 'ID of the user that the notification belongs to.', examples: [2] })
      .exactOptional(),
    usernames: z
      .array(z.string())
      .meta({
        description: 'Detail on which users can trigger the notification.',
        examples: [['notice_user_all']],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Attributes for the notification including the path, recipients, and share data. ',
  })

export type NotificationAttributes = z.infer<typeof NotificationAttributesSchema>

export const NotificationSchema = z
  .object({
    attributes: NotificationAttributesSchema.exactOptional(),
    id: z
      .int32()
      .meta({ examples: [1] })
      .exactOptional(),
    relationships: z
      .object({
        ownerUser: z
          .object({
            data: z
              .object({
                id: z
                  .int()
                  .meta({ examples: [12345] })
                  .exactOptional(),
                type: z
                  .literal('user')
                  .meta({ examples: ['user'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        resource: z
          .object({
            data: z
              .object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [2345] })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ examples: ['resource'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        share: z
          .object({
            data: z
              .object({
                id: z
                  .int32()
                  .meta({ examples: [2] })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ examples: ['share'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['notification'] })
      .exactOptional(),
  })
  .meta({ description: 'Object containing notification properties.' })

export type Notification = z.infer<typeof NotificationSchema>

export const ResourceAttributesSchema = z
  .object({
    accessedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date-time of the time when resource was accessed.',
        examples: ['2011-03-21T00:18:56-07:00'],
      })
      .exactOptional(),
    accessedTime: z.int32().meta({ description: 'UNIX timestamp of last access' }).exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date-time of resource creation.',
        examples: ['2011-03-21T00:18:56-07:00'],
      })
      .exactOptional(),
    createdBy: z
      .string()
      .meta({ description: 'Username of the creator.', examples: ['exampleuser'] })
      .exactOptional(),
    createdTime: z
      .int32()
      .meta({ description: 'UNIX timestamp of resource creation' })
      .exactOptional(),
    extension: z
      .string()
      .meta({ description: 'Resource extension. Property exists only if resource `type` is file.' })
      .exactOptional(),
    fileCount: z
      .int()
      .meta({ description: 'Number of files within folder. null if resource type is a file.' })
      .exactOptional(),
    hash: z
      .string()
      .meta({
        description: 'Unique hash of the resource.',
        examples: ['ec4aa9a91be282666a165899a14f29b1'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Resource name, e.g. the name of the file or folder.',
        examples: ['examplefolder'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Full path to the resource.', examples: ['/examplefolder'] })
      .exactOptional(),
    previewable: z
      .union([z.literal(true), z.literal(false)])
      .meta({
        description: 'Can resource be previewed. Property equals `null` if resource `type` is dir.',
        examples: [true],
      })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Resource size in bytes', examples: [0] })
      .exactOptional(),
    type: z.enum(['file', 'dir']).meta({ description: 'Type of the resource.' }).exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date-time of resource modification.',
        examples: ['2011-03-21T00:18:56-07:00'],
      })
      .exactOptional(),
    updatedTime: z
      .int32()
      .meta({ description: 'UNIX timestamp of resource modification' })
      .exactOptional(),
    uploadDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp of resource upload.',
        examples: ['2011-03-21T00:18:56-07:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Attributes of resource' })

export type ResourceAttributes = z.infer<typeof ResourceAttributesSchema>

export const ResourceSchema = z
  .object({
    attributes: ResourceAttributesSchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    relationships: z
      .object({
        directFile: z
          .object({
            data: z
              .object({
                id: z
                  .int32()
                  .meta({ examples: [2] })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ examples: ['directFile'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        notifications: z
          .array(
            z.object({
              data: z
                .object({
                  id: z
                    .int32()
                    .meta({ examples: [2] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['notification'] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        parentResource: z
          .object({
            data: z
              .object({
                id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [2] })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ examples: ['resource'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        share: z
          .object({
            data: z
              .object({
                id: z
                  .int32()
                  .meta({ examples: [2345] })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ examples: ['share'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .literal('resource')
      .meta({ description: 'Type of item. "resource"', examples: ['resource'] })
      .exactOptional(),
  })
  .meta({ description: 'All properties of the resource.' })

export type Resource = z.infer<typeof ResourceSchema>

export const NotificationCollectionResponseSchema = z
  .object({
    data: z.array(NotificationSchema).exactOptional(),
    included: z.array(z.union([ShareSchema, UserSchema, ResourceSchema])).exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response.', examples: [200] })
      .exactOptional(),
    returnedResults: z
      .int()
      .meta({ description: 'Number of returned results.', examples: [2] })
      .exactOptional(),
    totalResults: z
      .int()
      .meta({ description: 'Total results found. ', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for notifications collection.' })

export type NotificationCollectionResponse = z.infer<typeof NotificationCollectionResponseSchema>

export const NotificationResponseSchema = z
  .object({
    data: NotificationSchema.exactOptional(),
    included: z.array(z.union([ShareSchema, UserSchema, ResourceSchema])).exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response.', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for notifications.' })

export type NotificationResponse = z.infer<typeof NotificationResponseSchema>

export const PreviewFileSchema = z
  .object({
    attributes: z
      .object({
        image: z
          .string()
          .meta({
            description: 'Binary image content, base64 encoded.',
            examples: ['iVBORw0KGgoAAAANSUhEUgAAACIAAAAoCAYAAACb3CikAAAABGdBTUEAALGPC'],
          })
          .exactOptional(),
        imageHash: z
          .string()
          .meta({
            description: 'hash of the image.',
            examples: ['6afaa3ef4056dc602ccfc69ab52d6f40'],
          })
          .exactOptional(),
        pageCount: z
          .int32()
          .meta({
            description:
              'Amount of pages available in the file. Used only for multipage documents.',
            examples: [10],
          })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Size of the image in bytes.', examples: [2186] })
          .exactOptional(),
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['preview'] })
      .exactOptional(),
  })
  .meta({ description: 'Object with preview image properties.' })

export type PreviewFile = z.infer<typeof PreviewFileSchema>

export const PreviewFileResponseSchema = z
  .object({
    data: PreviewFileSchema.exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'HTTP Status Code', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for preview file' })

export type PreviewFileResponse = z.infer<typeof PreviewFileResponseSchema>

export const ResourceCollectionResponseSchema = z
  .object({
    data: z.array(ResourceSchema).exactOptional(),
    included: z
      .array(z.union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]))
      .exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response.', examples: [200] })
      .exactOptional(),
    returnedResults: z
      .int()
      .meta({ description: 'Count of returned results.', examples: [2] })
      .exactOptional(),
    totalResults: z
      .int()
      .meta({ description: 'Total count of results found.', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for collection of resources.' })

export type ResourceCollectionResponse = z.infer<typeof ResourceCollectionResponseSchema>

export const ResourceCopyMoveSchema = z
  .object({
    data: ResourceSchema.exactOptional(),
    meta: z
      .object({})
      .meta({
        description: 'Meta object containing non-standard meta-information about the operation.',
        examples: [{ id: 2321 }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource which was successfully copied or moved.' })

export type ResourceCopyMove = z.infer<typeof ResourceCopyMoveSchema>

export const ResourceDeleteSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    meta: z
      .object({})
      .meta({
        description:
          'Meta object containing non-standard meta-information about the delete operation.',
        examples: [{ id: 2321 }],
      })
      .exactOptional(),
    type: z
      .literal('resource')
      .meta({ description: 'Type of item. "resource"', examples: ['resource'] })
      .exactOptional(),
  })
  .meta({ description: 'All properties of the resource delete object' })

export type ResourceDelete = z.infer<typeof ResourceDeleteSchema>

export const ResourceMultiResponseSchema = z.object({
  responses: z.array(z.union([ResourceDeleteSchema, ErrorSchema])).exactOptional(),
})

export type ResourceMultiResponse = z.infer<typeof ResourceMultiResponseSchema>

export const ResourceResponseSchema = z
  .object({
    data: ResourceSchema.exactOptional(),
    included: z
      .array(z.union([UserSchema, AccountSchema, ResourceSchema, NotificationSchema, ShareSchema]))
      .exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response. ', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for resources.' })

export type ResourceResponse = z.infer<typeof ResourceResponseSchema>

export const SSHKeyAttributesSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date-time the SSH Key was created.' })
    .exactOptional(),
  fingerprint: z
    .string()
    .meta({
      description:
        'The Key Fingerprint. The fingerprint can be used to identify and keep track of the key without exposing the actual credential. ',
    })
    .exactOptional(),
  lastLogin: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date-time the SSH Key was last used to access ExaVault. ' })
    .exactOptional(),
})

export type SSHKeyAttributes = z.infer<typeof SSHKeyAttributesSchema>

export const SSHKeySchema = z
  .object({
    attributes: SSHKeyAttributesSchema.exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID of the key.', examples: [655621] })
      .exactOptional(),
    relationships: z
      .object({
        ownerUser: z
          .object({
            data: z
              .object({ id: z.int().exactOptional(), type: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .literal('sshKey')
      .meta({ description: 'Type of the object. ', examples: ['sshKey'] })
      .exactOptional(),
  })
  .meta({ description: 'Object representing an SSH Key associated with a user.' })

export type SSHKey = z.infer<typeof SSHKeySchema>

export const SSHKeyCollectionResponseSchema = z.object({
  data: z.array(SSHKeySchema).exactOptional(),
  included: z.array(UserSchema).exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response.', examples: [200] })
    .exactOptional(),
  returnedResults: z
    .int()
    .meta({ description: 'Number of returned results.', examples: [2] })
    .exactOptional(),
  totalResults: z
    .int()
    .meta({ description: 'Total results found. ', examples: [2] })
    .exactOptional(),
})

export type SSHKeyCollectionResponse = z.infer<typeof SSHKeyCollectionResponseSchema>

export const SSHKeyResponseSchema = z.object({
  data: SSHKeySchema.exactOptional(),
  included: z.array(UserSchema).exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response.' })
    .exactOptional(),
})

export type SSHKeyResponse = z.infer<typeof SSHKeyResponseSchema>

export const SessionActivityEntrySchema = z
  .object({
    attributes: z
      .object({
        bytesTransferred: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [10815676] })
          .exactOptional(),
        created: z
          .string()
          .meta({ examples: ['2019-10-18T06:48:40Z'] })
          .exactOptional(),
        duration: z
          .int()
          .meta({ examples: [5] })
          .exactOptional(),
        fileName: z
          .string()
          .meta({ examples: ['/test2/Cassandra2020The20Definitive20Guide.2030947496.pdf'] })
          .exactOptional(),
        fileSource: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        ipAddress: z
          .string()
          .meta({ examples: ['185.223.113.224'] })
          .exactOptional(),
        operation: z
          .string()
          .meta({ examples: ['PASS'] })
          .exactOptional(),
        protocol: z
          .string()
          .meta({ examples: ['web'] })
          .exactOptional(),
        sessionId: z
          .string()
          .meta({ examples: ['5da9b4a8bd961dfa0a56fa0dc15aaffe57069271b389e'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['-'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['ykravchuk'] })
          .exactOptional(),
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [12345] })
      .exactOptional(),
    type: z
      .literal('sessionActivity')
      .meta({ examples: ['sessionActivity'] })
      .exactOptional(),
  })
  .meta({ description: 'Single entry of session activity' })

export type SessionActivityEntry = z.infer<typeof SessionActivityEntrySchema>

export const SessionActivityResponseSchema = z
  .object({
    data: z.array(SessionActivityEntrySchema).exactOptional(),
    responseStatus: z
      .int()
      .meta({ examples: [200] })
      .exactOptional(),
    returnedResults: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    totalResults: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'Session activity list response' })

export type SessionActivityResponse = z.infer<typeof SessionActivityResponseSchema>

export const ShareCollectionResponseSchema = z.object({
  data: z.array(ShareSchema).exactOptional(),
  included: z.array(z.union([UserSchema, NotificationSchema, ResourceSchema])).exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response.', examples: [200] })
    .exactOptional(),
  returnedResults: z
    .int()
    .meta({ description: 'Number of returned results.', examples: [2] })
    .exactOptional(),
  totalResults: z
    .int()
    .meta({ description: 'Total results found. ', examples: [2] })
    .exactOptional(),
})

export type ShareCollectionResponse = z.infer<typeof ShareCollectionResponseSchema>

export const ShareRecipientsResponseSchema = z.object({
  data: z
    .array(z.email())
    .meta({ examples: [['test+3@example.com', 'test+4@example.com']] })
    .exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response.', examples: [200] })
    .exactOptional(),
})

export type ShareRecipientsResponse = z.infer<typeof ShareRecipientsResponseSchema>

export const ShareResponseSchema = z
  .object({
    data: ShareSchema.exactOptional(),
    included: z.array(z.union([UserSchema, NotificationSchema, ResourceSchema])).exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response.', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for shares.' })

export type ShareResponse = z.infer<typeof ShareResponseSchema>

export const UserCollectionResponseSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  included: z.array(z.union([AccountSchema, ResourceSchema])).exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response. ', examples: [200] })
    .exactOptional(),
  returnedResults: z
    .int()
    .meta({ description: 'Number of results returned.', examples: [2] })
    .exactOptional(),
  totalResults: z
    .int()
    .meta({ description: 'Total results found.', examples: [2] })
    .exactOptional(),
})

export type UserCollectionResponse = z.infer<typeof UserCollectionResponseSchema>

export const UserResponseSchema = z
  .object({
    data: UserSchema.exactOptional(),
    included: z.array(z.union([AccountSchema, ResourceSchema])).exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http code for the response.', examples: [200] })
      .exactOptional(),
  })
  .meta({ description: 'Response object for users.' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const WebhookTriggersSchema = z.object({
  resources: z
    .object({
      compress: z
        .boolean()
        .meta({
          description: 'Send webhook messages when resources are compressed into an archive.',
        })
        .exactOptional(),
      copy: z
        .boolean()
        .meta({ description: 'Send webhook messages when resources are copied.' })
        .exactOptional(),
      createFolder: z
        .boolean()
        .meta({ description: 'Send webhook messages when a new folder is created.' })
        .exactOptional(),
      delete: z
        .boolean()
        .meta({ description: 'Send webhook messages when resources are deleted' })
        .exactOptional(),
      download: z
        .boolean()
        .meta({ description: 'Send webhook messages when resources are downloaded.' })
        .exactOptional(),
      extract: z
        .boolean()
        .meta({
          description: 'Send webhook messages when resources are extracted from an archive.',
        })
        .exactOptional(),
      move: z
        .boolean()
        .meta({ description: 'Send webhook messages when resources are moved.' })
        .exactOptional(),
      rename: z
        .boolean()
        .meta({ description: 'Send webhook messages when resources are renamed.' })
        .exactOptional(),
      upload: z
        .boolean()
        .meta({ description: 'Send webhook messages when resources are uploaded.' })
        .exactOptional(),
    })
    .exactOptional(),
  shares: z
    .object({
      formSubmit: z
        .boolean()
        .meta({ description: 'Send webhook messages when a receive folder form is submitted.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type WebhookTriggers = z.infer<typeof WebhookTriggersSchema>

export const WebhookAttributesSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when webhook configuration was added to system.',
      examples: ['2021-03-04T22:22:00-08:00'],
    })
    .exactOptional(),
  endpointUrl: z
    .url()
    .meta({
      description: 'The endpoint is where the webhook request will be sent.',
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  failed: z
    .boolean()
    .meta({ description: 'Whether webhook has been disabled for too many consecutive failures' })
    .exactOptional(),
  modified: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when webhook configuration was last modified',
      examples: ['2021-03-04T22:23:03-08:00'],
    })
    .exactOptional(),
  responseVersion: z
    .enum(['v1', 'v2'])
    .meta({
      description: 'The version of webhook request to send to the endpoint URL',
      examples: ['v2'],
    })
    .exactOptional(),
  triggers: WebhookTriggersSchema.exactOptional(),
  verificationToken: z
    .string()
    .meta({
      description: 'Token for verifying sender is ExaVault',
      examples: ['8df8200f7dee90ba4a41abe39c858c6c'],
    })
    .exactOptional(),
})

export type WebhookAttributes = z.infer<typeof WebhookAttributesSchema>

export const WebhookSchema = z.object({
  attributes: WebhookAttributesSchema.exactOptional(),
  id: z.int().exactOptional(),
  relationships: z
    .object({
      ownerAccount: z
        .object({
          data: z
            .object({
              id: z
                .int()
                .meta({ description: 'Account ID', examples: [23422] })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'Type of thing it is "account"', examples: ['account'] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      resource: z
        .object({
          data: z
            .object({
              id: z
                .int()
                .meta({
                  description: 'ID of the resource associated with the webhook',
                  examples: [134122],
                })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'Type of thing it is. "resource"', examples: ['resource'] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of thing it is. "webhook"', examples: ['webhook'] })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookActivityAttributesV1Schema = z.object({
  accountId: z.string().meta({ description: 'Unique ID of account' }).exactOptional(),
  attemptId: z.string().meta({ description: 'Event - retry identifier' }).exactOptional(),
  created: z
    .string()
    .meta({ description: 'Date and time of webhook message being generated by system' })
    .exactOptional(),
  details: z
    .object({
      accountName: z.string().meta({ description: 'Account master username' }).exactOptional(),
      attempt: z
        .int()
        .meta({ description: 'Number of times the system has attempted to send' })
        .exactOptional(),
      attemptId: z.string().meta({ description: 'Entry - retry identifier' }).exactOptional(),
      event: z.string().meta({ description: 'Type of related activity' }).exactOptional(),
      protocol: z
        .string()
        .meta({ description: 'Type of connection used for related activity' })
        .exactOptional(),
      username: z
        .string()
        .meta({
          description:
            'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
        })
        .exactOptional(),
    })
    .exactOptional(),
  endpointUrl: z.url().meta({ description: 'The URL the message was sent to' }).exactOptional(),
  event: z
    .enum([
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
    ])
    .meta({ description: 'Event type' })
    .exactOptional(),
  ipAddress: z.string().meta({ description: 'IP Address of related activity' }).exactOptional(),
  resend: z
    .boolean()
    .meta({ description: 'Whether this attempt was a re-send of a previous attempt' })
    .exactOptional(),
  resourcePath: z
    .string()
    .meta({ description: 'Path of resource that matched webhook' })
    .exactOptional(),
  response: z
    .string()
    .meta({ description: 'Body of web response returned by webhook listener' })
    .exactOptional(),
  status: z
    .int()
    .meta({ description: 'HTTP Status Code returned by webhook listener' })
    .exactOptional(),
  username: z.string().meta({ description: 'Username of related activity' }).exactOptional(),
  webhookFormat: z
    .string()
    .meta({ description: 'What version of webhook message is being sent `v1`' })
    .exactOptional(),
  webhookId: z.int().meta({ description: 'Unique ID of webhook configuration' }).exactOptional(),
  webhookPath: z.string().meta({ description: 'Path that webhook is watching' }).exactOptional(),
})

export type WebhookActivityAttributesV1 = z.infer<typeof WebhookActivityAttributesV1Schema>

export const WebhookActivityAttributesV2Schema = z.object({
  accountId: z.string().meta({ description: 'Unique ID of account' }).exactOptional(),
  attemptId: z.string().meta({ description: 'Event - retry identifier' }).exactOptional(),
  created: z
    .string()
    .meta({ description: 'Date and time of webhook message being generated by system' })
    .exactOptional(),
  details: z
    .object({
      accountName: z.string().meta({ description: 'Account master username' }).exactOptional(),
      attemptId: z.string().meta({ description: 'Entry - retry identifier' }).exactOptional(),
      event: z.string().meta({ description: 'Type of related activity' }).exactOptional(),
      eventData: z
        .object({
          formDetails: z.array(z.object({})).exactOptional(),
          resources: z
            .array(
              z.object({
                accessedAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time resource was most recently downloaded' })
                  .exactOptional(),
                createdAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time of resource creation' })
                  .exactOptional(),
                createdBy: z
                  .string()
                  .meta({ description: 'Username who originally created resource' })
                  .exactOptional(),
                fileCount: z
                  .int()
                  .meta({
                    description:
                      'Number of resources contained in this folder. If this is a file, fileCount is null',
                  })
                  .exactOptional(),
                hash: z.string().meta({ description: 'Resource hash value' }).exactOptional(),
                id: z.int().meta({ description: 'Resource ID' }).exactOptional(),
                name: z.string().meta({ description: 'Resource name' }).exactOptional(),
                path: z.string().meta({ description: 'Full path to resource' }).exactOptional(),
                previewable: z
                  .boolean()
                  .meta({ description: 'Whether the resource can be previewed' })
                  .exactOptional(),
                size: z.int32().meta({ description: 'Size of resource in bytes' }).exactOptional(),
                type: z
                  .string()
                  .meta({ description: 'Type of resource `file` or `dir`' })
                  .exactOptional(),
                updatedAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time resource was most recently changed' })
                  .exactOptional(),
                uploadDate: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date resource was first uploaded' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          share: z
            .array(
              z.object({
                accessDescription: z
                  .string()
                  .meta({
                    description:
                      'Human readable description of what visitors are allowed to do with the receive folder',
                  })
                  .exactOptional(),
                accessMode: AccessModeSchema.exactOptional(),
                assets: z
                  .array(z.string())
                  .meta({ description: 'List of items included in the share' })
                  .exactOptional(),
                created: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and ti' })
                  .exactOptional(),
                embed: z
                  .boolean()
                  .meta({
                    description: 'Whether the receive folder can be embedded within a web page',
                  })
                  .exactOptional(),
                expiration: z
                  .string()
                  .meta({ description: 'Date and time when the receive folder will no longer be ' })
                  .exactOptional(),
                expired: z
                  .boolean()
                  .meta({ description: 'Whether access to the receive folder has expired' })
                  .exactOptional(),
                fileDropCreateFolders: z
                  .boolean()
                  .meta({
                    description:
                      'Whether files should be automatically placed in subfolders of the receive folder',
                  })
                  .exactOptional(),
                formId: z.int().meta({ description: 'ID of the associated form' }).exactOptional(),
                hasNotification: z
                  .boolean()
                  .meta({ description: 'Whether delivery receipts are enabled for this share' })
                  .exactOptional(),
                hasPassword: z
                  .boolean()
                  .meta({
                    description: 'Whether the receive folder requires visitors to enter a password',
                  })
                  .exactOptional(),
                hash: z.string().meta({ description: 'Hash value of the receive' }).exactOptional(),
                id: z
                  .int()
                  .meta({ description: 'Unique ID of associated receive folder' })
                  .exactOptional(),
                inherited: z
                  .boolean()
                  .meta({ description: 'Whether this share is inherited from a parent fol' })
                  .exactOptional(),
                isPublic: z
                  .boolean()
                  .meta({
                    description:
                      'Whether visitors can acccess the receive folder without an invitation link',
                  })
                  .exactOptional(),
                messages: z
                  .array(ShareMessageSchema)
                  .meta({ description: 'Invitation messages sent for receive folder' })
                  .exactOptional(),
                modified: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Date and time when the share was last changed' })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of receiv' }).exactOptional(),
                ownerHash: z
                  .string()
                  .meta({ description: 'Hash value of the user who "owns" the receive fo' })
                  .exactOptional(),
                paths: z.array(z.string()).meta({ description: 'List' }).exactOptional(),
                recipients: z
                  .array(ShareRecipientSchema)
                  .meta({ description: 'List of recipients invited  to the receive folder' })
                  .exactOptional(),
                requireEmail: z
                  .boolean()
                  .meta({
                    description:
                      'Whether visitors must enter their email addresses to access the receive folder',
                  })
                  .exactOptional(),
                resent: z
                  .boolean()
                  .meta({
                    description:
                      'Whether invitations to the receive folder have been re-sent to recipients',
                  })
                  .exactOptional(),
                status: z
                  .int()
                  .meta({ description: '1 if share is active. 0 if not.' })
                  .exactOptional(),
                trackingStatus: z
                  .string()
                  .meta({ description: 'Status of invitations sent for this receive folder' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ description: 'Type of share **"receive"**' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          transferStatus: z
            .string()
            .meta({
              description:
                'For uploads, and downloads, whether the file transferred OK. `success` means the transfer did not have errors',
            })
            .exactOptional(),
        })
        .exactOptional(),
      eventTimestamp: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date and time event originally took place' })
        .exactOptional(),
      ipAddress: z.string().meta({ description: 'IP address of related activity' }).exactOptional(),
      protocol: z
        .string()
        .meta({ description: 'Type of connection used for related activity' })
        .exactOptional(),
      username: z
        .string()
        .meta({
          description:
            'Username logged for related activity. May refer to someone who is not a user of the account, such as a share recipient or "publ',
        })
        .exactOptional(),
    })
    .exactOptional(),
  endpointUrl: z.url().meta({ description: 'The URL the message was sent to' }).exactOptional(),
  event: z
    .enum([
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
    ])
    .meta({ description: 'Event type' })
    .exactOptional(),
  ipAddress: z.string().meta({ description: 'IP Address of related activity' }).exactOptional(),
  resend: z
    .boolean()
    .meta({ description: 'Whether this attempt was a re-send of a previous attempt' })
    .exactOptional(),
  resourcePath: z
    .string()
    .meta({ description: 'Path of resource that matched webhook' })
    .exactOptional(),
  response: z
    .string()
    .meta({ description: 'Body of web response returned by webhook listener' })
    .exactOptional(),
  status: z
    .int()
    .meta({ description: 'HTTP Status Code returned by webhook listener' })
    .exactOptional(),
  username: z.string().meta({ description: 'Username of related activity' }).exactOptional(),
  webhookFormat: z
    .string()
    .meta({ description: 'What version of webhook message is being sent `v2`' })
    .exactOptional(),
  webhookId: z.int().meta({ description: 'Unique ID of webhook configuration' }).exactOptional(),
  webhookPath: z.string().meta({ description: 'Path that webhook is watching' }).exactOptional(),
})

export type WebhookActivityAttributesV2 = z.infer<typeof WebhookActivityAttributesV2Schema>

export const WebhookActivityEntrySchema = z.object({
  attributes: z
    .xor([
      z.intersection(
        WebhookActivityAttributesV2Schema,
        z.object({ webhookFormat: z.literal('WebhookActivityAttributesV2') }),
      ),
      z.intersection(
        WebhookActivityAttributesV1Schema,
        z.object({ webhookFormat: z.literal('WebhookActivityAttributesV1') }),
      ),
    ])
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [12345] })
    .exactOptional(),
  type: z
    .literal('webhookActivity')
    .meta({ examples: ['webhookActivity'] })
    .exactOptional(),
})

export type WebhookActivityEntry = z.infer<typeof WebhookActivityEntrySchema>

export const WebhookActivityResponseSchema = z
  .object({
    data: z.array(WebhookActivityEntrySchema).exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'Http status code of the response.', examples: [200] })
      .exactOptional(),
    returnedResults: z
      .int()
      .meta({ description: 'Number of results returned. ', examples: [2] })
      .exactOptional(),
    totalResults: z
      .int()
      .meta({ description: 'Total results found.', examples: [2] })
      .exactOptional(),
  })
  .meta({ description: 'Session activity list response' })

export type WebhookActivityResponse = z.infer<typeof WebhookActivityResponseSchema>

export const WebhookCollectionResponseSchema = z.object({
  data: z.array(WebhookSchema).exactOptional(),
  included: z.array(z.union([AccountSchema, ResourceSchema])).exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response. ', examples: [200] })
    .exactOptional(),
  returnedResults: z
    .int()
    .meta({ description: 'Number of results returned.', examples: [2] })
    .exactOptional(),
  totalResults: z
    .int()
    .meta({ description: 'Total results found.', examples: [2] })
    .exactOptional(),
})

export type WebhookCollectionResponse = z.infer<typeof WebhookCollectionResponseSchema>

export const WebhookResponseSchema = z.object({
  data: z.array(WebhookSchema).exactOptional(),
  included: z.array(z.union([AccountSchema, ResourceSchema])).exactOptional(),
  responseStatus: z
    .int()
    .meta({ description: 'Http status code of the response. ', examples: [200] })
    .exactOptional(),
})

export type WebhookResponse = z.infer<typeof WebhookResponseSchema>

export const AccessTokenParamParamsSchema = z.string()
export const ApiKeyParamParamsSchema = z.string()

export const AccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        accountOnboarding: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        allowedIpRanges: z
          .object({
            ipEnd: z
              .ipv4()
              .meta({ examples: ['255.255.255.255'] })
              .exactOptional(),
            ipStart: z
              .ipv4()
              .meta({ examples: ['127.0.0.1'] })
              .exactOptional(),
          })
          .exactOptional(),
        brandingSettings: z
          .object({
            companyName: z
              .string()
              .meta({ examples: [null] })
              .exactOptional(),
            customEmail: z
              .email()
              .meta({ examples: ['custom@example.com'] })
              .exactOptional(),
            logo: z
              .string()
              .meta({ examples: ['examplelogo.png'] })
              .exactOptional(),
            logoExt: z
              .string()
              .meta({ examples: ['png'] })
              .exactOptional(),
            theme: z
              .string()
              .meta({ examples: ['default'] })
              .exactOptional(),
          })
          .exactOptional(),
        complexPasswords: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        customSignature: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        emailContent: z
          .string()
          .meta({
            examples: [
              "Great news, your new account is ready! For your records, we've listed information you'll use to log in below: FTP Server: [[ftpserver]] Username (Web and FTP access): [[username]] [[setpassword]]",
            ],
          })
          .exactOptional(),
        emailSubject: z
          .string()
          .meta({ examples: ['ExaVault File Sharing Account'] })
          .exactOptional(),
        externalDomain: z.array(z.any()).exactOptional(),
        quotaNoticeThreshold: z
          .int()
          .meta({ examples: [90] })
          .exactOptional(),
        secureOnly: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        showReferralLinks: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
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

export const getAccountHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['masterUser'] })
      .exactOptional(),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: AccountResponseSchema,
})

export const patchAccountHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    accountOnboarding: z
      .boolean()
      .meta({
        description: 'Whether extra help popups can be enabled for users in the web file manager.',
        examples: [true],
      })
      .exactOptional(),
    allowedIpRanges: z
      .array(z.object({ ipEnd: z.ipv4().exactOptional(), ipStart: z.ipv4().exactOptional() }))
      .meta({ description: 'IP Address Ranges for restricting account access' })
      .exactOptional(),
    brandingSettings: z
      .object({
        companyName: z
          .string()
          .meta({ description: 'Custom company name to include in copyright and title bar.' })
          .exactOptional(),
        customEmail: z
          .email()
          .meta({
            description: 'Address to use as sender of email messages generated by ExaVault',
            examples: ['custom@example.com'],
          })
          .exactOptional(),
        theme: z
          .string()
          .meta({
            description:
              'Color scheme for web file manager. Valid options are **default**, **light** and **dark**',
            examples: ['default'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    complexPasswords: z
      .boolean()
      .meta({
        description: 'Whether to require complex passwords for all passwords.',
        examples: [false],
      })
      .exactOptional(),
    customSignature: z
      .string()
      .meta({
        description:
          'Signature to be automatically added to the bottom of emails generated by the account.',
      })
      .exactOptional(),
    emailContent: z
      .string()
      .meta({
        description: 'Content of welcome email template.',
        examples: [
          "Great news, your new account is ready! For your records, we've listed information you'll use to log in below: FTP Server: [[ftpserver]] Username (Web and FTP access): [[username]] [[setpassword]]",
        ],
      })
      .exactOptional(),
    emailSubject: z
      .string()
      .meta({
        description: 'Subject line for welcome emails',
        examples: ['ExaVault File Sharing Account'],
      })
      .exactOptional(),
    externalDomain: z
      .string()
      .meta({
        description:
          'Custom address used for web file manager. Not available for all account types.',
      })
      .exactOptional(),
    quota: z
      .object({
        noticeEnabled: z
          .boolean()
          .meta({
            description:
              'Whether the system should email the account owner if the account storage exceeds the noticeThreshold value. Storage notice emails are sent no mo once per day.',
          })
          .exactOptional(),
        noticeThreshold: z
          .int()
          .meta({
            description:
              'Percent of account storage that would trigger a notice email. Must be a whole number between 70 and 100 (inclusive).',
          })
          .exactOptional(),
        transactionsNoticeEnabled: z
          .boolean()
          .meta({
            description:
              'Whether the system should email the account owner if the daily transaction usage exceeds the transactionsNoticeThreshold value. Transaction notice emails are sent no more than once per day.',
          })
          .exactOptional(),
        transactionsNoticeThreshold: z
          .int()
          .meta({
            description:
              'Percent of daily transaction usage that would trigger a notice email. Must be a whole number between 70 and 100 (inclusive).',
          })
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    secureOnly: z
      .boolean()
      .meta({
        description: 'Whether unencrypted FTP connections should be denied for the account.',
        examples: [false],
      })
      .exactOptional(),
    showReferralLinks: z
      .boolean()
      .meta({
        description:
          'Whether to display links for others to sign up on share views and invitation emails',
        examples: [false],
      })
      .exactOptional(),
  }),
  response: AccountResponseSchema,
})

export const getActivitySessionHandler = defineHandler({
  query: z.object({
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    ipAddress: z.string().exactOptional(),
    username: z.string().exactOptional(),
    path: z.string().exactOptional(),
    type: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['-date'] })
      .exactOptional(),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: SessionActivityResponseSchema,
})

export const getActivityWebhooksHandler = defineHandler({
  query: z.object({
    startDate: z.iso.datetime({ offset: true }).exactOptional(),
    endDate: z.iso.datetime({ offset: true }).exactOptional(),
    endpointUrl: z.url().exactOptional(),
    event: z
      .string()
      .meta({ examples: ['resources.upload'] })
      .exactOptional(),
    statusCode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [200] })
      .exactOptional(),
    resourcePath: z
      .string()
      .meta({ examples: ['/Production'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['exampleuser'] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: WebhookActivityResponseSchema,
})

export const getEmailListsHandler = defineHandler({
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmailListCollectionResponseSchema,
})

export const postEmailListsHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    emails: z
      .array(z.string())
      .meta({
        description: 'Array of email addresses to include in the email list. ',
        examples: [['johns@example.com', 'jdoe@example.com']],
      }),
    name: z
      .string()
      .meta({ description: 'Name of the email list. ', examples: ['My friends list'] }),
  }),
  response: EmailListResponseSchema,
})

export const getEmailListsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmailListResponseSchema,
})

export const deleteEmailListsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmptyResponseSchema,
})

export const patchEmailListsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    emails: z
      .array(z.string())
      .meta({
        description: 'Email addresses that replace existing list.',
        examples: [['yuk@example.com', 'jdoe@example.com']],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the email list.', examples: ['My friends list'] })
      .exactOptional(),
  }),
  response: EmailListResponseSchema,
})

export const postEmailReferralHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    emails: z.array(z.email()),
    message: z
      .string()
      .meta({
        examples: [
          'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
        ],
      }),
  }),
  response: EmptyResponseSchema,
})

export const postEmailWelcomeUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmptyResponseSchema,
})

export const getFormsHandler = defineHandler({
  query: z.object({ shareHash: z.string(), include: z.literal('share').exactOptional() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: FormResponseSchema,
})

export const getFormsEntriesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: FormEntryResponseSchema,
})

export const deleteFormsEntriesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmptyResponseSchema,
})

export const getFormsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['share'] })
      .exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: FormResponseSchema,
})

export const patchFormsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z
    .object({
      cssStyles: z
        .string()
        .meta({
          examples: [
            '#ev-widget-form {\n  /*Change this to change the font. Remove to use your website font*/\n  font-family: Helvetica Neue, sans-serif;\n  /*Makes the form the same width as your website */\n  margin: 0 -2%;\n}\n#ev-widget-form label{\n  width: 100%;\n}\n#ev-widget-form input,\n#ev-widget-form textarea {\n  /*Changes color and thickness of borders on form elements */\n  border: 2px solid #ccc;\n  /*Changes spacing inside the form elements (top/bottom and left/right */\n  padding: 5px 5px;\n  /* Changes how far away the inputs are from their label */\n  margin-top: 2px;\n}\n\n#ev-widget-form input:focus,\n#ev-widget-form textarea:focus {\n  /*Changes the color of the form elements when they are clicked in to */\n  border: 2px solid #b2cf88;\n  /*Removes glow effect from form elements that are clicked in to */\n  outline: none;\n}\n\n#ev-widget-form label {\n  font-size: 14px;\n  font-weight: bold;\n  /*Changes color of labels */\n  color: #232323\n}\n\n#ev-widget-form .ev-form-element-description {\n  /*Changes size of descriptions */\n  font-size: 12px;\n  /*Changes color of descriptions */\n  color: #777;\n  /* Changes how far away the descriptions are from their input */\n  margin-top: 2px;\n}\n\n#ev-widget-form textarea {\n  /* Makes textareas (multiline inputs) a taller. */\n  min-height: 90px;\n}     ',
          ],
        })
        .exactOptional(),
      elements: z
        .array(
          z.object({
            id: z
              .int()
              .meta({
                description:
                  "ID of the form element. If you're adding a new element to the form, do not include this field.",
                examples: [123],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the form element.', examples: ['Your name'] })
              .exactOptional(),
            order: z
              .int()
              .meta({
                description:
                  'The order the fields will be displayed to the recipient. Starts at 0. ',
                examples: [0],
              })
              .exactOptional(),
            settings: z
              .object({
                isRequired: z
                  .boolean()
                  .meta({
                    description: 'True is the form element is required for submission. ',
                    examples: [true],
                  })
                  .exactOptional(),
                senderEmail: z
                  .boolean()
                  .meta({ examples: [false] })
                  .exactOptional(),
                useAsFolderName: z
                  .boolean()
                  .meta({
                    description:
                      'True if the submitted response should be used as the name for the new folder. ',
                    examples: [false],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z
              .enum(['name', 'email', 'text', 'textarea', 'upload_area'])
              .meta({ description: 'Type of form field to use.', examples: ['name'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      formDescription: z
        .string()
        .meta({
          description: 'Set a description for the form that will be visible to recipients. ',
          examples: ['Send your files'],
        })
        .exactOptional(),
      submitButtonText: z
        .string()
        .meta({
          description: 'Text to be displayed on the submission button.',
          examples: ['Send Files'],
        })
        .exactOptional(),
      successMessage: z
        .string()
        .meta({
          description: 'Text to be displayed when a recipient has submitted the form. ',
          examples: ['Your files were uploaded'],
        })
        .exactOptional(),
    })
    .meta({ description: 'CSS Styles of the form.' }),
  response: FormResponseSchema,
})

export const getNotificationsHandler = defineHandler({
  query: z.object({
    type: z
      .enum(['file', 'folder', 'shared_folder', 'send_receipt', 'share_receipt', 'file_drop'])
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    sort: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(25)
      .exactOptional(),
    include: z.enum(['resource', 'share', 'user']).exactOptional(),
    action: z
      .enum(['connect', 'download', 'upload', 'delete', 'all'])
      .meta({ examples: ['all'] })
      .exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: NotificationCollectionResponseSchema,
})

export const postNotificationsHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    action: z
      .enum(['upload', 'download', 'delete', 'all'])
      .meta({
        description:
          'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
        examples: ['upload'],
      }),
    message: z
      .string()
      .meta({ description: 'Custom message to include in notification emails.' })
      .exactOptional(),
    recipients: z
      .array(z.email())
      .meta({
        description:
          "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
        examples: [['myemail@example.com']],
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
      }),
    sendEmail: z
      .boolean()
      .meta({
        description:
          'Set to true if the user should be notified by email when the notification is triggered.',
        examples: [true],
      }),
    type: z
      .enum(['file', 'folder'])
      .meta({
        description:
          "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
        examples: ['file'],
      }),
    usernames: z
      .array(z.string())
      .meta({
        description:
          "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
      }),
  }),
  response: NotificationResponseSchema,
})

export const getNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: NotificationResponseSchema,
})

export const deleteNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmptyResponseSchema,
})

export const patchNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    action: z
      .enum(['upload', 'download', 'delete', 'all'])
      .meta({
        description:
          'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
        examples: ['all'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Custom message to insert into the notification emails, along with the matching activity.',
      })
      .exactOptional(),
    recipients: z
      .array(z.email())
      .meta({
        description:
          "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
        examples: [['myemail@example.com']],
      })
      .exactOptional(),
    sendEmail: z
      .boolean()
      .meta({
        description:
          'Whether an email should be sent to the recipients when matching activity happens.',
        examples: [true],
      })
      .exactOptional(),
    usernames: z
      .array(z.string())
      .meta({
        description:
          "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
        examples: [['notice_user_all']],
      })
      .exactOptional(),
  }),
  response: NotificationResponseSchema,
})

export const postRecipientsSharesInvitesShareIdHandler = defineHandler({
  param: z.object({
    shareId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    recipientId: z
      .int32()
      .meta({ description: 'ID number of recipient to send a new invitation to.' })
      .exactOptional(),
  }),
  response: ShareRecipientsResponseSchema,
})

export const getResourcesHandler = defineHandler({
  query: z.object({ resource: z.string(), include: z.string().exactOptional() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: ResourceResponseSchema,
})

export const postResourcesHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'Name of the folder to create. Required if **path** is not used' })
      .exactOptional(),
    parentResource: z
      .string()
      .meta({
        description:
          'Resource identifier where to create a folder. Required if **path** is not used',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: "Fully-qualified path to the new folder including folder's name" })
      .exactOptional(),
  }),
  response: ResourceResponseSchema,
})

export const deleteResourcesHandler = defineHandler({
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  json: z.object({
    resources: z
      .array(z.string())
      .meta({ description: 'Resource identifiers of items to delete.' }),
  }),
  response: z.union([EmptyResponseSchema, ResourceMultiResponseSchema]),
})

export const postResourcesCompressHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    archiveName: z
      .string()
      .meta({
        description: 'Name of the zip archive to create. If left blank, current date will be used.',
      })
      .exactOptional(),
    parentResource: z
      .string()
      .meta({
        description: 'Resource identifier of the folder where zip archive should be created.',
      })
      .exactOptional(),
    resources: z
      .array(z.string())
      .meta({
        description: 'Resource identifiers for file(s)/folder(s) to include in new zip file',
      }),
  }),
  response: ResourceResponseSchema,
})

export const postResourcesCopyHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    parentResource: z
      .string()
      .meta({ description: 'Resource identifier for folder where items will be copied to.' }),
    resources: z
      .array(z.string())
      .meta({ description: 'Resource identifier(s) of items to be copied to a new location' }),
  }),
  response: z.union([ResourceCopyMoveSchema, ResourceMultiResponseSchema]),
})

export const getResourcesDownloadHandler = defineHandler({
  query: z.object({
    'resources[]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    downloadArchiveName: z.string().exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
})

export const postResourcesExtractHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    parentResource: z
      .string()
      .meta({ description: 'Resource identifier for folder files should be extracted to.' }),
    resource: z
      .string()
      .meta({ description: 'Resource identifier of zip archive to be extracted.' }),
  }),
  response: ResourceCollectionResponseSchema,
})

export const getResourcesListHandler = defineHandler({
  query: z.object({
    resource: z.string(),
    sort: z
      .string()
      .meta({ examples: ['name'] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.string().exactOptional(),
    name: z.string().exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: ResourceCollectionResponseSchema,
})

export const getResourcesListIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    sort: z
      .string()
      .meta({ examples: ['name'] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    type: z.string().exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: ResourceCollectionResponseSchema,
})

export const postResourcesMoveHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    parentResource: z
      .string()
      .meta({
        description: 'Resource identifier of folder to move files/folders to.',
        examples: ['/copyhere'],
      }),
    resources: z
      .array(z.string())
      .meta({
        description: 'Array containing file/folder paths to move.',
        examples: [['/testone.jpg', '/folder']],
      }),
  }),
  response: z.union([ResourceCopyMoveSchema, ResourceMultiResponseSchema]),
})

export const getResourcesPreviewHandler = defineHandler({
  query: z.object({
    resource: z.string(),
    size: z.enum(['small', 'medium', 'large']),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: PreviewFileResponseSchema,
})

export const postResourcesUploadHandler = defineHandler({
  query: z.object({
    path: z.string(),
    fileSize: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    resume: z.stringbool().default(true).exactOptional(),
    allowOverwrite: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'ev-api-key': z.string(),
    'ev-access-token': z.string(),
    offsetbytes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  form: z.object({ file: z.file().exactOptional() }),
  response: ResourceResponseSchema,
})

export const getResourcesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: ResourceResponseSchema,
})

export const deleteResourcesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmptyResponseSchema,
})

export const patchResourcesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ev-access-token': z.string(), 'ev-api-key': z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({
        description: 'The new name for the resource (file or folder).',
        examples: ['my-renamed-file.txt'],
      })
      .exactOptional(),
  }),
  response: ResourceResponseSchema,
})

export const getSharesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
    scope: z.enum(['all', 'active', 'currentUser']).exactOptional(),
    sort: z.enum(['created', '-created']).exactOptional(),
    type: z.enum(['receive', 'shared_folder', 'send']).exactOptional(),
    include: z.string().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Customer*'] })
      .exactOptional(),
    recipient: z
      .string()
      .meta({ examples: ['test@example.com'] })
      .exactOptional(),
    message: z
      .string()
      .meta({ examples: ['submitted'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['example'] })
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: ShareCollectionResponseSchema,
})

export const postSharesHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    accessMode: AccessModeSchema.exactOptional(),
    embed: z
      .boolean()
      .meta({
        description: 'Whether this share can be embedded within a web page.',
        examples: [false],
      })
      .exactOptional(),
    expiration: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Expiration date for the share. If someone attempts to use the share after this date, they will receive an error that the share is not available.',
        examples: ['2017-09-25T14:12:10Z'],
      })
      .exactOptional(),
    fileDropCreateFolders: z
      .boolean()
      .meta({
        description:
          'Only used for **receive** shares. If true, uploads will be automatically placed into sub-folders of the folder, named after the chosen field on your form. ',
        examples: [false],
      })
      .exactOptional(),
    hasNotification: z
      .boolean()
      .meta({ description: 'Whether delivery receipts should be sent.', examples: [false] })
      .exactOptional(),
    isPublic: z
      .boolean()
      .meta({
        description:
          'Whether someone can visit the share without following a personalized recipient link.',
        examples: [true],
      })
      .exactOptional(),
    messageBody: z
      .string()
      .meta({
        description:
          'The message to be included in email invitations for your recipients. Ignored if you have not also provided `recipients` and `messageSubject`',
        examples: [null],
      })
      .exactOptional(),
    messageSubject: z
      .string()
      .meta({
        description:
          'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `messageBody`',
        examples: ['Invitation to a shared folder'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A name for the share. This will be visible on the page that recipients visit. ',
        examples: ['Shared Folder'],
      }),
    notificationEmails: z
      .array(z.email())
      .meta({
        description:
          'Emails that will receive delivery receipts for this share. `hasNotification` must be **true** for delivery receipts will be sent.',
        examples: [['notify@example.com', 'notify2@example.com']],
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Set a password for recipients to access the share. All recipients will use the same password.',
        examples: [null],
      })
      .exactOptional(),
    recipients: z
      .array(
        z.object({
          email: z
            .email()
            .meta({ description: 'Email address of person you are inviting to the share' })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'People you want to invite to the share. **Note**: unless you also set the `messageSubject` and `messageBody` for the new share, invitation emails will not be sent to these recipients.',
      })
      .exactOptional(),
    requireEmail: z
      .boolean()
      .meta({
        description: 'True if recipients must provide their email to view the share.',
        examples: [false],
      })
      .exactOptional(),
    resources: z
      .array(z.string())
      .meta({
        description:
          'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. You can also leave this parameter null if you are planning to upload files to the send. If you are planning to upload files to the send that are not yet in your account, you will also need to call the [POST /shares/complete-send/{id}](#operation/completeDirectSend) endpoint to finish the send operation.\n',
        examples: [['/testfolder']],
      })
      .exactOptional(),
    sendingLocalFiles: z
      .boolean()
      .meta({
        description:
          'Use this only for **send** shares. Flag to indicate that you are going to upload additional files from your computer to the share. If this is **true**, you will also need to use the [POST /shares/complete-send/{id}](#operation/completeDirectSend) call to finish setting up your share after the files are uploaded.',
      })
      .exactOptional(),
    type: z
      .enum(['shared_folder', 'receive', 'send'])
      .meta({
        description: 'The type of share to create. See above for a description of each.',
        examples: ['shared_folder'],
      }),
  }),
  response: ShareResponseSchema,
})

export const postSharesCompleteSendIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: ShareResponseSchema,
})

export const getSharesIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [23241] }),
  }),
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: ShareResponseSchema,
})

export const deleteSharesIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [23241] }),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z.string(),
  }),
  response: EmptyResponseSchema,
})

export const patchSharesIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [23241] }),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  json: z.object({
    accessMode: AccessModeSchema.exactOptional(),
    embed: z
      .boolean()
      .meta({
        description: 'Whether the share can be embedded in another web page.',
        examples: [false],
      })
      .exactOptional(),
    expiration: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'New expiration date and time for the share',
        examples: ['2017-09-25T14:12:10Z'],
      })
      .exactOptional(),
    fileDropCreateFolders: z
      .boolean()
      .meta({
        description:
          'Whether uploads to a receive folder should be automatically placed into subfolders. See our [receive folder documentation](/docs/account/05-file-sharing/05-form-builder#advanced-form-settings)',
        examples: [false],
      })
      .exactOptional(),
    hasNotification: z
      .boolean()
      .meta({
        description: 'Whether delivery receipts should be sent for this share.',
        examples: [false],
      })
      .exactOptional(),
    isPublic: z
      .boolean()
      .meta({
        description:
          'Whether people can visit the share without following a link from an invitation email',
        examples: [true],
      })
      .exactOptional(),
    messageBody: z
      .string()
      .meta({
        description:
          'Message content to use for emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `subject`',
        examples: [null],
      })
      .exactOptional(),
    messageSubject: z
      .string()
      .meta({
        description:
          'Subject to use on emails inviting recipients to the share. Ignored if you have not also provided `recipients` and a `message`',
        examples: ['Invitation to a shared folder'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the share.', examples: ['Shared Folder'] })
      .exactOptional(),
    notificationEmails: z
      .array(z.email())
      .meta({
        description:
          'List of email addresses to send delivery receipts to. Ignored if `hasNotification` is false. ',
        examples: [['notify@example.com', 'notify2@example.com']],
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'New password for the share. To leave the password unchanged, do not send this parameter.',
        examples: [null],
      })
      .exactOptional(),
    recipients: z
      .array(
        z.object({
          email: z
            .email()
            .meta({ description: 'Email address of person you are inviting to the share' })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'What kind of email should be sent to this recipient. Valid choices are **direct** and **cc**',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'People you want to invite to the share. \n\n**Note**: unless you also set the `subject` and `message` for the new share, invitation emails will not be sent to these recipients.\n\n**Note**: Recipients in this list will **REPLACE** the recipients already assigned to this share. ',
      })
      .exactOptional(),
    requireEmail: z
      .boolean()
      .meta({
        description:
          'Whether visitors to the share will be required to enter their email in order to access the share.',
        examples: [false],
      })
      .exactOptional(),
    resources: z
      .array(z.string())
      .meta({
        description:
          'Array of resources for this share. See details on [how to specify resources](#section/Identifying-Resources) above.\n\n**shared_folder** and **receive** shares must have only one `resource`, which is a directory that does not have a current share attached.\n\n**send** shares may have multiple `resource` parameters. \n\n**NOTE**: Sending this parameter will **REPLACE** the existing resources with the resources included in this request.',
        examples: [['/testfolder']],
      })
      .exactOptional(),
    status: z
      .int()
      .meta({
        description:
          'New status for the share. You can set an active share to inactive by setting the status to **0**',
      })
      .exactOptional(),
  }),
  response: ShareResponseSchema,
})

export const getSshKeysHandler = defineHandler({
  query: z.object({
    userId: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: SSHKeyCollectionResponseSchema,
})

export const postSshKeysHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    publicKey: z
      .string()
      .meta({
        description:
          'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
      }),
    userId: z.int().meta({ description: 'ID of the user to assign the new key to. ' }),
  }),
  response: SSHKeyResponseSchema,
})

export const getSshKeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: SSHKeyResponseSchema,
})

export const deleteSshKeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    username: z.string().exactOptional(),
    homeResource: z.string().exactOptional(),
    nickname: z.string().exactOptional(),
    email: z
      .string()
      .meta({ examples: ['*@example.co'] })
      .exactOptional(),
    role: z
      .string()
      .meta({ examples: ['use'] })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: ['homeDir,-modified'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: UserCollectionResponseSchema,
})

export const postUsersHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    email: z
      .email()
      .meta({ description: 'Email address for the user', examples: ['testuser@example.com'] }),
    expiration: z
      .string()
      .meta({
        description: 'Optional timestamp when the user should expire, formatted in date-time.',
        examples: ['2011-03-21 00:18:56'],
      })
      .exactOptional(),
    homeResource: z
      .string()
      .meta({
        description:
          "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user is created. \n\nUsers with the `role` **admin** should have their homeResource set to '/'",
        examples: ['/'],
      }),
    locked: z
      .boolean()
      .meta({ description: 'If true, the user will not be able to log in', examples: [true] })
      .exactOptional(),
    nickname: z
      .string()
      .meta({
        description: "An optional nickname (e.g. 'David from Sales').",
        examples: ['testnickname'],
      })
      .exactOptional(),
    onboarding: z
      .boolean()
      .meta({
        description:
          'Set this to **true** to enable extra help popups in the web file manager for this user.',
        examples: [true],
      })
      .exactOptional(),
    password: z.string().meta({ description: 'Password for the user' }),
    permissions: z
      .object({
        changePassword: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        delete: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        deleteFormData: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        download: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        list: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        modify: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        notification: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        share: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        upload: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        viewFormData: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing name/value pairs for each permission. Any permission that is not passed will be set to `false` by default. Note that users will be unable to see any files in the account unless you include `list` permission.\nWhen creating a user with the `role` **admin**, you should set all of the permissions to `true`',
      }),
    role: z
      .enum(['user', 'admin'])
      .meta({
        description: 'The type of user to create, either **user** or **admin**.',
        examples: ['user'],
      }),
    timeZone: z
      .string()
      .meta({
        description:
          "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
        examples: ['America/Los_Angeles'],
      }),
    username: z
      .string()
      .meta({
        description:
          'Username of the user to create. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
        examples: ['testuser'],
      }),
    welcomeEmail: z
      .boolean()
      .meta({
        description:
          'If **true**, send this new user a welcome email upon creation. The content of the welcome email can be configured with the [PATCH /accounts](#operation/updateAccount) method.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: UserResponseSchema,
})

export const getUsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [2224] }),
  }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['homeResource,ownerAccount'] })
      .exactOptional(),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: UserResponseSchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [2224] }),
  }),
  header: z.object({
    'ev-api-key': z.string(),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  response: EmptyResponseSchema,
})

export const patchUsersIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [2224] }),
  }),
  header: z.object({
    'ev-api-key': z.string().meta({ examples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'] }),
    'ev-access-token': z
      .string()
      .meta({ examples: ['19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1'] }),
  }),
  json: z.object({
    email: z
      .email()
      .meta({ description: 'Email address for the user', examples: ['testuser@example.com'] })
      .exactOptional(),
    expiration: z
      .string()
      .meta({
        description: 'Optional timestamp when the user should expire.',
        examples: ['2011-03-21 00:18:56'],
      })
      .exactOptional(),
    homeResource: z
      .string()
      .meta({
        description:
          "Resource identifier for the user's home folder. See details on [how to specify resources](#section/Identifying-Resources) above.\n\nThe user will be locked to this directory and unable to move 'up' in the account. If the folder does not exist in the account, it will be created when the user logs in.\n\nThis setting is ignored for users with the `role` **admin**.",
        examples: ['/'],
      })
      .exactOptional(),
    locked: z
      .boolean()
      .meta({
        description: 'If true, the user will be prevented from logging in',
        examples: [true],
      })
      .exactOptional(),
    nickname: z
      .string()
      .meta({
        description: "An optional nickname (e.g. 'David from Sales').",
        examples: ['testnickname'],
      })
      .exactOptional(),
    onboarding: z
      .boolean()
      .meta({
        description:
          'Set this to **true** to enable extra help popups in the web file manager for this user.',
        examples: [true],
      })
      .exactOptional(),
    password: z.string().meta({ description: 'New password for the user' }).exactOptional(),
    permissions: UserPermissionsSchema.exactOptional(),
    role: z
      .enum(['user', 'admin'])
      .meta({
        description:
          'The type of user (**admin** or **user**). Note that admin users cannot have a `homeResource` other than \'/\', and will have full permissions, but you must provide at least "download,upload,list,delete" in the `permissions` parameter.',
        examples: ['user'],
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          "Time zone, used for accurate time display within the application. See <a href='https://php.net/manual/en/timezones.php' target='blank'>this page</a> for allowed values.\n",
        examples: ['America/Los_Angeles'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'New username for the user. This should follow standard username conventions - spaces are not allowed, etc. We do allow email addresses as usernames.\n\n**Note** Usernames must be unique across all ExaVault accounts.',
        examples: ['testuser'],
      })
      .exactOptional(),
  }),
  response: UserResponseSchema,
})

export const getWebhooksHandler = defineHandler({
  query: z.object({
    include: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: WebhookCollectionResponseSchema,
})

export const postWebhooksHandler = defineHandler({
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z.object({
    endpointUrl: z
      .url()
      .meta({
        description: 'The endpoint is where the webhook request will be sent.',
        examples: ['https://example.com/webhook'],
      }),
    resource: z
      .string()
      .meta({
        description: 'Resource identifier for the top folder this webhook is associated with',
        examples: ['/uploads-folder'],
      })
      .exactOptional(),
    responseVersion: z
      .enum(['v1', 'v2'])
      .meta({
        description:
          'What version of webhook request should be sent to the endpoint URL when messages are sent',
        examples: ['v2'],
      })
      .exactOptional(),
    triggers: WebhookTriggersSchema.exactOptional(),
  }),
  response: WebhookResponseSchema,
})

export const postWebhooksRegenerateTokenIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: WebhookResponseSchema,
})

export const postWebhooksResendActivityIdHandler = defineHandler({
  param: z.object({ activityId: z.string() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmptyResponseSchema,
})

export const getWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ include: z.string().exactOptional() }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: WebhookResponseSchema,
})

export const deleteWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  response: EmptyResponseSchema,
})

export const patchWebhooksIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'ev-api-key': z.string(), 'ev-access-token': z.string() }),
  json: z
    .object({
      endpointUrl: z
        .url()
        .meta({
          description: 'New endpoint URL to use for the webhook configuration',
          examples: ['https://example.com/new-endpoint'],
        })
        .exactOptional(),
      resource: z
        .string()
        .meta({
          description: 'Resource identifier of the top folder watched by this webhook.',
          examples: ['/newfolder'],
        })
        .exactOptional(),
      responseVersion: z
        .enum(['v2', 'v1'])
        .meta({
          description: 'Version of the webhooks message to send to the endpoint',
          examples: ['v1'],
        })
        .exactOptional(),
      triggers: WebhookTriggersSchema.exactOptional(),
    })
    .meta({ description: '' }),
  response: WebhookResponseSchema,
})
