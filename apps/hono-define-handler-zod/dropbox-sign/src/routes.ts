import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountApiKeyCreateRequestSchema = z.object({
  name: z
    .string()
    .max(25)
    .meta({
      description: 'Name for the API key. Must be unique on the account and at most 25 characters.',
    }),
})

export type AccountApiKeyCreateRequest = z.infer<typeof AccountApiKeyCreateRequestSchema>

export const AccountApiKeyUpdateRequestSchema = z.object({
  name: z
    .string()
    .max(25)
    .nullable()
    .meta({
      description:
        'New name for the API key. Must be unique on the account and at most 25 characters.',
    })
    .exactOptional(),
  is_primary: z
    .boolean()
    .nullable()
    .meta({
      description:
        "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
    })
    .exactOptional(),
})

export type AccountApiKeyUpdateRequest = z.infer<typeof AccountApiKeyUpdateRequestSchema>

export const AccountCreateRequestSchema = z.object({
  client_id: z
    .string()
    .meta({
      description:
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
    })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({
      description:
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
    })
    .exactOptional(),
  email_address: z
    .email()
    .meta({ description: 'The email address which will be associated with the new Account.' }),
  locale: z
    .string()
    .meta({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    })
    .exactOptional(),
})

export type AccountCreateRequest = z.infer<typeof AccountCreateRequestSchema>

export const DateFormatSchema = z
  .enum(['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY/MM/DD'])
  .meta({
    description:
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  })

export type DateFormat = z.infer<typeof DateFormatSchema>

export const RequiredSignatureTypeSchema = z
  .enum(['draw', 'phone', 'type', 'upload'])
  .meta({ description: 'A signature creation method a signer may use.' })

export type RequiredSignatureType = z.infer<typeof RequiredSignatureTypeSchema>

export const AccountSettingsUpdateRequestSchema = z
  .strictObject({
    set: z
      .looseObject({
        company: z
          .string()
          .meta({ description: 'Company name associated with this account or team.' })
          .exactOptional(),
        custom_signing_redirect_enabled: z
          .boolean()
          .meta({
            description:
              'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
          })
          .exactOptional(),
        custom_signing_redirect_url: z
          .string()
          .meta({
            description:
              'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
          })
          .exactOptional(),
        custom_tagline: z
          .string()
          .meta({ description: 'Company tagline shown with the account or team branding.' })
          .exactOptional(),
        date_format: DateFormatSchema.meta({
          description:
            'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
        }).exactOptional(),
        is_signature_reminders_enabled: z
          .boolean()
          .meta({
            description:
              'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
          })
          .exactOptional(),
        request_email_from: z
          .string()
          .meta({
            description:
              "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
          })
          .exactOptional(),
        request_email_signature: z
          .string()
          .meta({ description: 'Text appended to the end of signature request emails.' })
          .exactOptional(),
        required_signature_types: z
          .array(RequiredSignatureTypeSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Signature creation methods a signer is allowed to use.' })
          .exactOptional(),
        should_enable_tamper_proof: z
          .boolean()
          .meta({
            description: 'Whether a tamper-proof seal is applied to sent signature requests.',
          })
          .exactOptional(),
        should_include_distinct_pdfs: z
          .boolean()
          .meta({
            description:
              'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
          })
          .exactOptional(),
        should_offer_signer_access_code: z
          .boolean()
          .meta({
            description:
              'Whether senders can require a custom access code before a signer can open a document.',
          })
          .exactOptional(),
        should_offer_signer_sms_authentication: z
          .boolean()
          .meta({
            description:
              'Whether senders can require a text-message verification code before a signer can open a document.',
          })
          .exactOptional(),
        should_remove_document_id: z
          .boolean()
          .meta({
            description: 'Whether the document ID is removed from all pages of sent documents.',
          })
          .exactOptional(),
        is_notify_on_sign_enabled: z
          .boolean()
          .meta({
            description: 'Whether to notify the account when someone signs a document it sent.',
          })
          .exactOptional(),
        is_notify_on_view_enabled: z
          .boolean()
          .meta({
            description: 'Whether to notify the account when someone opens a document it sent.',
          })
          .exactOptional(),
        should_autocomplete: z
          .boolean()
          .meta({
            description:
              'Whether values entered in text fields are saved and suggested for future signature requests.',
          })
          .exactOptional(),
        should_include_requested_pdfs: z
          .boolean()
          .meta({
            description:
              'Whether to email the account a PDF copy when a signature request it sent is completed.',
          })
          .exactOptional(),
        should_include_requested_pdfs_for_others: z
          .boolean()
          .meta({
            description:
              'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
          })
          .exactOptional(),
        should_include_sent_doc_pdfs: z
          .boolean()
          .meta({
            description: 'Whether to email the account a PDF copy when it sends a document.',
          })
          .exactOptional(),
        should_include_sent_doc_pdfs_for_others: z
          .boolean()
          .meta({
            description:
              'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
          })
          .exactOptional(),
        should_send_daily_summary: z
          .boolean()
          .meta({
            description:
              'Whether to send the account a daily email summarizing outstanding signature requests.',
          })
          .exactOptional(),
        should_send_embedded_signature_conf_emails: z
          .boolean()
          .meta({
            description:
              'Whether to notify the account when it signs a document on a third-party site.',
          })
          .exactOptional(),
        should_send_ordered_sr_email: z
          .boolean()
          .meta({
            description: 'Whether to notify all parties when an ordered signature request starts.',
          })
          .exactOptional(),
        should_send_outbound_conf_emails: z
          .boolean()
          .meta({
            description: 'Whether to notify the account when it signs and sends a document.',
          })
          .exactOptional(),
        template_link_signature_emails_enabled: z
          .boolean()
          .meta({
            description:
              'Whether to notify the account when someone signs a document sent by its team through a template link.',
          })
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            [
              'company',
              'custom_signing_redirect_enabled',
              'custom_signing_redirect_url',
              'custom_tagline',
              'date_format',
              'is_signature_reminders_enabled',
              'request_email_from',
              'request_email_signature',
              'required_signature_types',
              'should_enable_tamper_proof',
              'should_include_distinct_pdfs',
              'should_offer_signer_access_code',
              'should_offer_signer_sms_authentication',
              'should_remove_document_id',
              'is_notify_on_sign_enabled',
              'is_notify_on_view_enabled',
              'should_autocomplete',
              'should_include_requested_pdfs',
              'should_include_requested_pdfs_for_others',
              'should_include_sent_doc_pdfs',
              'should_include_sent_doc_pdfs_for_others',
              'should_send_daily_summary',
              'should_send_embedded_signature_conf_emails',
              'should_send_ordered_sr_email',
              'should_send_outbound_conf_emails',
              'template_link_signature_emails_enabled',
            ].includes(key) || z.any().safeParse(value).success,
        ),
      )
      .meta({
        description:
          'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
      })
      .exactOptional(),
    unset: z
      .array(
        z.enum([
          'company',
          'custom_signing_redirect_enabled',
          'custom_signing_redirect_url',
          'custom_tagline',
          'date_format',
          'is_signature_reminders_enabled',
          'request_email_from',
          'request_email_signature',
          'required_signature_types',
          'should_enable_tamper_proof',
          'should_include_distinct_pdfs',
          'should_offer_signer_access_code',
          'should_offer_signer_sms_authentication',
          'should_remove_document_id',
          'is_notify_on_sign_enabled',
          'is_notify_on_view_enabled',
          'should_autocomplete',
          'should_include_requested_pdfs',
          'should_include_requested_pdfs_for_others',
          'should_include_sent_doc_pdfs',
          'should_include_sent_doc_pdfs_for_others',
          'should_send_daily_summary',
          'should_send_embedded_signature_conf_emails',
          'should_send_ordered_sr_email',
          'should_send_outbound_conf_emails',
          'template_link_signature_emails_enabled',
        ]),
      )
      .meta({
        description:
          'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type AccountSettingsUpdateRequest = z.infer<typeof AccountSettingsUpdateRequestSchema>

export const AccountUpdateRequestSchema = z.object({
  account_id: z.string().nullable().meta({ description: 'The ID of the Account' }).exactOptional(),
  callback_url: z
    .string()
    .meta({ description: 'The URL that Dropbox Sign should POST events to.' })
    .exactOptional(),
  locale: z
    .string()
    .meta({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    })
    .exactOptional(),
})

export type AccountUpdateRequest = z.infer<typeof AccountUpdateRequestSchema>

export const AccountVerifyRequestSchema = z.object({
  email_address: z.email().meta({ description: 'Email address to run the verification for.' }),
})

export type AccountVerifyRequest = z.infer<typeof AccountVerifyRequestSchema>

export const SubOAuthSchema = z
  .object({
    callback_url: z
      .string()
      .meta({
        description:
          'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
      })
      .exactOptional(),
    scopes: z
      .array(
        z.enum([
          'request_signature',
          'basic_account_info',
          'account_access',
          'signature_request_access',
          'template_access',
          'team_access',
          'api_app_access',
          '',
        ]),
      )
      .meta({
        description:
          'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
      })
      .exactOptional(),
  })
  .meta({ description: 'OAuth related parameters.' })

export type SubOAuth = z.infer<typeof SubOAuthSchema>

export const SubOptionsSchema = z
  .object({
    can_insert_everywhere: z
      .boolean()
      .default(false)
      .meta({
        description: 'Determines if signers can use "Insert Everywhere" when signing a document.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional options supported by API App.' })

export type SubOptions = z.infer<typeof SubOptionsSchema>

export const SubWhiteLabelingOptionsSchema = z
  .object({
    header_background_color: z.string().default('#1a1a1a').exactOptional(),
    legal_version: z.enum(['terms1', 'terms2']).default('terms1').exactOptional(),
    link_color: z.string().default('#0061FE').exactOptional(),
    page_background_color: z.string().default('#f7f8f9').exactOptional(),
    primary_button_color: z.string().default('#0061FE').exactOptional(),
    primary_button_color_hover: z.string().default('#0061FE').exactOptional(),
    primary_button_text_color: z.string().default('#ffffff').exactOptional(),
    primary_button_text_color_hover: z.string().default('#ffffff').exactOptional(),
    secondary_button_color: z.string().default('#ffffff').exactOptional(),
    secondary_button_color_hover: z.string().default('#ffffff').exactOptional(),
    secondary_button_text_color: z.string().default('#0061FE').exactOptional(),
    secondary_button_text_color_hover: z.string().default('#0061FE').exactOptional(),
    text_color1: z.string().default('#808080').exactOptional(),
    text_color2: z.string().default('#ffffff').exactOptional(),
    reset_to_default: z
      .boolean()
      .meta({
        description:
          'Resets white labeling options to defaults. Only useful when updating an API App.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
  })

export type SubWhiteLabelingOptions = z.infer<typeof SubWhiteLabelingOptionsSchema>

export const ApiAppCreateRequestSchema = z.object({
  callback_url: z
    .string()
    .meta({ description: 'The URL at which the ApiApp should receive event callbacks.' })
    .exactOptional(),
  custom_logo_file: z
    .file()
    .meta({
      description:
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
    })
    .exactOptional(),
  domains: z
    .array(z.string())
    .min(1)
    .max(10)
    .meta({ description: 'The domain names the ApiApp will be associated with.' }),
  name: z.string().meta({ description: 'The name you want to assign to the ApiApp.' }),
  oauth: SubOAuthSchema.exactOptional(),
  options: SubOptionsSchema.exactOptional(),
  white_labeling_options: SubWhiteLabelingOptionsSchema.exactOptional(),
})

export type ApiAppCreateRequest = z.infer<typeof ApiAppCreateRequestSchema>

export const ApiAppUpdateRequestSchema = z.object({
  callback_url: z
    .string()
    .meta({ description: 'The URL at which the API App should receive event callbacks.' })
    .exactOptional(),
  custom_logo_file: z
    .file()
    .meta({
      description:
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
    })
    .exactOptional(),
  domains: z
    .array(z.string())
    .max(10)
    .meta({ description: 'The domain names the ApiApp will be associated with.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name you want to assign to the ApiApp.' })
    .exactOptional(),
  oauth: SubOAuthSchema.exactOptional(),
  options: SubOptionsSchema.exactOptional(),
  white_labeling_options: SubWhiteLabelingOptionsSchema.exactOptional(),
})

export type ApiAppUpdateRequest = z.infer<typeof ApiAppUpdateRequestSchema>

export const DocumentFieldDetectionRequestSchema = z.object({
  file: z
    .file()
    .meta({
      description:
        'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
    })
    .exactOptional(),
  file_url: z
    .url()
    .meta({
      description:
        'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
    })
    .exactOptional(),
  detection_mode: z
    .xor([
      z
        .string()
        .regex(/^annotations$/)
        .meta({ examples: ['annotations'] }),
      z
        .string()
        .regex(/^text_tags$/)
        .meta({ examples: ['text_tags'] }),
    ])
    .meta({
      description:
        'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
    }),
  page_range: z
    .string()
    .regex(/^(?:all|\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)$/)
    .meta({
      description:
        'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
      examples: ['0-2,5,7-9'],
    })
    .exactOptional(),
})

export type DocumentFieldDetectionRequest = z.infer<typeof DocumentFieldDetectionRequestSchema>

export const SubEditorOptionsSchema = z
  .object({
    allow_edit_signers: z
      .boolean()
      .default(false)
      .meta({ description: 'Allows requesters to edit the list of signers' })
      .exactOptional(),
    allow_edit_documents: z
      .boolean()
      .default(false)
      .meta({ description: 'Allows requesters to edit documents, including delete and add' })
      .exactOptional(),
  })
  .meta({
    description: 'This allows the requester to specify editor options when a preparing a document',
  })

export type SubEditorOptions = z.infer<typeof SubEditorOptionsSchema>

export const SubMergeFieldSchema = z.object({
  name: z.string().meta({ description: 'The name of the merge field. Must be unique.' }),
  type: z.enum(['text', 'checkbox']).meta({ description: 'The type of merge field.' }),
})

export type SubMergeField = z.infer<typeof SubMergeFieldSchema>

export const EmbeddedEditUrlRequestSchema = z.object({
  allow_edit_ccs: z
    .boolean()
    .default(false)
    .meta({
      description:
        'This allows the requester to enable/disable to add or change CC roles when editing the template.',
    })
    .exactOptional(),
  cc_roles: z
    .array(z.string())
    .meta({
      description:
        'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
    })
    .exactOptional(),
  editor_options: SubEditorOptionsSchema.exactOptional(),
  force_signer_roles: z
    .boolean()
    .default(false)
    .meta({ description: 'Provide users the ability to review/edit the template signer roles.' })
    .exactOptional(),
  force_subject_message: z
    .boolean()
    .default(false)
    .meta({
      description: 'Provide users the ability to review/edit the template subject and message.',
    })
    .exactOptional(),
  merge_fields: z
    .array(SubMergeFieldSchema)
    .meta({
      description:
        'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
    })
    .exactOptional(),
  preview_only: z
    .boolean()
    .default(false)
    .meta({
      description:
        "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
    })
    .exactOptional(),
  show_preview: z
    .boolean()
    .default(false)
    .meta({ description: 'This allows the requester to enable the editor/preview experience.' })
    .exactOptional(),
  show_progress_stepper: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
})

export type EmbeddedEditUrlRequest = z.infer<typeof EmbeddedEditUrlRequestSchema>

export const FaxLineAddUserRequestSchema = z.object({
  number: z.string().meta({ description: 'The Fax Line number' }),
  account_id: z
    .string()
    .meta({ description: 'Account ID', examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })
    .exactOptional(),
  email_address: z.email().meta({ description: 'Email address' }).exactOptional(),
})

export type FaxLineAddUserRequest = z.infer<typeof FaxLineAddUserRequestSchema>

export const FaxLineAreaCodeGetStateEnumSchema = z.enum([
  'AK',
  'AL',
  'AR',
  'AZ',
  'CA',
  'CO',
  'CT',
  'DC',
  'DE',
  'FL',
  'GA',
  'HI',
  'IA',
  'ID',
  'IL',
  'IN',
  'KS',
  'KY',
  'LA',
  'MA',
  'MD',
  'ME',
  'MI',
  'MN',
  'MO',
  'MS',
  'MT',
  'NC',
  'ND',
  'NE',
  'NH',
  'NJ',
  'NM',
  'NV',
  'NY',
  'OH',
  'OK',
  'OR',
  'PA',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VA',
  'VT',
  'WA',
  'WI',
  'WV',
  'WY',
])

export type FaxLineAreaCodeGetStateEnum = z.infer<typeof FaxLineAreaCodeGetStateEnumSchema>

export const FaxLineAreaCodeGetProvinceEnumSchema = z.enum([
  'AB',
  'BC',
  'MB',
  'NB',
  'NL',
  'NT',
  'NS',
  'NU',
  'ON',
  'PE',
  'QC',
  'SK',
  'YT',
])

export type FaxLineAreaCodeGetProvinceEnum = z.infer<typeof FaxLineAreaCodeGetProvinceEnumSchema>

export const FaxLineAreaCodeGetCountryEnumSchema = z.enum(['CA', 'US', 'UK'])

export type FaxLineAreaCodeGetCountryEnum = z.infer<typeof FaxLineAreaCodeGetCountryEnumSchema>

export const FaxLineCreateRequestSchema = z.object({
  area_code: z.int().meta({ description: 'Area code of the new Fax Line' }),
  country: z.enum(['CA', 'US', 'UK']).meta({ description: 'Country of the area code' }),
  city: z.string().meta({ description: 'City of the area code' }).exactOptional(),
  account_id: z
    .string()
    .meta({
      description: 'Account ID of the account that will be assigned this new Fax Line',
      examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
    })
    .exactOptional(),
})

export type FaxLineCreateRequest = z.infer<typeof FaxLineCreateRequestSchema>

export const FaxLineDeleteRequestSchema = z.object({
  number: z.string().meta({ description: 'The Fax Line number' }),
})

export type FaxLineDeleteRequest = z.infer<typeof FaxLineDeleteRequestSchema>

export const FaxLineRemoveUserRequestSchema = z.object({
  number: z.string().meta({ description: 'The Fax Line number' }),
  account_id: z
    .string()
    .meta({
      description: 'Account ID of the user to remove access',
      examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
    })
    .exactOptional(),
  email_address: z
    .email()
    .meta({ description: 'Email address of the user to remove access' })
    .exactOptional(),
})

export type FaxLineRemoveUserRequest = z.infer<typeof FaxLineRemoveUserRequestSchema>

export const FaxSendRequestSchema = z.object({
  recipient: z
    .string()
    .meta({
      description: 'Recipient of the fax \nCan be a phone number in E.164 format or email address',
      examples: ['recipient@example.com'],
    }),
  sender: z
    .string()
    .meta({
      description: 'Fax Send From Sender (used only with fax number)',
      examples: ['sender@example.com'],
    })
    .exactOptional(),
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({ description: 'API Test Mode Setting' })
    .exactOptional(),
  cover_page_to: z
    .string()
    .meta({ description: 'Fax cover page recipient information', examples: ['Recipient Name'] })
    .exactOptional(),
  cover_page_from: z
    .string()
    .meta({ description: 'Fax cover page sender information', examples: ['Sender Name'] })
    .exactOptional(),
  cover_page_message: z
    .string()
    .meta({
      description: 'Fax Cover Page Message',
      examples: ['Please find the attached documents.'],
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'Fax Title', examples: ['Fax Title'] })
    .exactOptional(),
})

export type FaxSendRequest = z.infer<typeof FaxSendRequestSchema>

export const OAuthTokenGenerateRequestSchema = z.object({
  client_id: z.string().meta({ description: 'The client id of the app requesting authorization.' }),
  client_secret: z.string().meta({ description: 'The secret token of your app.' }),
  code: z
    .string()
    .meta({ description: 'The code passed to your callback when the user granted access.' }),
  grant_type: z
    .string()
    .default('authorization_code')
    .meta({ description: 'When generating a new token use `authorization_code`.' }),
  state: z.string().meta({ description: 'Same as the state you specified earlier.' }),
})

export type OAuthTokenGenerateRequest = z.infer<typeof OAuthTokenGenerateRequestSchema>

export const OAuthTokenRefreshRequestSchema = z.object({
  grant_type: z
    .string()
    .default('refresh_token')
    .meta({ description: 'When refreshing an existing token use `refresh_token`.' }),
  refresh_token: z
    .string()
    .meta({ description: 'The token provided when you got the expired access token.' }),
  client_id: z
    .string()
    .meta({
      description:
        'The client ID for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
    })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({
      description:
        'The client secret for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
    })
    .exactOptional(),
})

export type OAuthTokenRefreshRequest = z.infer<typeof OAuthTokenRefreshRequestSchema>

export const ReportCreateRequestSchema = z.object({
  end_date: z
    .string()
    .meta({ description: 'The (inclusive) end date for the report data in `MM/DD/YYYY` format.' }),
  report_type: z
    .array(z.enum(['user_activity', 'document_status', 'sms_activity', 'fax_usage']))
    .min(1)
    .max(2)
    .meta({
      description:
        'The type(s) of the report you are requesting. Allowed values are `user_activity` and `document_status`. User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
    }),
  start_date: z
    .string()
    .meta({
      description: 'The (inclusive) start date for the report data in `MM/DD/YYYY` format.',
    }),
})

export type ReportCreateRequest = z.infer<typeof ReportCreateRequestSchema>

export const SubBulkSignerListCustomFieldSchema = z.object({
  name: z
    .string()
    .meta({ description: "The name of the custom field. Must be the field's `name` or `api_id`." }),
  value: z.string().meta({ description: 'The value of the custom field.' }),
})

export type SubBulkSignerListCustomField = z.infer<typeof SubBulkSignerListCustomFieldSchema>

export const SubSignatureRequestTemplateSignerSchema = z.object({
  role: z
    .string()
    .meta({
      description: "Must match an existing role in chosen Template(s). It's case-sensitive.",
    }),
  name: z.string().meta({ description: 'The name of the signer.' }),
  email_address: z.email().meta({ description: 'The email address of the signer.' }),
  pin: z
    .string()
    .min(4)
    .max(12)
    .meta({
      description:
        "The 4- to 12-character access code that will secure this signer's signature page.",
    })
    .exactOptional(),
  sms_phone_number: z
    .string()
    .meta({
      description:
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
    })
    .exactOptional(),
  sms_phone_number_type: z
    .enum(['authentication', 'delivery'])
    .meta({
      description:
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
    })
    .exactOptional(),
})

export type SubSignatureRequestTemplateSigner = z.infer<
  typeof SubSignatureRequestTemplateSignerSchema
>

export const SubBulkSignerListSchema = z.object({
  custom_fields: z
    .array(SubBulkSignerListCustomFieldSchema)
    .meta({ description: 'An array of custom field values.' })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestTemplateSignerSchema)
    .meta({
      description:
        'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
})

export type SubBulkSignerList = z.infer<typeof SubBulkSignerListSchema>

export const SubCCSchema = z.object({
  role: z
    .string()
    .meta({
      description:
        'Must match an existing CC role in chosen Template(s). Multiple CC recipients cannot share the same CC role.',
    }),
  email_address: z.email().meta({ description: 'The email address of the CC recipient.' }),
})

export type SubCC = z.infer<typeof SubCCSchema>

export const SubCustomFieldSchema = z
  .object({
    editor: z
      .string()
      .meta({
        description:
          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
      }),
    required: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
  })

export type SubCustomField = z.infer<typeof SubCustomFieldSchema>

export const SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema = z.object({
  template_ids: z
    .array(z.string())
    .meta({
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
  signer_file: z
    .file()
    .meta({
      description:
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
    })
    .exactOptional(),
  signer_list: z
    .array(SubBulkSignerListSchema)
    .meta({
      description:
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    })
    .exactOptional(),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  ccs: z
    .array(SubCCSchema)
    .meta({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signing_redirect_url: z
    .string()
    .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
    .exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestBulkCreateEmbeddedWithTemplateRequest = z.infer<
  typeof SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestBulkSendWithTemplateRequestSchema = z.object({
  template_ids: z
    .array(z.string())
    .meta({
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
  signer_file: z
    .file()
    .meta({
      description:
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
    })
    .exactOptional(),
  signer_list: z
    .array(SubBulkSignerListSchema)
    .meta({
      description:
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    })
    .exactOptional(),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  ccs: z
    .array(SubCCSchema)
    .meta({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    })
    .exactOptional(),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signing_redirect_url: z
    .string()
    .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
    .exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestBulkSendWithTemplateRequest = z.infer<
  typeof SignatureRequestBulkSendWithTemplateRequestSchema
>

export const SubSignatureRequestSignerSchema = z.object({
  name: z.string().meta({ description: 'The name of the signer.' }),
  email_address: z.email().meta({ description: 'The email address of the signer.' }),
  order: z
    .int()
    .nullable()
    .meta({ description: 'The order the signer is required to sign in.' })
    .exactOptional(),
  pin: z
    .string()
    .min(4)
    .max(12)
    .meta({
      description:
        "The 4- to 12-character access code that will secure this signer's signature page.",
    })
    .exactOptional(),
  sms_phone_number: z
    .string()
    .meta({
      description:
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
    })
    .exactOptional(),
  sms_phone_number_type: z
    .enum(['authentication', 'delivery'])
    .meta({
      description:
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
    })
    .exactOptional(),
})

export type SubSignatureRequestSigner = z.infer<typeof SubSignatureRequestSignerSchema>

export const SubSignatureRequestGroupedSignersSchema = z.object({
  group: z.string().meta({ description: 'The name of the group.' }),
  order: z
    .int()
    .nullable()
    .meta({
      description:
        'The order the group is required to sign in. Use this instead of Signer-level `order`.',
    })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestSignerSchema)
    .meta({
      description:
        'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
    }),
})

export type SubSignatureRequestGroupedSigners = z.infer<
  typeof SubSignatureRequestGroupedSignersSchema
>

export const SubAttachmentSchema = z.object({
  instructions: z
    .string()
    .meta({ description: 'The instructions for uploading the attachment.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of attachment.' }),
  required: z
    .boolean()
    .default(false)
    .meta({ description: 'Determines if the attachment must be uploaded.' })
    .exactOptional(),
  signer_index: z
    .int()
    .meta({
      description:
        "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
    }),
})

export type SubAttachment = z.infer<typeof SubAttachmentSchema>

export const SubFieldOptionsSchema = z
  .object({
    date_format: z
      .enum([
        'MM / DD / YYYY',
        'MM - DD - YYYY',
        'DD / MM / YYYY',
        'DD - MM - YYYY',
        'YYYY / MM / DD',
        'YYYY - MM - DD',
      ])
      .meta({
        description:
          'Allows requester to specify the date format (see list of allowed [formats](/api/reference/constants/#date-formats))\n\n**NOTE:** Only available for Premium and higher.',
      }),
  })
  .meta({
    description: 'This allows the requester to specify field options for a signature request.',
  })

export type SubFieldOptions = z.infer<typeof SubFieldOptionsSchema>

export const SubFormFieldGroupSchema = z.object({
  group_id: z
    .string()
    .meta({
      description:
        'ID of group. Use this to reference a specific group from the `group` value in `form_fields_per_document`.',
    }),
  group_label: z.string().meta({ description: 'Name of the group' }),
  requirement: z
    .string()
    .meta({
      description:
        'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
    }),
})

export type SubFormFieldGroup = z.infer<typeof SubFormFieldGroupSchema>

export const SubFormFieldRuleTriggerSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
    }),
  operator: z
    .enum(['any', 'is', 'match', 'none', 'not'])
    .meta({
      description:
        'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
    }),
  value: z
    .string()
    .meta({
      description:
        '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
    })
    .exactOptional(),
  values: z
    .array(z.string())
    .meta({
      description:
        '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
    })
    .exactOptional(),
})

export type SubFormFieldRuleTrigger = z.infer<typeof SubFormFieldRuleTriggerSchema>

export const SubFormFieldRuleActionSchema = z.object({
  field_id: z
    .string()
    .meta({
      description:
        '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
    })
    .exactOptional(),
  group_id: z
    .string()
    .meta({
      description:
        '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .meta({
      description: '`true` to hide the target field when rule is satisfied, otherwise `false`.',
    }),
  type: z.enum(['change-field-visibility', 'change-group-visibility']),
})

export type SubFormFieldRuleAction = z.infer<typeof SubFormFieldRuleActionSchema>

export const SubFormFieldRuleSchema = z.object({
  id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
  trigger_operator: z
    .string()
    .default('AND')
    .meta({
      description: 'Currently only `AND` is supported. Support for `OR` is being worked on.',
    }),
  triggers: z
    .array(SubFormFieldRuleTriggerSchema)
    .length(1)
    .meta({
      description:
        'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
    }),
  actions: z
    .array(SubFormFieldRuleActionSchema)
    .min(1)
    .meta({
      description:
        'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
    }),
})

export type SubFormFieldRule = z.infer<typeof SubFormFieldRuleSchema>

export const SubFormFieldsPerDocumentBaseSchema = z
  .object({
    document_index: z
      .int()
      .meta({
        description:
          'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
      }),
    api_id: z
      .string()
      .meta({
        description:
          'An identifier for the field that is unique across all documents in the request.',
      }),
    height: z.int().meta({ description: 'Size of the field in pixels.' }),
    name: z.string().meta({ description: 'Display name for the field.' }).exactOptional(),
    page: z
      .int()
      .nullable()
      .meta({
        description:
          'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
      })
      .exactOptional(),
    required: z.boolean().meta({ description: 'Whether this field is required.' }),
    signer: z
      .string()
      .meta({
        description:
          'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
      }),
    type: z.string(),
    width: z.int().meta({ description: 'Size of the field in pixels.' }),
    x: z.int().meta({ description: 'Location coordinates of the field in pixels.' }),
    y: z.int().meta({ description: 'Location coordinates of the field in pixels.' }),
  })
  .meta({
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  })

export type SubFormFieldsPerDocumentBase = z.infer<typeof SubFormFieldsPerDocumentBaseSchema>

export const SubSigningOptionsSchema = z
  .object({
    default_type: z
      .enum(['draw', 'phone', 'type', 'upload'])
      .meta({ description: 'The default type shown (limited to the listed types)' }),
    draw: z
      .boolean()
      .default(false)
      .meta({ description: 'Allows drawing the signature' })
      .exactOptional(),
    phone: z
      .boolean()
      .default(false)
      .meta({ description: 'Allows using a smartphone to email the signature' })
      .exactOptional(),
    type: z
      .boolean()
      .default(false)
      .meta({ description: 'Allows typing the signature' })
      .exactOptional(),
    upload: z
      .boolean()
      .default(false)
      .meta({ description: 'Allows uploading the signature' })
      .exactOptional(),
    force_advanced_signature_details: z
      .boolean()
      .default(false)
      .meta({ description: 'Turning on advanced signature details for the signature request' })
      .exactOptional(),
  })
  .meta({
    description:
      'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
  })

export type SubSigningOptions = z.infer<typeof SubSigningOptionsSchema>

export const SignatureRequestCreateEmbeddedRequestSchema = z.object({
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestSignerSchema)
    .meta({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  grouped_signers: z
    .array(SubSignatureRequestGroupedSignersSchema)
    .meta({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  allow_reassign: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
    })
    .exactOptional(),
  attachments: z
    .array(SubAttachmentSchema)
    .meta({ description: 'A list describing the attachments' })
    .exactOptional(),
  cc_email_addresses: z
    .array(z.email())
    .meta({ description: 'The email addresses that should be CCed.' })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    })
    .exactOptional(),
  field_options: SubFieldOptionsSchema.exactOptional(),
  form_field_groups: z
    .array(SubFormFieldGroupSchema)
    .meta({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    })
    .exactOptional(),
  form_field_rules: z
    .array(SubFormFieldRuleSchema)
    .meta({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    })
    .exactOptional(),
  form_fields_per_document: z
    .array(SubFormFieldsPerDocumentBaseSchema)
    .meta({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    })
    .exactOptional(),
  hide_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signing_options: SubSigningOptionsSchema.exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  use_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    })
    .exactOptional(),
  ignore_text_tags_extraction_errors: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    })
    .exactOptional(),
  populate_auto_fill_fields: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    })
    .exactOptional(),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestCreateEmbeddedRequest = z.infer<
  typeof SignatureRequestCreateEmbeddedRequestSchema
>

export const SignatureRequestCreateEmbeddedWithTemplateRequestSchema = z.object({
  template_ids: z
    .array(z.string())
    .meta({
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  ccs: z
    .array(SubCCSchema)
    .meta({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    })
    .exactOptional(),
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestTemplateSignerSchema)
    .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
  signing_options: SubSigningOptionsSchema.exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  populate_auto_fill_fields: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    })
    .exactOptional(),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestCreateEmbeddedWithTemplateRequest = z.infer<
  typeof SignatureRequestCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditRequestSchema = z.object({
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestSignerSchema)
    .meta({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  grouped_signers: z
    .array(SubSignatureRequestGroupedSignersSchema)
    .meta({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  allow_reassign: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    })
    .exactOptional(),
  attachments: z
    .array(SubAttachmentSchema)
    .meta({ description: 'A list describing the attachments' })
    .exactOptional(),
  cc_email_addresses: z
    .array(z.email())
    .meta({ description: 'The email addresses that should be CCed.' })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    })
    .exactOptional(),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    })
    .exactOptional(),
  field_options: SubFieldOptionsSchema.exactOptional(),
  form_field_groups: z
    .array(SubFormFieldGroupSchema)
    .meta({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    })
    .exactOptional(),
  form_field_rules: z
    .array(SubFormFieldRuleSchema)
    .meta({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    })
    .exactOptional(),
  form_fields_per_document: z
    .array(SubFormFieldsPerDocumentBaseSchema)
    .meta({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    })
    .exactOptional(),
  hide_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    })
    .exactOptional(),
  is_eid: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signing_options: SubSigningOptionsSchema.exactOptional(),
  signing_redirect_url: z
    .string()
    .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
    .exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  use_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    })
    .exactOptional(),
  ignore_text_tags_extraction_errors: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    })
    .exactOptional(),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestEditRequest = z.infer<typeof SignatureRequestEditRequestSchema>

export const SignatureRequestEditEmbeddedRequestSchema = z.object({
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestSignerSchema)
    .meta({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  grouped_signers: z
    .array(SubSignatureRequestGroupedSignersSchema)
    .meta({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  allow_reassign: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
    })
    .exactOptional(),
  attachments: z
    .array(SubAttachmentSchema)
    .meta({ description: 'A list describing the attachments' })
    .exactOptional(),
  cc_email_addresses: z
    .array(z.email())
    .meta({ description: 'The email addresses that should be CCed.' })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    })
    .exactOptional(),
  field_options: SubFieldOptionsSchema.exactOptional(),
  form_field_groups: z
    .array(SubFormFieldGroupSchema)
    .meta({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    })
    .exactOptional(),
  form_field_rules: z
    .array(SubFormFieldRuleSchema)
    .meta({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    })
    .exactOptional(),
  form_fields_per_document: z
    .array(SubFormFieldsPerDocumentBaseSchema)
    .meta({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    })
    .exactOptional(),
  hide_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signing_options: SubSigningOptionsSchema.exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  use_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    })
    .exactOptional(),
  ignore_text_tags_extraction_errors: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    })
    .exactOptional(),
  populate_auto_fill_fields: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    })
    .exactOptional(),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestEditEmbeddedRequest = z.infer<
  typeof SignatureRequestEditEmbeddedRequestSchema
>

export const SignatureRequestEditEmbeddedWithTemplateRequestSchema = z.object({
  template_ids: z
    .array(z.string())
    .meta({
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  ccs: z
    .array(SubCCSchema)
    .meta({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    })
    .exactOptional(),
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestTemplateSignerSchema)
    .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
  signing_options: SubSigningOptionsSchema.exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  populate_auto_fill_fields: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    })
    .exactOptional(),
})

export type SignatureRequestEditEmbeddedWithTemplateRequest = z.infer<
  typeof SignatureRequestEditEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditWithTemplateRequestSchema = z
  .object({
    template_ids: z
      .array(z.string())
      .meta({
        description:
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      }),
    allow_decline: z
      .boolean()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    ccs: z
      .array(SubCCSchema)
      .meta({
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      })
      .exactOptional(),
    custom_fields: z
      .array(SubCustomFieldSchema)
      .meta({
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      })
      .exactOptional(),
    files: z
      .array(z.file())
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .array(z.string())
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    is_eid: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signers: z
      .array(SubSignatureRequestTemplateSignerSchema)
      .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
    signing_options: SubSigningOptionsSchema.exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type SignatureRequestEditWithTemplateRequest = z.infer<
  typeof SignatureRequestEditWithTemplateRequestSchema
>

export const SignatureRequestRemindRequestSchema = z.object({
  email_address: z
    .email()
    .meta({ description: 'The email address of the signer to send a reminder to.' }),
  name: z
    .string()
    .meta({
      description:
        'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
    })
    .exactOptional(),
})

export type SignatureRequestRemindRequest = z.infer<typeof SignatureRequestRemindRequestSchema>

export const SignatureRequestSendRequestSchema = z.object({
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  signers: z
    .array(SubSignatureRequestSignerSchema)
    .meta({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  grouped_signers: z
    .array(SubSignatureRequestGroupedSignersSchema)
    .meta({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    })
    .exactOptional(),
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  allow_reassign: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    })
    .exactOptional(),
  attachments: z
    .array(SubAttachmentSchema)
    .meta({ description: 'A list describing the attachments' })
    .exactOptional(),
  cc_email_addresses: z
    .array(z.email())
    .meta({ description: 'The email addresses that should be CCed.' })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    })
    .exactOptional(),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    })
    .exactOptional(),
  field_options: SubFieldOptionsSchema.exactOptional(),
  form_field_groups: z
    .array(SubFormFieldGroupSchema)
    .meta({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    })
    .exactOptional(),
  form_field_rules: z
    .array(SubFormFieldRuleSchema)
    .meta({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    })
    .exactOptional(),
  form_fields_per_document: z
    .array(SubFormFieldsPerDocumentBaseSchema)
    .meta({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    })
    .exactOptional(),
  hide_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    })
    .exactOptional(),
  is_eid: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signing_options: SubSigningOptionsSchema.exactOptional(),
  signing_redirect_url: z
    .string()
    .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
    .exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  use_text_tags: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    })
    .exactOptional(),
  ignore_text_tags_extraction_errors: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    })
    .exactOptional(),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestSendRequest = z.infer<typeof SignatureRequestSendRequestSchema>

export const SignatureRequestSendWithTemplateRequestSchema = z
  .object({
    template_ids: z
      .array(z.string())
      .meta({
        description:
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      }),
    allow_decline: z
      .boolean()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    ccs: z
      .array(SubCCSchema)
      .meta({
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      })
      .exactOptional(),
    custom_fields: z
      .array(SubCustomFieldSchema)
      .meta({
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      })
      .exactOptional(),
    files: z
      .array(z.file())
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .array(z.string())
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    is_eid: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signers: z
      .array(SubSignatureRequestTemplateSignerSchema)
      .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
    signing_options: SubSigningOptionsSchema.exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    expires_at: z
      .int()
      .nullable()
      .meta({
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type SignatureRequestSendWithTemplateRequest = z.infer<
  typeof SignatureRequestSendWithTemplateRequestSchema
>

export const SignatureRequestUpdateRequestSchema = z.object({
  email_address: z
    .email()
    .meta({
      description:
        'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
    })
    .exactOptional(),
  signature_id: z.string().meta({ description: 'The signature ID for the recipient.' }),
  expires_at: z
    .int()
    .nullable()
    .meta({
      description:
        'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    })
    .exactOptional(),
})

export type SignatureRequestUpdateRequest = z.infer<typeof SignatureRequestUpdateRequestSchema>

export const DataResidencySchema = z
  .enum(['us', 'eu', 'au', 'jp', 'uk', 'ca'])
  .meta({ description: "Region where the team's documents are stored at rest." })

export type DataResidency = z.infer<typeof DataResidencySchema>

export const SubFormFieldsPerDocumentCheckboxSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('checkbox')
        .meta({
          description: 'A yes/no checkbox. Use the `SubFormFieldsPerDocumentCheckbox` class.',
        }),
      group: z
        .string()
        .meta({ description: 'String referencing group defined in `form_field_groups` parameter.' })
        .exactOptional(),
      is_checked: z
        .boolean()
        .meta({
          description: '`true` for checking the checkbox field by default, otherwise `false`.',
        }),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentCheckbox = z.infer<
  typeof SubFormFieldsPerDocumentCheckboxSchema
>

export const SubFormFieldsPerDocumentCheckboxMergeSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('checkbox-merge')
        .meta({
          description:
            'A checkbox field that has default value set using pre-filled data. Use the `SubFormFieldsPerDocumentCheckboxMerge` class.',
        }),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentCheckboxMerge = z.infer<
  typeof SubFormFieldsPerDocumentCheckboxMergeSchema
>

export const SubFormFieldsPerDocumentDateSignedSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('date_signed')
        .meta({ description: 'A date. Use the `SubFormFieldsPerDocumentDateSigned` class.' }),
      font_family: z
        .enum([
          'helvetica',
          'arial',
          'courier',
          'calibri',
          'cambria',
          'georgia',
          'times',
          'trebuchet',
          'verdana',
          'roboto',
          'robotoMono',
          'notoSans',
          'notoSerif',
          'notoCJK-JP-Regular',
          'notoHebrew-Regular',
          'notoSanThaiMerged',
        ])
        .meta({ description: 'Font family for the field.' })
        .exactOptional(),
      font_size: z
        .int()
        .default(12)
        .meta({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentDateSigned = z.infer<
  typeof SubFormFieldsPerDocumentDateSignedSchema
>

export const SubFormFieldsPerDocumentDropdownSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('dropdown')
        .meta({
          description:
            'An input field for dropdowns. Use the `SubFormFieldsPerDocumentDropdown` class.',
        }),
      options: z
        .array(z.string())
        .min(1)
        .meta({ description: 'Array of string values representing dropdown values.' }),
      content: z
        .string()
        .meta({ description: 'Selected value in `options` array. Value must exist in array.' })
        .exactOptional(),
      font_family: z
        .enum([
          'helvetica',
          'arial',
          'courier',
          'calibri',
          'cambria',
          'georgia',
          'times',
          'trebuchet',
          'verdana',
          'roboto',
          'robotoMono',
          'notoSans',
          'notoSerif',
          'notoCJK-JP-Regular',
          'notoHebrew-Regular',
          'notoSanThaiMerged',
        ])
        .meta({ description: 'Font family for the field.' })
        .exactOptional(),
      font_size: z
        .int()
        .default(12)
        .meta({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentDropdown = z.infer<
  typeof SubFormFieldsPerDocumentDropdownSchema
>

export const SubFormFieldsPerDocumentHyperlinkSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('hyperlink')
        .meta({
          description: 'A hyperlink field. Use the `SubFormFieldsPerDocumentHyperlink` class.',
        }),
      content: z.string().meta({ description: 'Link Text.' }),
      content_url: z.string().meta({ description: 'Link URL.' }),
      font_family: z
        .enum([
          'helvetica',
          'arial',
          'courier',
          'calibri',
          'cambria',
          'georgia',
          'times',
          'trebuchet',
          'verdana',
          'roboto',
          'robotoMono',
          'notoSans',
          'notoSerif',
          'notoCJK-JP-Regular',
          'notoHebrew-Regular',
          'notoSanThaiMerged',
        ])
        .meta({ description: 'Font family for the field.' })
        .exactOptional(),
      font_size: z
        .int()
        .default(12)
        .meta({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentHyperlink = z.infer<
  typeof SubFormFieldsPerDocumentHyperlinkSchema
>

export const SubFormFieldsPerDocumentInitialsSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('initials')
        .meta({
          description:
            'An input field for initials. Use the `SubFormFieldsPerDocumentInitials` class.',
        }),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentInitials = z.infer<
  typeof SubFormFieldsPerDocumentInitialsSchema
>

export const SubFormFieldsPerDocumentRadioSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('radio')
        .meta({
          description: 'An input field for radios. Use the `SubFormFieldsPerDocumentRadio` class.',
        }),
      group: z
        .string()
        .meta({
          description: 'String referencing group defined in `form_field_groups` parameter.',
        }),
      is_checked: z
        .boolean()
        .meta({
          description:
            '`true` for checking the radio field by default, otherwise `false`. Only one radio field per group can be `true`.',
        }),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentRadio = z.infer<typeof SubFormFieldsPerDocumentRadioSchema>

export const SubFormFieldsPerDocumentSignatureSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('signature')
        .meta({
          description:
            'A signature input field. Use the `SubFormFieldsPerDocumentSignature` class.',
        }),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentSignature = z.infer<
  typeof SubFormFieldsPerDocumentSignatureSchema
>

export const SubFormFieldsPerDocumentTextSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z
      .looseObject({
        type: z
          .string()
          .default('text')
          .meta({
            description: 'A text input field. Use the `SubFormFieldsPerDocumentText` class.',
          }),
        placeholder: z
          .string()
          .meta({ description: 'Placeholder value for text field.' })
          .exactOptional(),
        auto_fill_type: z
          .string()
          .meta({
            description:
              'Auto fill type for populating fields automatically. Check out the list of [auto fill types](/api/reference/constants/#auto-fill-types) to learn more about the possible values.',
          })
          .exactOptional(),
        link_id: z
          .string()
          .meta({
            description:
              'Link two or more text fields. Enter data into one linked text field, which automatically fill all other linked text fields.',
          })
          .exactOptional(),
        masked: z
          .boolean()
          .meta({
            description:
              'Masks entered data. For more information see [Masking sensitive information](https://faq.hellosign.com/hc/en-us/articles/360040742811-Masking-sensitive-information). `true` for masking the data in a text field, otherwise `false`.',
          })
          .exactOptional(),
        validation_type: z
          .enum([
            'numbers_only',
            'letters_only',
            'phone_number',
            'bank_routing_number',
            'bank_account_number',
            'email_address',
            'zip_code',
            'social_security_number',
            'employer_identification_number',
            'custom_regex',
          ])
          .meta({
            description:
              'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.\n\n**NOTE:** When using `custom_regex` you are required to pass a second parameter `validation_custom_regex` and you can optionally provide `validation_custom_regex_format_label` for the error message the user will see in case of an invalid value.',
          })
          .exactOptional(),
        validation_custom_regex: z.string().exactOptional(),
        validation_custom_regex_format_label: z.string().exactOptional(),
        content: z
          .string()
          .meta({ description: 'Content of a `me_now` text field' })
          .exactOptional(),
        font_family: z
          .enum([
            'helvetica',
            'arial',
            'courier',
            'calibri',
            'cambria',
            'georgia',
            'times',
            'trebuchet',
            'verdana',
            'roboto',
            'robotoMono',
            'notoSans',
            'notoSerif',
            'notoCJK-JP-Regular',
            'notoHebrew-Regular',
            'notoSanThaiMerged',
          ])
          .meta({ description: 'Font family for the field.' })
          .exactOptional(),
        font_size: z
          .int()
          .default(12)
          .meta({
            description:
              'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          })
          .exactOptional(),
      })
      .refine((val) => ['options'].every((key) => key in val)),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentText = z.infer<typeof SubFormFieldsPerDocumentTextSchema>

export const SubFormFieldsPerDocumentTextMergeSchema = z
  .intersection(
    SubFormFieldsPerDocumentBaseSchema,
    z.object({
      type: z
        .string()
        .default('text-merge')
        .meta({
          description:
            'A text field that has default text set using pre-filled data. Use the `SubFormFieldsPerDocumentTextMerge` class.',
        }),
      font_family: z
        .enum([
          'helvetica',
          'arial',
          'courier',
          'calibri',
          'cambria',
          'georgia',
          'times',
          'trebuchet',
          'verdana',
          'roboto',
          'robotoMono',
          'notoSans',
          'notoSerif',
          'notoCJK-JP-Regular',
          'notoHebrew-Regular',
          'notoSanThaiMerged',
        ])
        .meta({ description: 'Font family for the field.' })
        .exactOptional(),
      font_size: z
        .int()
        .default(12)
        .meta({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })

export type SubFormFieldsPerDocumentTextMerge = z.infer<
  typeof SubFormFieldsPerDocumentTextMergeSchema
>

export const SubFormFieldsPerDocumentTypeEnumSchema = z.enum([
  'checkbox',
  'checkbox-merge',
  'date_signed',
  'dropdown',
  'hyperlink',
  'initials',
  'signature',
  'radio',
  'text',
  'text-merge',
])

export type SubFormFieldsPerDocumentTypeEnum = z.infer<
  typeof SubFormFieldsPerDocumentTypeEnumSchema
>

export const SubFormFieldsPerDocumentFontEnumSchema = z.enum([
  'helvetica',
  'arial',
  'courier',
  'calibri',
  'cambria',
  'georgia',
  'times',
  'trebuchet',
  'verdana',
  'roboto',
  'robotoMono',
  'notoSans',
  'notoSerif',
  'notoCJK-JP-Regular',
  'notoHebrew-Regular',
  'notoSanThaiMerged',
])

export type SubFormFieldsPerDocumentFontEnum = z.infer<
  typeof SubFormFieldsPerDocumentFontEnumSchema
>

export const NotifyCCRecipientEventSchema = z
  .enum(['send', 'complete', 'view', 'decline', 'delegate'])
  .meta({ description: 'An event for which CC recipients can receive notifications.' })

export type NotifyCCRecipientEvent = z.infer<typeof NotifyCCRecipientEventSchema>

export const SubUnclaimedDraftSignerSchema = z.object({
  email_address: z.email().meta({ description: 'The email address of the signer.' }),
  name: z.string().meta({ description: 'The name of the signer.' }),
  order: z
    .int()
    .nullable()
    .meta({ description: 'The order the signer is required to sign in.' })
    .exactOptional(),
})

export type SubUnclaimedDraftSigner = z.infer<typeof SubUnclaimedDraftSignerSchema>

export const SubUnclaimedDraftTemplateSignerSchema = z.object({
  role: z.string().meta({ description: 'Must match an existing role in chosen Template(s).' }),
  name: z.string().meta({ description: 'The name of the signer filling the role of `role`.' }),
  email_address: z
    .email()
    .meta({ description: 'The email address of the signer filling the role of `role`.' }),
})

export type SubUnclaimedDraftTemplateSigner = z.infer<typeof SubUnclaimedDraftTemplateSignerSchema>

export const SubTemplateRoleSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The role name of the signer that will be displayed when the template is used to create a signature request.',
    })
    .exactOptional(),
  order: z
    .int()
    .nullable()
    .meta({ description: 'The order in which this signer role is required to sign.' })
    .exactOptional(),
})

export type SubTemplateRole = z.infer<typeof SubTemplateRoleSchema>

export const TeamSettingLockSchema = z
  .enum(['organization_admins', 'team_admins', 'members'])
  .meta({
    description:
      'Who can change a locked team setting. Every property in `lock` accepts these values. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value.',
  })

export type TeamSettingLock = z.infer<typeof TeamSettingLockSchema>

export const TeamAddMemberRequestSchema = z.object({
  account_id: z
    .string()
    .meta({
      description:
        '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
    })
    .exactOptional(),
  email_address: z
    .email()
    .meta({
      description:
        '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
    })
    .exactOptional(),
  role: z
    .enum(['Member', 'Developer', 'Team Manager', 'Admin'])
    .meta({
      description:
        'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
    })
    .exactOptional(),
})

export type TeamAddMemberRequest = z.infer<typeof TeamAddMemberRequestSchema>

export const TeamCreateRequestSchema = z.object({
  name: z
    .string()
    .default('Untitled Team')
    .meta({ description: 'The name of your Team.' })
    .exactOptional(),
  parent_team_id: z
    .string()
    .meta({
      description:
        'Id of an existing team to create this team under. Omit it to create a root team. Creating a subteam requires an organization admin.',
      examples: ['4fea99bfcf2b26bfccf6cea3e127fb8bb74d8d9c'],
    })
    .exactOptional(),
})

export type TeamCreateRequest = z.infer<typeof TeamCreateRequestSchema>

export const TeamRemoveMemberRequestSchema = z.object({
  account_id: z
    .string()
    .meta({
      description:
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nAccount id to remove from your Team.',
    })
    .exactOptional(),
  email_address: z
    .email()
    .meta({
      description:
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nEmail address of the Account to remove from your Team.',
    })
    .exactOptional(),
  new_owner_email_address: z
    .email()
    .meta({
      description:
        'The email address of an Account on this Team to receive all documents, templates, and API apps (if applicable) from the removed Account. If not provided, and on an Enterprise plan, this data will remain with the removed Account.\n\n**NOTE:** Only available for Enterprise plans.',
    })
    .exactOptional(),
  new_team_id: z.string().meta({ description: 'Id of the new Team.' }).exactOptional(),
  new_role: z
    .enum(['Member', 'Developer', 'Team Manager', 'Admin'])
    .meta({
      description:
        'A new role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `new_team_id` is provided.',
    })
    .exactOptional(),
})

export type TeamRemoveMemberRequest = z.infer<typeof TeamRemoveMemberRequestSchema>

export const TeamSettingsUpdateRequestSchema = z
  .strictObject({
    set: z
      .looseObject({
        company: z
          .string()
          .meta({ description: 'Company name associated with this account or team.' })
          .exactOptional(),
        custom_signing_redirect_enabled: z
          .boolean()
          .meta({
            description:
              'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
          })
          .exactOptional(),
        custom_signing_redirect_url: z
          .string()
          .meta({
            description:
              'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
          })
          .exactOptional(),
        custom_tagline: z
          .string()
          .meta({ description: 'Company tagline shown with the account or team branding.' })
          .exactOptional(),
        date_format: DateFormatSchema.meta({
          description:
            'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
        }).exactOptional(),
        is_signature_reminders_enabled: z
          .boolean()
          .meta({
            description:
              'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
          })
          .exactOptional(),
        request_email_from: z
          .string()
          .meta({
            description:
              "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
          })
          .exactOptional(),
        request_email_signature: z
          .string()
          .meta({ description: 'Text appended to the end of signature request emails.' })
          .exactOptional(),
        required_signature_types: z
          .array(RequiredSignatureTypeSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Signature creation methods a signer is allowed to use.' })
          .exactOptional(),
        should_enable_tamper_proof: z
          .boolean()
          .meta({
            description: 'Whether a tamper-proof seal is applied to sent signature requests.',
          })
          .exactOptional(),
        should_include_distinct_pdfs: z
          .boolean()
          .meta({
            description:
              'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
          })
          .exactOptional(),
        should_offer_signer_access_code: z
          .boolean()
          .meta({
            description:
              'Whether senders can require a custom access code before a signer can open a document.',
          })
          .exactOptional(),
        should_offer_signer_sms_authentication: z
          .boolean()
          .meta({
            description:
              'Whether senders can require a text-message verification code before a signer can open a document.',
          })
          .exactOptional(),
        should_remove_document_id: z
          .boolean()
          .meta({
            description: 'Whether the document ID is removed from all pages of sent documents.',
          })
          .exactOptional(),
        data_residency: DataResidencySchema.meta({
          description: "Region where the team's documents are stored at rest.",
        }).exactOptional(),
        allow_team_delete_document_for_everyone: z
          .boolean()
          .meta({
            description:
              'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
          })
          .exactOptional(),
        allow_team_download_csv: z
          .boolean()
          .meta({
            description:
              'Whether the sender, in addition to admins, can download document data as a CSV.',
          })
          .exactOptional(),
        lock_team_template_creation: z
          .boolean()
          .meta({
            description:
              'When enabled, only admins can create and edit templates and template links.',
          })
          .exactOptional(),
        lock_team_template_gallery: z
          .boolean()
          .meta({
            description: 'When enabled, only admins can access and use the template gallery.',
          })
          .exactOptional(),
        self_sign_message: z
          .string()
          .meta({
            description:
              'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
          })
          .exactOptional(),
        self_sign_title: z
          .string()
          .meta({
            description:
              'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
          })
          .exactOptional(),
        signature_request_message: z
          .string()
          .meta({
            description:
              'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
          })
          .exactOptional(),
        signature_request_title: z
          .string()
          .meta({
            description:
              'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
          })
          .exactOptional(),
        multifactor_auth_app: z
          .boolean()
          .meta({
            description:
              'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
          })
          .exactOptional(),
        multifactor_auth_sms: z
          .boolean()
          .meta({
            description:
              'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
          })
          .exactOptional(),
        qualified_esignature_enabled: z
          .boolean()
          .meta({
            description: 'Whether qualified electronic signatures are enabled for the team.',
          })
          .exactOptional(),
        sms_signature_delivery: z
          .boolean()
          .meta({ description: 'Whether signature requests can be delivered by SMS.' })
          .exactOptional(),
        nom151_enabled: z
          .boolean()
          .meta({ description: 'Whether NOM-151 compliance is enabled for the team.' })
          .exactOptional(),
        should_enable_in_person_signing: z
          .boolean()
          .meta({ description: 'Whether in-person signing is enabled for the team.' })
          .exactOptional(),
        everyone_has_signed_email: z
          .string()
          .meta({ description: 'Email address notified when everyone has signed.' })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: "The team's time zone identifier." })
          .exactOptional(),
        notify_cc_recipients_setting: z
          .array(NotifyCCRecipientEventSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Events for which CC recipients receive notifications.' })
          .exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            [
              'company',
              'custom_signing_redirect_enabled',
              'custom_signing_redirect_url',
              'custom_tagline',
              'date_format',
              'is_signature_reminders_enabled',
              'request_email_from',
              'request_email_signature',
              'required_signature_types',
              'should_enable_tamper_proof',
              'should_include_distinct_pdfs',
              'should_offer_signer_access_code',
              'should_offer_signer_sms_authentication',
              'should_remove_document_id',
              'data_residency',
              'allow_team_delete_document_for_everyone',
              'allow_team_download_csv',
              'lock_team_template_creation',
              'lock_team_template_gallery',
              'self_sign_message',
              'self_sign_title',
              'signature_request_message',
              'signature_request_title',
              'multifactor_auth_app',
              'multifactor_auth_sms',
              'qualified_esignature_enabled',
              'sms_signature_delivery',
              'nom151_enabled',
              'should_enable_in_person_signing',
              'everyone_has_signed_email',
              'timezone',
              'notify_cc_recipients_setting',
            ].includes(key) || z.any().safeParse(value).success,
        ),
      )
      .meta({
        description:
          'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
      })
      .exactOptional(),
    lock: z
      .looseObject({
        company: TeamSettingLockSchema.meta({
          description: 'Company name associated with this account or team.',
        }).exactOptional(),
        custom_signing_redirect_enabled: TeamSettingLockSchema.meta({
          description:
            'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
        }).exactOptional(),
        custom_signing_redirect_url: TeamSettingLockSchema.meta({
          description:
            'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
        }).exactOptional(),
        custom_tagline: TeamSettingLockSchema.meta({
          description: 'Company tagline shown with the account or team branding.',
        }).exactOptional(),
        date_format: TeamSettingLockSchema.meta({
          description:
            'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
        }).exactOptional(),
        is_signature_reminders_enabled: TeamSettingLockSchema.meta({
          description:
            'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
        }).exactOptional(),
        request_email_from: TeamSettingLockSchema.meta({
          description:
            "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
        }).exactOptional(),
        request_email_signature: TeamSettingLockSchema.meta({
          description: 'Text appended to the end of signature request emails.',
        }).exactOptional(),
        required_signature_types: TeamSettingLockSchema.meta({
          description: 'Signature creation methods a signer is allowed to use.',
        }).exactOptional(),
        should_enable_tamper_proof: TeamSettingLockSchema.meta({
          description: 'Whether a tamper-proof seal is applied to sent signature requests.',
        }).exactOptional(),
        should_include_distinct_pdfs: TeamSettingLockSchema.meta({
          description:
            'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
        }).exactOptional(),
        should_offer_signer_access_code: TeamSettingLockSchema.meta({
          description:
            'Whether senders can require a custom access code before a signer can open a document.',
        }).exactOptional(),
        should_offer_signer_sms_authentication: TeamSettingLockSchema.meta({
          description:
            'Whether senders can require a text-message verification code before a signer can open a document.',
        }).exactOptional(),
        should_remove_document_id: TeamSettingLockSchema.meta({
          description: 'Whether the document ID is removed from all pages of sent documents.',
        }).exactOptional(),
        data_residency: TeamSettingLockSchema.meta({
          description: "Region where the team's documents are stored at rest.",
        }).exactOptional(),
        allow_team_delete_document_for_everyone: TeamSettingLockSchema.meta({
          description:
            'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
        }).exactOptional(),
        allow_team_download_csv: TeamSettingLockSchema.meta({
          description:
            'Whether the sender, in addition to admins, can download document data as a CSV.',
        }).exactOptional(),
        lock_team_template_creation: TeamSettingLockSchema.meta({
          description:
            'When enabled, only admins can create and edit templates and template links.',
        }).exactOptional(),
        lock_team_template_gallery: TeamSettingLockSchema.meta({
          description: 'When enabled, only admins can access and use the template gallery.',
        }).exactOptional(),
        self_sign_message: TeamSettingLockSchema.meta({
          description:
            'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
        }).exactOptional(),
        self_sign_title: TeamSettingLockSchema.meta({
          description:
            'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
        }).exactOptional(),
        signature_request_message: TeamSettingLockSchema.meta({
          description:
            'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
        }).exactOptional(),
        signature_request_title: TeamSettingLockSchema.meta({
          description:
            'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
        }).exactOptional(),
        multifactor_auth_app: TeamSettingLockSchema.meta({
          description:
            'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
        }).exactOptional(),
        multifactor_auth_sms: TeamSettingLockSchema.meta({
          description:
            'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
        }).exactOptional(),
        qualified_esignature_enabled: TeamSettingLockSchema.meta({
          description: 'Whether qualified electronic signatures are enabled for the team.',
        }).exactOptional(),
        sms_signature_delivery: TeamSettingLockSchema.meta({
          description: 'Whether signature requests can be delivered by SMS.',
        }).exactOptional(),
        nom151_enabled: TeamSettingLockSchema.meta({
          description: 'Whether NOM-151 compliance is enabled for the team.',
        }).exactOptional(),
        should_enable_in_person_signing: TeamSettingLockSchema.meta({
          description: 'Whether in-person signing is enabled for the team.',
        }).exactOptional(),
        everyone_has_signed_email: TeamSettingLockSchema.meta({
          description: 'Email address notified when everyone has signed.',
        }).exactOptional(),
        timezone: TeamSettingLockSchema.meta({
          description: "The team's time zone identifier.",
        }).exactOptional(),
        notify_cc_recipients_setting: TeamSettingLockSchema.meta({
          description: 'Events for which CC recipients receive notifications.',
        }).exactOptional(),
      })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            [
              'company',
              'custom_signing_redirect_enabled',
              'custom_signing_redirect_url',
              'custom_tagline',
              'date_format',
              'is_signature_reminders_enabled',
              'request_email_from',
              'request_email_signature',
              'required_signature_types',
              'should_enable_tamper_proof',
              'should_include_distinct_pdfs',
              'should_offer_signer_access_code',
              'should_offer_signer_sms_authentication',
              'should_remove_document_id',
              'data_residency',
              'allow_team_delete_document_for_everyone',
              'allow_team_download_csv',
              'lock_team_template_creation',
              'lock_team_template_gallery',
              'self_sign_message',
              'self_sign_title',
              'signature_request_message',
              'signature_request_title',
              'multifactor_auth_app',
              'multifactor_auth_sms',
              'qualified_esignature_enabled',
              'sms_signature_delivery',
              'nom151_enabled',
              'should_enable_in_person_signing',
              'everyone_has_signed_email',
              'timezone',
              'notify_cc_recipients_setting',
            ].includes(key) || TeamSettingLockSchema.safeParse(value).success,
        ),
      )
      .meta({
        description:
          'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
      })
      .exactOptional(),
    unset: z
      .array(
        z.enum([
          'company',
          'custom_signing_redirect_enabled',
          'custom_signing_redirect_url',
          'custom_tagline',
          'date_format',
          'is_signature_reminders_enabled',
          'request_email_from',
          'request_email_signature',
          'required_signature_types',
          'should_enable_tamper_proof',
          'should_include_distinct_pdfs',
          'should_offer_signer_access_code',
          'should_offer_signer_sms_authentication',
          'should_remove_document_id',
          'data_residency',
          'allow_team_delete_document_for_everyone',
          'allow_team_download_csv',
          'lock_team_template_creation',
          'lock_team_template_gallery',
          'self_sign_message',
          'self_sign_title',
          'signature_request_message',
          'signature_request_title',
          'multifactor_auth_app',
          'multifactor_auth_sms',
          'qualified_esignature_enabled',
          'sms_signature_delivery',
          'nom151_enabled',
          'should_enable_in_person_signing',
          'everyone_has_signed_email',
          'timezone',
          'notify_cc_recipients_setting',
        ]),
      )
      .meta({
        description:
          'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type TeamSettingsUpdateRequest = z.infer<typeof TeamSettingsUpdateRequestSchema>

export const TeamUpdateRequestSchema = z.object({
  name: z.string().meta({ description: 'The name of your Team.' }).exactOptional(),
})

export type TeamUpdateRequest = z.infer<typeof TeamUpdateRequestSchema>

export const TemplateAddUserRequestSchema = z.object({
  account_id: z
    .string()
    .meta({
      description:
        'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
    })
    .exactOptional(),
  email_address: z
    .email()
    .meta({
      description:
        'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
    })
    .exactOptional(),
  skip_notification: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
    })
    .exactOptional(),
})

export type TemplateAddUserRequest = z.infer<typeof TemplateAddUserRequestSchema>

export const TemplateCreateRequestSchema = z.object({
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  allow_reassign: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    })
    .exactOptional(),
  attachments: z
    .array(SubAttachmentSchema)
    .meta({ description: 'A list describing the attachments' })
    .exactOptional(),
  cc_roles: z
    .array(z.string())
    .meta({
      description:
        'The CC roles that must be assigned when using the template to send a signature request',
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
    })
    .exactOptional(),
  field_options: SubFieldOptionsSchema.exactOptional(),
  form_field_groups: z
    .array(SubFormFieldGroupSchema)
    .meta({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    })
    .exactOptional(),
  form_field_rules: z
    .array(SubFormFieldRuleSchema)
    .meta({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    })
    .exactOptional(),
  form_fields_per_document: z
    .array(SubFormFieldsPerDocumentBaseSchema)
    .meta({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  merge_fields: z
    .array(SubMergeFieldSchema)
    .meta({
      description:
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The default template email message.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  signer_roles: z
    .array(SubTemplateRoleSchema)
    .meta({
      description:
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    }),
  subject: z.string().max(200).meta({ description: 'The template title (alias).' }).exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  use_preexisting_fields: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
    })
    .exactOptional(),
  ignore_text_tags_extraction_errors: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    })
    .exactOptional(),
})

export type TemplateCreateRequest = z.infer<typeof TemplateCreateRequestSchema>

export const TemplateCreateEmbeddedDraftRequestSchema = z.object({
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  allow_ccs: z
    .boolean()
    .default(true)
    .meta({
      description:
        'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
    })
    .exactOptional(),
  allow_reassign: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    })
    .exactOptional(),
  attachments: z
    .array(SubAttachmentSchema)
    .meta({ description: 'A list describing the attachments' })
    .exactOptional(),
  cc_roles: z
    .array(z.string())
    .meta({
      description:
        'The CC roles that must be assigned when using the template to send a signature request',
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
    }),
  editor_options: SubEditorOptionsSchema.exactOptional(),
  field_options: SubFieldOptionsSchema.exactOptional(),
  force_signer_roles: z
    .boolean()
    .default(false)
    .meta({ description: 'Provide users the ability to review/edit the template signer roles.' })
    .exactOptional(),
  force_subject_message: z
    .boolean()
    .default(false)
    .meta({
      description: 'Provide users the ability to review/edit the template subject and message.',
    })
    .exactOptional(),
  form_field_groups: z
    .array(SubFormFieldGroupSchema)
    .meta({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    })
    .exactOptional(),
  form_field_rules: z
    .array(SubFormFieldRuleSchema)
    .meta({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    })
    .exactOptional(),
  form_fields_per_document: z
    .array(SubFormFieldsPerDocumentBaseSchema)
    .meta({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    })
    .exactOptional(),
  merge_fields: z
    .array(SubMergeFieldSchema)
    .meta({
      description:
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The default template email message.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  show_preview: z
    .boolean()
    .default(false)
    .meta({
      description:
        'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
    })
    .exactOptional(),
  show_progress_stepper: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    })
    .exactOptional(),
  signer_roles: z
    .array(SubTemplateRoleSchema)
    .meta({
      description:
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    })
    .exactOptional(),
  skip_me_now: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
    })
    .exactOptional(),
  subject: z.string().max(200).meta({ description: 'The template title (alias).' }).exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  use_preexisting_fields: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
    })
    .exactOptional(),
  ignore_text_tags_extraction_errors: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    })
    .exactOptional(),
})

export type TemplateCreateEmbeddedDraftRequest = z.infer<
  typeof TemplateCreateEmbeddedDraftRequestSchema
>

export const TemplateRemoveUserRequestSchema = z.object({
  account_id: z
    .string()
    .meta({
      description:
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
    })
    .exactOptional(),
  email_address: z
    .email()
    .meta({
      description:
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
    })
    .exactOptional(),
})

export type TemplateRemoveUserRequest = z.infer<typeof TemplateRemoveUserRequestSchema>

export const TemplateUpdateFilesRequestSchema = z.object({
  client_id: z
    .string()
    .meta({ description: "Client id of the app you're using to update this template." })
    .exactOptional(),
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The new default template email message.' })
    .exactOptional(),
  subject: z
    .string()
    .max(100)
    .meta({ description: 'The new default template email subject.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
})

export type TemplateUpdateFilesRequest = z.infer<typeof TemplateUpdateFilesRequestSchema>

export const UnclaimedDraftCreateRequestSchema = z
  .object({
    files: z
      .array(z.file())
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .array(z.string())
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    allow_decline: z
      .boolean()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    attachments: z
      .array(SubAttachmentSchema)
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_email_addresses: z
      .array(z.email())
      .meta({ description: 'The email addresses that should be CCed.' })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      })
      .exactOptional(),
    custom_fields: z
      .array(SubCustomFieldSchema)
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    form_field_groups: z
      .array(SubFormFieldGroupSchema)
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .array(SubFormFieldRuleSchema)
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .array(SubFormFieldsPerDocumentBaseSchema)
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      })
      .exactOptional(),
    hide_text_tags: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    show_progress_stepper: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      })
      .exactOptional(),
    signers: z
      .array(SubUnclaimedDraftSignerSchema)
      .meta({ description: 'Add Signers to your Unclaimed Draft Signature Request.' })
      .exactOptional(),
    signing_options: SubSigningOptionsSchema.exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    subject: z
      .string()
      .max(200)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    type: z
      .enum(['send_document', 'request_signature'])
      .meta({
        description:
          'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
      }),
    use_preexisting_fields: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      })
      .exactOptional(),
    use_text_tags: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
    expires_at: z
      .int()
      .nullable()
      .meta({
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type UnclaimedDraftCreateRequest = z.infer<typeof UnclaimedDraftCreateRequestSchema>

export const UnclaimedDraftCreateEmbeddedRequestSchema = z
  .object({
    files: z
      .array(z.file())
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .array(z.string())
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    allow_ccs: z
      .boolean()
      .default(true)
      .meta({
        description:
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
      })
      .exactOptional(),
    allow_decline: z
      .boolean()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    allow_reassign: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      })
      .exactOptional(),
    attachments: z
      .array(SubAttachmentSchema)
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_email_addresses: z
      .array(z.email())
      .meta({ description: 'The email addresses that should be CCed.' })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      }),
    custom_fields: z
      .array(SubCustomFieldSchema)
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    editor_options: SubEditorOptionsSchema.exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    force_signer_page: z
      .boolean()
      .default(false)
      .meta({ description: 'Provide users the ability to review/edit the signers.' })
      .exactOptional(),
    force_subject_message: z
      .boolean()
      .default(false)
      .meta({ description: 'Provide users the ability to review/edit the subject and message.' })
      .exactOptional(),
    form_field_groups: z
      .array(SubFormFieldGroupSchema)
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .array(SubFormFieldRuleSchema)
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .array(SubFormFieldsPerDocumentBaseSchema)
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      })
      .exactOptional(),
    hide_text_tags: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
      })
      .exactOptional(),
    hold_request: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
      })
      .exactOptional(),
    is_for_embedded_signing: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    requester_email_address: z
      .email()
      .meta({
        description:
          'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
      }),
    requesting_redirect_url: z
      .string()
      .meta({
        description:
          'The URL you want signers redirected to after they successfully request a signature.',
      })
      .exactOptional(),
    show_preview: z
      .boolean()
      .meta({
        description:
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      })
      .exactOptional(),
    show_progress_stepper: z
      .boolean()
      .default(true)
      .meta({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      })
      .exactOptional(),
    signers: z
      .array(SubUnclaimedDraftSignerSchema)
      .meta({ description: 'Add Signers to your Unclaimed Draft Signature Request.' })
      .exactOptional(),
    signing_options: SubSigningOptionsSchema.exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    skip_me_now: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(200)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    type: z
      .enum(['send_document', 'request_signature'])
      .default('request_signature')
      .meta({
        description:
          'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
      })
      .exactOptional(),
    use_preexisting_fields: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      })
      .exactOptional(),
    use_text_tags: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
    populate_auto_fill_fields: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      })
      .exactOptional(),
    expires_at: z
      .int()
      .nullable()
      .meta({
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
      })
      .exactOptional(),
  })
  .meta({ description: '' })

export type UnclaimedDraftCreateEmbeddedRequest = z.infer<
  typeof UnclaimedDraftCreateEmbeddedRequestSchema
>

export const UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema = z.object({
  allow_decline: z
    .boolean()
    .default(false)
    .meta({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
    })
    .exactOptional(),
  allow_reassign: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    })
    .exactOptional(),
  ccs: z
    .array(SubCCSchema)
    .meta({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    }),
  custom_fields: z
    .array(SubCustomFieldSchema)
    .meta({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    })
    .exactOptional(),
  editor_options: SubEditorOptionsSchema.exactOptional(),
  field_options: SubFieldOptionsSchema.exactOptional(),
  files: z
    .array(z.file())
    .meta({
      description:
        'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
    })
    .exactOptional(),
  file_urls: z
    .array(z.string())
    .meta({
      description:
        'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
    })
    .exactOptional(),
  force_signer_roles: z
    .boolean()
    .default(false)
    .meta({ description: 'Provide users the ability to review/edit the template signer roles.' })
    .exactOptional(),
  force_subject_message: z
    .boolean()
    .default(false)
    .meta({
      description: 'Provide users the ability to review/edit the template subject and message.',
    })
    .exactOptional(),
  hold_request: z
    .boolean()
    .default(false)
    .meta({
      description:
        'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
    })
    .exactOptional(),
  is_for_embedded_signing: z
    .boolean()
    .default(false)
    .meta({
      description:
        'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  message: z
    .string()
    .max(5000)
    .meta({ description: 'The custom message in the email that will be sent to the signers.' })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.any())
    .meta({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    })
    .exactOptional(),
  preview_only: z
    .boolean()
    .default(false)
    .meta({
      description:
        "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
    })
    .exactOptional(),
  requester_email_address: z
    .email()
    .meta({
      description:
        'The email address of the user that should be designated as the requester of this draft.',
    }),
  requesting_redirect_url: z
    .string()
    .meta({
      description:
        'The URL you want signers redirected to after they successfully request a signature.',
    })
    .exactOptional(),
  show_preview: z
    .boolean()
    .default(false)
    .meta({
      description:
        'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
    })
    .exactOptional(),
  show_progress_stepper: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    })
    .exactOptional(),
  signers: z
    .array(SubUnclaimedDraftTemplateSignerSchema)
    .meta({ description: 'Add Signers to your Templated-based Signature Request.' })
    .exactOptional(),
  signing_options: SubSigningOptionsSchema.exactOptional(),
  signing_redirect_url: z
    .string()
    .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
    .exactOptional(),
  skip_me_now: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
    })
    .exactOptional(),
  subject: z
    .string()
    .max(255)
    .meta({ description: 'The subject in the email that will be sent to the signers.' })
    .exactOptional(),
  template_ids: z
    .array(z.string())
    .meta({
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
    }),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(255)
    .meta({ description: 'The title you want to assign to the SignatureRequest.' })
    .exactOptional(),
  populate_auto_fill_fields: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    })
    .exactOptional(),
  allow_ccs: z
    .boolean()
    .default(false)
    .meta({
      description:
        'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
    })
    .exactOptional(),
})

export type UnclaimedDraftCreateEmbeddedWithTemplateRequest = z.infer<
  typeof UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema
>

export const UnclaimedDraftEditAndResendRequestSchema = z.object({
  client_id: z
    .string()
    .meta({
      description:
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    }),
  editor_options: SubEditorOptionsSchema.exactOptional(),
  is_for_embedded_signing: z
    .boolean()
    .meta({
      description:
        'The request created from this draft will also be signable in embedded mode if set to `true`.',
    })
    .exactOptional(),
  requester_email_address: z
    .email()
    .meta({
      description:
        "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
    })
    .exactOptional(),
  requesting_redirect_url: z
    .string()
    .meta({
      description:
        'The URL you want signers redirected to after they successfully request a signature.',
    })
    .exactOptional(),
  show_progress_stepper: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    })
    .exactOptional(),
  signing_redirect_url: z
    .string()
    .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
    .exactOptional(),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    })
    .exactOptional(),
})

export type UnclaimedDraftEditAndResendRequest = z.infer<
  typeof UnclaimedDraftEditAndResendRequestSchema
>

export const AccountApiKeyResponseSchema = z.object({
  api_key_id: z
    .string()
    .regex(/^[0-9a-fA-F]{40}$/)
    .length(40)
    .meta({ description: 'The ID of the API key.' }),
  account_id: z.string().meta({ description: 'The ID of the account that owns the API key.' }),
  name: z.string().meta({ description: 'The name of the API key.' }),
  secret: z
    .string()
    .length(64)
    .meta({
      description: 'The API key secret. Returned only when the key is created.',
      readOnly: true,
    }),
  is_primary: z.boolean().meta({ description: "Whether this is the account's primary API key." }),
  last_used_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
    })
    .exactOptional(),
  created_at: z.int().meta({ description: 'When the API key was created, as a Unix timestamp.' }),
  updated_at: z
    .int()
    .meta({ description: 'When the API key was last updated, as a Unix timestamp.' }),
})

export type AccountApiKeyResponse = z.infer<typeof AccountApiKeyResponseSchema>

export const WarningResponseSchema = z
  .object({
    warning_msg: z.string().meta({ description: 'Warning message' }),
    warning_name: z.string().meta({ description: 'Warning name' }),
  })
  .meta({ description: 'A list of warnings.' })

export type WarningResponse = z.infer<typeof WarningResponseSchema>

export const AccountApiKeyCreateResponseSchema = z.object({
  api_key: AccountApiKeyResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type AccountApiKeyCreateResponse = z.infer<typeof AccountApiKeyCreateResponseSchema>

export const AccountApiKeySummaryResponseSchema = z.object({
  api_key_id: z
    .string()
    .regex(/^[0-9a-fA-F]{40}$/)
    .length(40)
    .meta({ description: 'The ID of the API key.' }),
  account_id: z.string().meta({ description: 'The ID of the account that owns the API key.' }),
  name: z.string().nullable().meta({ description: 'The name of the API key.' }),
  is_primary: z.boolean().meta({ description: "Whether this is the account's primary API key." }),
  last_used_at: z
    .int()
    .nullable()
    .meta({
      description:
        'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
    }),
  created_at: z.int().meta({ description: 'When the API key was created, as a Unix timestamp.' }),
  updated_at: z
    .int()
    .meta({ description: 'When the API key was last updated, as a Unix timestamp.' }),
})

export type AccountApiKeySummaryResponse = z.infer<typeof AccountApiKeySummaryResponseSchema>

export const AccountApiKeyGetResponseSchema = z.object({
  api_key: AccountApiKeySummaryResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type AccountApiKeyGetResponse = z.infer<typeof AccountApiKeyGetResponseSchema>

export const AccountApiKeyListResponseSchema = z.object({
  api_keys: z
    .array(AccountApiKeySummaryResponseSchema)
    .meta({ description: 'The API keys on the account.' }),
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type AccountApiKeyListResponse = z.infer<typeof AccountApiKeyListResponseSchema>

export const AccountResponseQuotasSchema = z
  .object({
    api_signature_requests_left: z
      .int()
      .nullable()
      .meta({ description: 'API signature requests remaining.' })
      .exactOptional(),
    documents_left: z
      .int()
      .nullable()
      .meta({ description: 'Signature requests remaining.' })
      .exactOptional(),
    templates_total: z
      .int()
      .nullable()
      .meta({ description: 'Total API templates allowed.' })
      .exactOptional(),
    templates_left: z
      .int()
      .nullable()
      .meta({ description: 'API templates remaining.' })
      .exactOptional(),
    sms_verifications_left: z
      .int()
      .nullable()
      .meta({ description: 'SMS verifications remaining.' })
      .exactOptional(),
    num_fax_pages_left: z
      .int()
      .nullable()
      .meta({ description: 'Number of fax pages left' })
      .exactOptional(),
  })
  .meta({ description: 'Details concerning remaining monthly quotas.' })

export type AccountResponseQuotas = z.infer<typeof AccountResponseQuotasSchema>

export const AccountResponseUsageSchema = z
  .object({
    fax_pages_sent: z
      .int()
      .nullable()
      .meta({ description: 'Number of fax pages sent' })
      .exactOptional(),
  })
  .meta({ description: 'Details concerning monthly usage' })

export type AccountResponseUsage = z.infer<typeof AccountResponseUsageSchema>

export const AccountResponseSettingsSchema = z
  .object({
    signer_access_codes: z
      .boolean()
      .meta({
        description:
          'Returns `true` if _Custom access codes_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      })
      .exactOptional(),
    sms_delivery: z
      .boolean()
      .meta({
        description:
          'Returns `true` if _Text message_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      })
      .exactOptional(),
    sms_authentication: z
      .boolean()
      .meta({
        description:
          'Returns `true` if _Signer authentication_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Subset of configured settings' })

export type AccountResponseSettings = z.infer<typeof AccountResponseSettingsSchema>

export const AccountResponseSchema = z.object({
  account_id: z.string().meta({ description: 'The ID of the Account' }).exactOptional(),
  email_address: z
    .string()
    .meta({ description: 'The email address associated with the Account.' })
    .exactOptional(),
  is_locked: z
    .boolean()
    .meta({
      description:
        'Returns `true` if the user has been locked out of their account by a team admin.',
    })
    .exactOptional(),
  is_paid_hs: z
    .boolean()
    .meta({ description: 'Returns `true` if the user has a paid Dropbox Sign account.' })
    .exactOptional(),
  is_paid_hf: z
    .boolean()
    .meta({ description: 'Returns `true` if the user has a paid HelloFax account.' })
    .exactOptional(),
  quotas: AccountResponseQuotasSchema.exactOptional(),
  callback_url: z
    .string()
    .nullable()
    .meta({ description: 'The URL that Dropbox Sign events will `POST` to.' })
    .exactOptional(),
  role_code: z
    .string()
    .nullable()
    .meta({ description: 'The membership role for the team.' })
    .exactOptional(),
  team_id: z
    .string()
    .nullable()
    .meta({ description: 'The id of the team account belongs to.' })
    .exactOptional(),
  locale: z
    .string()
    .nullable()
    .meta({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    })
    .exactOptional(),
  usage: AccountResponseUsageSchema.exactOptional(),
  settings: AccountResponseSettingsSchema.exactOptional(),
})

export type AccountResponse = z.infer<typeof AccountResponseSchema>

export const OAuthTokenResponseSchema = z.object({
  access_token: z.string().exactOptional(),
  token_type: z.string().exactOptional(),
  refresh_token: z.string().exactOptional(),
  expires_in: z
    .int()
    .meta({ description: 'Number of seconds until the `access_token` expires. Uses epoch time.' })
    .exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type OAuthTokenResponse = z.infer<typeof OAuthTokenResponseSchema>

export const AccountCreateResponseSchema = z.object({
  account: AccountResponseSchema,
  oauth_data: OAuthTokenResponseSchema.exactOptional(),
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type AccountCreateResponse = z.infer<typeof AccountCreateResponseSchema>

export const AccountGetResponseSchema = z.object({
  account: AccountResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type AccountGetResponse = z.infer<typeof AccountGetResponseSchema>

export const SettingLockResponseSchema = z.object({
  mode: TeamSettingLockSchema,
  source: z.enum(['team', 'parent_team', 'default']),
})

export type SettingLockResponse = z.infer<typeof SettingLockResponseSchema>

export const SettingResponseSchema = z.object({
  value: z
    .any()
    .nullable()
    .meta({ description: 'Current value of the setting. Null when the setting has no value.' }),
  is_inherited: z.boolean(),
  source: z.enum(['account', 'team', 'parent_team', 'default']),
  type: z.enum(['boolean', 'integer', 'string', 'array']),
  writable: z.boolean(),
  lock: SettingLockResponseSchema,
})

export type SettingResponse = z.infer<typeof SettingResponseSchema>

export const AccountSettingsResponseSettingsSchema = z.strictObject({
  company: SettingResponseSchema.meta({
    description: 'Company name associated with this account or team.',
  }),
  custom_signing_redirect_enabled: SettingResponseSchema.meta({
    description:
      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
  }),
  custom_signing_redirect_url: SettingResponseSchema.meta({
    description:
      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
  }),
  custom_tagline: SettingResponseSchema.meta({
    description: 'Company tagline shown with the account or team branding.',
  }),
  date_format: SettingResponseSchema.meta({
    description:
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  }),
  is_signature_reminders_enabled: SettingResponseSchema.meta({
    description:
      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
  }),
  request_email_from: SettingResponseSchema.meta({
    description:
      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
  }),
  request_email_signature: SettingResponseSchema.meta({
    description: 'Text appended to the end of signature request emails.',
  }),
  required_signature_types: SettingResponseSchema.meta({
    description: 'Signature creation methods a signer is allowed to use.',
  }),
  should_enable_tamper_proof: SettingResponseSchema.meta({
    description: 'Whether a tamper-proof seal is applied to sent signature requests.',
  }),
  should_include_distinct_pdfs: SettingResponseSchema.meta({
    description:
      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
  }),
  should_offer_signer_access_code: SettingResponseSchema.meta({
    description:
      'Whether senders can require a custom access code before a signer can open a document.',
  }),
  should_offer_signer_sms_authentication: SettingResponseSchema.meta({
    description:
      'Whether senders can require a text-message verification code before a signer can open a document.',
  }),
  should_remove_document_id: SettingResponseSchema.meta({
    description: 'Whether the document ID is removed from all pages of sent documents.',
  }),
  is_notify_on_sign_enabled: SettingResponseSchema.meta({
    description: 'Whether to notify the account when someone signs a document it sent.',
  }),
  is_notify_on_view_enabled: SettingResponseSchema.meta({
    description: 'Whether to notify the account when someone opens a document it sent.',
  }),
  should_autocomplete: SettingResponseSchema.meta({
    description:
      'Whether values entered in text fields are saved and suggested for future signature requests.',
  }),
  should_include_requested_pdfs: SettingResponseSchema.meta({
    description:
      'Whether to email the account a PDF copy when a signature request it sent is completed.',
  }),
  should_include_requested_pdfs_for_others: SettingResponseSchema.meta({
    description:
      'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
  }),
  should_include_sent_doc_pdfs: SettingResponseSchema.meta({
    description: 'Whether to email the account a PDF copy when it sends a document.',
  }),
  should_include_sent_doc_pdfs_for_others: SettingResponseSchema.meta({
    description:
      'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
  }),
  should_send_daily_summary: SettingResponseSchema.meta({
    description:
      'Whether to send the account a daily email summarizing outstanding signature requests.',
  }),
  should_send_embedded_signature_conf_emails: SettingResponseSchema.meta({
    description: 'Whether to notify the account when it signs a document on a third-party site.',
  }),
  should_send_ordered_sr_email: SettingResponseSchema.meta({
    description: 'Whether to notify all parties when an ordered signature request starts.',
  }),
  should_send_outbound_conf_emails: SettingResponseSchema.meta({
    description: 'Whether to notify the account when it signs and sends a document.',
  }),
  template_link_signature_emails_enabled: SettingResponseSchema.meta({
    description:
      'Whether to notify the account when someone signs a document sent by its team through a template link.',
  }),
})

export type AccountSettingsResponseSettings = z.infer<typeof AccountSettingsResponseSettingsSchema>

export const AccountSettingsResponseSchema = z.object({
  account_id: z.string(),
  settings: AccountSettingsResponseSettingsSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type AccountSettingsResponse = z.infer<typeof AccountSettingsResponseSchema>

export const AccountVerifyResponseAccountSchema = z.object({
  email_address: z
    .string()
    .meta({ description: 'The email address associated with the Account.' })
    .exactOptional(),
})

export type AccountVerifyResponseAccount = z.infer<typeof AccountVerifyResponseAccountSchema>

export const AccountVerifyResponseSchema = z.object({
  account: AccountVerifyResponseAccountSchema.exactOptional(),
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type AccountVerifyResponse = z.infer<typeof AccountVerifyResponseSchema>

export const ApiAppResponseOAuthSchema = z
  .object({
    callback_url: z.string().meta({ description: "The app's OAuth callback URL." }).exactOptional(),
    secret: z
      .string()
      .nullable()
      .meta({ description: "The app's OAuth secret, or null if the app does not belong to user." })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'Array of OAuth scopes used by the app.' })
      .exactOptional(),
    charges_users: z
      .boolean()
      .meta({
        description:
          'Boolean indicating whether the app owner or the account granting permission is billed for OAuth requests.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      "An object describing the app's OAuth properties, or null if OAuth is not configured for the app.",
  })

export type ApiAppResponseOAuth = z.infer<typeof ApiAppResponseOAuthSchema>

export const ApiAppResponseOptionsSchema = z
  .object({
    can_insert_everywhere: z
      .boolean()
      .meta({
        description:
          'Boolean denoting if signers can "Insert Everywhere" in one click while signing a document',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'An object with options that override account settings.' })

export type ApiAppResponseOptions = z.infer<typeof ApiAppResponseOptionsSchema>

export const ApiAppResponseOwnerAccountSchema = z
  .object({
    account_id: z.string().meta({ description: "The owner account's ID" }).exactOptional(),
    email_address: z
      .string()
      .meta({ description: "The owner account's email address" })
      .exactOptional(),
  })
  .meta({ description: "An object describing the app's owner" })

export type ApiAppResponseOwnerAccount = z.infer<typeof ApiAppResponseOwnerAccountSchema>

export const ApiAppResponseWhiteLabelingOptionsSchema = z
  .object({
    header_background_color: z.string().exactOptional(),
    legal_version: z.string().exactOptional(),
    link_color: z.string().exactOptional(),
    page_background_color: z.string().exactOptional(),
    primary_button_color: z.string().exactOptional(),
    primary_button_color_hover: z.string().exactOptional(),
    primary_button_text_color: z.string().exactOptional(),
    primary_button_text_color_hover: z.string().exactOptional(),
    secondary_button_color: z.string().exactOptional(),
    secondary_button_color_hover: z.string().exactOptional(),
    secondary_button_text_color: z.string().exactOptional(),
    secondary_button_text_color_hover: z.string().exactOptional(),
    text_color1: z.string().exactOptional(),
    text_color2: z.string().exactOptional(),
  })
  .nullable()
  .meta({ description: "An object with options to customize the app's signer page" })

export type ApiAppResponseWhiteLabelingOptions = z.infer<
  typeof ApiAppResponseWhiteLabelingOptionsSchema
>

export const ApiAppResponseSchema = z
  .object({
    callback_url: z
      .string()
      .nullable()
      .meta({ description: "The app's callback URL (for events)" })
      .exactOptional(),
    client_id: z.string().meta({ description: "The app's client id" }).exactOptional(),
    created_at: z.int().meta({ description: 'The time that the app was created' }).exactOptional(),
    domains: z
      .array(z.string())
      .meta({ description: 'The domain name(s) associated with the app' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the app' }).exactOptional(),
    is_approved: z
      .boolean()
      .meta({ description: 'Boolean to indicate if the app has been approved' })
      .exactOptional(),
    oauth: ApiAppResponseOAuthSchema.exactOptional(),
    options: ApiAppResponseOptionsSchema.exactOptional(),
    owner_account: ApiAppResponseOwnerAccountSchema.exactOptional(),
    white_labeling_options: ApiAppResponseWhiteLabelingOptionsSchema.exactOptional(),
  })
  .meta({ description: 'Contains information about an API App.' })

export type ApiAppResponse = z.infer<typeof ApiAppResponseSchema>

export const ApiAppGetResponseSchema = z.object({
  api_app: ApiAppResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type ApiAppGetResponse = z.infer<typeof ApiAppGetResponseSchema>

export const ListInfoResponseSchema = z
  .object({
    num_pages: z.int().meta({ description: 'Total number of pages available.' }).exactOptional(),
    num_results: z
      .int()
      .nullable()
      .meta({ description: 'Total number of objects available.' })
      .exactOptional(),
    page: z.int().meta({ description: 'Number of the page being returned.' }).exactOptional(),
    page_size: z.int().meta({ description: 'Objects returned per page.' }).exactOptional(),
  })
  .meta({ description: 'Contains pagination information about the data returned.' })

export type ListInfoResponse = z.infer<typeof ListInfoResponseSchema>

export const ApiAppListResponseSchema = z.object({
  api_apps: z
    .array(ApiAppResponseSchema)
    .meta({ description: 'Contains information about API Apps.' }),
  list_info: ListInfoResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type ApiAppListResponse = z.infer<typeof ApiAppListResponseSchema>

export const BulkSendJobResponseSchema = z
  .object({
    bulk_send_job_id: z
      .string()
      .nullable()
      .meta({ description: 'The id of the BulkSendJob.' })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'The total amount of Signature Requests queued for sending.' })
      .exactOptional(),
    is_creator: z
      .boolean()
      .meta({
        description:
          "True if you are the owner of this BulkSendJob, false if it's been shared with you by a team member.",
      })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'Time that the BulkSendJob was created.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the BulkSendJob such as when it was created and how many signature requests are queued.',
  })

export type BulkSendJobResponse = z.infer<typeof BulkSendJobResponseSchema>

export const SignatureRequestResponseCustomFieldBaseSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
      }),
    name: z.string().meta({ description: 'The name of the Custom Field.' }),
    required: z
      .boolean()
      .meta({ description: 'A boolean value denoting if this field is required.' })
      .exactOptional(),
    api_id: z.string().meta({ description: 'The unique ID for this field.' }).exactOptional(),
    editor: z
      .string()
      .nullable()
      .meta({ description: 'The name of the Role that is able to edit this field.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
  })

export type SignatureRequestResponseCustomFieldBase = z.infer<
  typeof SignatureRequestResponseCustomFieldBaseSchema
>

export const SignatureRequestResponseAttachmentSchema = z
  .object({
    id: z.string().meta({ description: 'The unique ID for this attachment.' }),
    signer: z.string().meta({ description: 'The Signer this attachment is assigned to.' }),
    name: z.string().meta({ description: 'The name of this attachment.' }),
    required: z
      .boolean()
      .meta({ description: 'A boolean value denoting if this attachment is required.' }),
    instructions: z
      .string()
      .nullable()
      .meta({ description: 'Instructions for Signer.' })
      .exactOptional(),
    uploaded_at: z
      .int()
      .nullable()
      .meta({ description: 'Timestamp when attachment was uploaded by Signer.' })
      .exactOptional(),
  })
  .meta({ description: 'Signer attachments.' })

export type SignatureRequestResponseAttachment = z.infer<
  typeof SignatureRequestResponseAttachmentSchema
>

export const SignatureRequestResponseDataBaseSchema = z
  .object({
    api_id: z.string().meta({ description: 'The unique ID for this field.' }).exactOptional(),
    signature_id: z
      .string()
      .meta({ description: 'The ID of the signature to which this response is linked.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the form field.' }).exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'A boolean value denoting if this field is required.' })
      .exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({
    description:
      'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
  })

export type SignatureRequestResponseDataBase = z.infer<
  typeof SignatureRequestResponseDataBaseSchema
>

export const SignatureRequestResponseSignaturesSchema = z
  .object({
    signature_id: z.string().meta({ description: 'Signature identifier.' }).exactOptional(),
    signer_group_guid: z
      .string()
      .nullable()
      .meta({ description: 'Signer Group GUID' })
      .exactOptional(),
    signer_email_address: z
      .string()
      .meta({ description: 'The email address of the signer.' })
      .exactOptional(),
    signer_name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the signer.' })
      .exactOptional(),
    signer_role: z
      .string()
      .nullable()
      .meta({ description: 'The role of the signer.' })
      .exactOptional(),
    order: z
      .int()
      .nullable()
      .meta({
        description: 'If signer order is assigned this is the 0-based index for this signer.',
      })
      .exactOptional(),
    status_code: z
      .string()
      .meta({
        description:
          'The current status of the signature. eg: awaiting_signature, signed, declined.',
      })
      .exactOptional(),
    decline_reason: z
      .string()
      .nullable()
      .meta({ description: 'The reason provided by the signer for declining the request.' })
      .exactOptional(),
    signed_at: z
      .int()
      .nullable()
      .meta({ description: 'Time that the document was signed or null.' })
      .exactOptional(),
    last_viewed_at: z
      .int()
      .nullable()
      .meta({ description: 'The time that the document was last viewed by this signer or null.' })
      .exactOptional(),
    last_reminded_at: z
      .int()
      .nullable()
      .meta({ description: 'The time the last reminder email was sent to the signer or null.' })
      .exactOptional(),
    has_pin: z
      .boolean()
      .meta({ description: 'Boolean to indicate whether this signature requires a PIN to access.' })
      .exactOptional(),
    has_sms_auth: z
      .boolean()
      .nullable()
      .meta({
        description: 'Boolean to indicate whether this signature has SMS authentication enabled.',
      })
      .exactOptional(),
    has_sms_delivery: z
      .boolean()
      .nullable()
      .meta({ description: 'Boolean to indicate whether this signature has SMS delivery enabled.' })
      .exactOptional(),
    sms_phone_number: z
      .string()
      .nullable()
      .meta({
        description: 'The SMS phone number used for authentication or signature request delivery.',
      })
      .exactOptional(),
    reassigned_by: z
      .string()
      .nullable()
      .meta({ description: 'Email address of original signer who reassigned to this signer.' })
      .exactOptional(),
    reassignment_reason: z
      .string()
      .nullable()
      .meta({ description: 'Reason provided by original signer who reassigned to this signer.' })
      .exactOptional(),
    reassigned_from: z
      .string()
      .nullable()
      .meta({ description: 'Previous signature identifier.' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Error message pertaining to this signer, or null.' })
      .exactOptional(),
  })
  .meta({ description: 'An array of signature objects, 1 for each signer.' })

export type SignatureRequestResponseSignatures = z.infer<
  typeof SignatureRequestResponseSignaturesSchema
>

export const SignatureRequestResponseSchema = z
  .object({
    test_mode: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this is a test signature request. Test requests have no legal value. Defaults to `false`.',
      })
      .exactOptional(),
    signature_request_id: z
      .string()
      .meta({ description: 'The id of the SignatureRequest.' })
      .exactOptional(),
    requester_email_address: z
      .string()
      .nullable()
      .meta({ description: 'The email address of the initiator of the SignatureRequest.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title the specified Account uses for the SignatureRequest.' })
      .exactOptional(),
    original_title: z.string().meta({ description: 'Default Label for account.' }).exactOptional(),
    subject: z
      .string()
      .nullable()
      .meta({ description: 'The subject in the email that was initially sent to the signers.' })
      .exactOptional(),
    message: z
      .string()
      .nullable()
      .meta({
        description: 'The custom message in the email that was initially sent to the signers.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({ description: 'The metadata attached to the signature request.' })
      .exactOptional(),
    created_at: z
      .int()
      .meta({ description: 'Time the signature request was created.' })
      .exactOptional(),
    expires_at: z
      .int()
      .nullable()
      .meta({
        description:
          'The time when the signature request will expire unsigned signatures. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      })
      .exactOptional(),
    is_complete: z
      .boolean()
      .meta({
        description: 'Whether or not the SignatureRequest has been fully executed by all signers.',
      })
      .exactOptional(),
    is_declined: z
      .boolean()
      .meta({ description: 'Whether or not the SignatureRequest has been declined by a signer.' })
      .exactOptional(),
    has_error: z
      .boolean()
      .meta({
        description:
          'Whether or not an error occurred (either during the creation of the SignatureRequest or during one of the signings).',
      })
      .exactOptional(),
    files_url: z
      .string()
      .meta({ description: "The URL where a copy of the request's documents can be downloaded." })
      .exactOptional(),
    signing_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL where a signer, after authenticating, can sign the documents. This should only be used by users with existing Dropbox Sign accounts as they will be required to log in before signing.',
      })
      .exactOptional(),
    details_url: z
      .string()
      .meta({
        description:
          'The URL where the requester and the signers can view the current status of the SignatureRequest.',
      })
      .exactOptional(),
    cc_email_addresses: z
      .array(z.string())
      .meta({
        description:
          'A list of email addresses that were CCed on the SignatureRequest. They will receive a copy of the final PDF once all the signers have signed.',
      })
      .exactOptional(),
    signing_redirect_url: z
      .string()
      .nullable()
      .meta({
        description: 'The URL you want the signer redirected to after they successfully sign.',
      })
      .exactOptional(),
    final_copy_uri: z
      .string()
      .nullable()
      .meta({ description: 'The path where the completed document can be downloaded' })
      .exactOptional(),
    template_ids: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Templates IDs used in this SignatureRequest (if any).' })
      .exactOptional(),
    custom_fields: z
      .array(SignatureRequestResponseCustomFieldBaseSchema)
      .nullable()
      .meta({
        description:
          'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
      })
      .exactOptional(),
    attachments: z
      .array(SignatureRequestResponseAttachmentSchema)
      .nullable()
      .meta({ description: 'Signer attachments.' })
      .exactOptional(),
    response_data: z
      .array(SignatureRequestResponseDataBaseSchema)
      .nullable()
      .meta({
        description:
          'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
      })
      .exactOptional(),
    signatures: z
      .array(SignatureRequestResponseSignaturesSchema)
      .meta({ description: 'An array of signature objects, 1 for each signer.' })
      .exactOptional(),
    bulk_send_job_id: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the Bulk Send job which sent the signature request, if applicable.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a signature request.' })

export type SignatureRequestResponse = z.infer<typeof SignatureRequestResponseSchema>

export const BulkSendJobGetResponseSignatureRequestsSchema = z.intersection(
  SignatureRequestResponseSchema,
  z.object({
    bulk_send_job_id: z
      .string()
      .meta({ description: 'The id of the BulkSendJob.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({ description: 'The metadata attached to the signature request.' })
      .exactOptional(),
  }),
)

export type BulkSendJobGetResponseSignatureRequests = z.infer<
  typeof BulkSendJobGetResponseSignatureRequestsSchema
>

export const BulkSendJobGetResponseSchema = z.object({
  bulk_send_job: BulkSendJobResponseSchema,
  list_info: ListInfoResponseSchema,
  signature_requests: z
    .array(BulkSendJobGetResponseSignatureRequestsSchema)
    .meta({ description: 'Contains information about the Signature Requests sent in bulk.' }),
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type BulkSendJobGetResponse = z.infer<typeof BulkSendJobGetResponseSchema>

export const BulkSendJobListResponseSchema = z.object({
  bulk_send_jobs: z
    .array(BulkSendJobResponseSchema)
    .meta({ description: 'Contains a list of BulkSendJobs that the API caller has access to.' }),
  list_info: ListInfoResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type BulkSendJobListResponse = z.infer<typeof BulkSendJobListResponseSchema>

export const BulkSendJobSendResponseSchema = z.object({
  bulk_send_job: BulkSendJobResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type BulkSendJobSendResponse = z.infer<typeof BulkSendJobSendResponseSchema>

export const ErrorResponseErrorSchema = z
  .object({
    error_msg: z.string().meta({ description: 'Message describing an error.' }),
    error_path: z
      .string()
      .meta({ description: 'Path at which an error occurred.' })
      .exactOptional(),
    error_name: z
      .string()
      .meta({
        description:
          'Name of the error. See the `x-error-codes` catalog in openapi file for a complete list of possible error codes with detailed information including HTTP status codes, causes, remediation steps, and retry guidance.',
      }),
  })
  .meta({ description: 'Contains information about an error that occurred.' })

export type ErrorResponseError = z.infer<typeof ErrorResponseErrorSchema>

export const DocumentFieldDetectionResponseDetectionResultSchema = z.object({
  document_hash: z
    .string()
    .length(64)
    .meta({ description: 'The SHA-256 hash of the analyzed document.' }),
  detection_mode: z
    .xor([
      z
        .string()
        .regex(/^annotations$/)
        .meta({ examples: ['annotations'] }),
      z
        .string()
        .regex(/^text_tags$/)
        .meta({ examples: ['text_tags'] }),
    ])
    .meta({
      description:
        'The field detection method used to analyze the document: `annotations` or `text_tags`.',
    }),
  page_count: z.int().min(0).meta({ description: 'The total number of pages in the document.' }),
  pages_analyzed: z
    .string()
    .meta({
      description:
        'The zero-based page indexes analyzed, represented by the requested `page_range`, or `all` when every page was analyzed.',
      examples: ['all'],
    }),
  detected_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Unix timestamp when the field detection result was generated.' }),
  form_fields_per_document: z
    .array(SubFormFieldsPerDocumentBaseSchema)
    .meta({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  form_field_groups: z
    .array(SubFormFieldGroupSchema)
    .meta({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'Non-fatal issues encountered during field detection.' }),
  errors: z
    .array(ErrorResponseErrorSchema)
    .meta({
      description:
        'Errors encountered during field detection. Successfully detected fields may still be included in the response.',
    }),
  suggestions: z
    .array(z.string())
    .meta({ description: 'Suggestions for improving the field detection results.' }),
})

export type DocumentFieldDetectionResponseDetectionResult = z.infer<
  typeof DocumentFieldDetectionResponseDetectionResultSchema
>

export const DocumentFieldDetectionResponseSchema = z.object({
  detection_result: DocumentFieldDetectionResponseDetectionResultSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type DocumentFieldDetectionResponse = z.infer<typeof DocumentFieldDetectionResponseSchema>

export const EmbeddedEditUrlResponseEmbeddedSchema = z
  .object({
    edit_url: z
      .string()
      .meta({ description: 'A template url that can be opened in an iFrame.' })
      .exactOptional(),
    expires_at: z
      .int()
      .meta({ description: 'The specific time that the the `edit_url` link expires, in epoch.' })
      .exactOptional(),
  })
  .meta({ description: 'An embedded template object.' })

export type EmbeddedEditUrlResponseEmbedded = z.infer<typeof EmbeddedEditUrlResponseEmbeddedSchema>

export const EmbeddedEditUrlResponseSchema = z.object({
  embedded: EmbeddedEditUrlResponseEmbeddedSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type EmbeddedEditUrlResponse = z.infer<typeof EmbeddedEditUrlResponseSchema>

export const EmbeddedSignUrlResponseEmbeddedSchema = z
  .object({
    sign_url: z
      .string()
      .meta({ description: 'A signature url that can be opened in an iFrame.' })
      .exactOptional(),
    expires_at: z
      .int()
      .meta({ description: 'The specific time that the the `sign_url` link expires, in epoch.' })
      .exactOptional(),
  })
  .meta({
    description: 'An object that contains necessary information to set up embedded signing.',
  })

export type EmbeddedSignUrlResponseEmbedded = z.infer<typeof EmbeddedSignUrlResponseEmbeddedSchema>

export const EmbeddedSignUrlResponseSchema = z.object({
  embedded: EmbeddedSignUrlResponseEmbeddedSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type EmbeddedSignUrlResponse = z.infer<typeof EmbeddedSignUrlResponseSchema>

export const ErrorResponseSchema = z.object({ error: ErrorResponseErrorSchema })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const FaxResponseTransmissionSchema = z.object({
  recipient: z.string().meta({ description: 'Fax Transmission Recipient' }),
  status_code: z
    .enum([
      'success',
      'transmitting',
      'error_could_not_fax',
      'error_unknown',
      'error_busy',
      'error_no_answer',
      'error_disconnected',
      'error_bad_destination',
    ])
    .meta({ description: 'Fax Transmission Status Code' }),
  sent_at: z.int().meta({ description: 'Fax Transmission Sent Timestamp' }).exactOptional(),
})

export type FaxResponseTransmission = z.infer<typeof FaxResponseTransmissionSchema>

export const FaxResponseSchema = z.object({
  fax_id: z.string().meta({ description: 'Fax ID' }),
  title: z.string().meta({ description: 'Fax Title' }),
  original_title: z.string().meta({ description: 'Fax Original Title' }),
  subject: z.string().nullable().meta({ description: 'Fax Subject' }).exactOptional(),
  message: z.string().nullable().meta({ description: 'Fax Message' }).exactOptional(),
  metadata: z.record(z.string(), z.any()).meta({ description: 'Fax Metadata' }),
  created_at: z.int().meta({ description: 'Fax Created At Timestamp' }),
  sender: z.string().meta({ description: 'Fax Sender Email' }),
  files_url: z.string().meta({ description: 'Fax Files URL' }),
  final_copy_uri: z
    .string()
    .nullable()
    .meta({ description: 'The path where the completed document can be downloaded' })
    .exactOptional(),
  transmissions: z
    .array(FaxResponseTransmissionSchema)
    .meta({ description: 'Fax Transmissions List' }),
  test_mode: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Whether this is a test fax. Test faxes are not delivered to the recipient. Defaults to `false`.',
    }),
})

export type FaxResponse = z.infer<typeof FaxResponseSchema>

export const FaxGetResponseSchema = z.object({
  fax: FaxResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type FaxGetResponse = z.infer<typeof FaxGetResponseSchema>

export const FaxLineResponseFaxLineSchema = z.object({
  number: z.string().meta({ description: 'Number' }).exactOptional(),
  created_at: z.int().meta({ description: 'Created at' }).exactOptional(),
  updated_at: z.int().meta({ description: 'Updated at' }).exactOptional(),
  accounts: z.array(AccountResponseSchema).exactOptional(),
})

export type FaxLineResponseFaxLine = z.infer<typeof FaxLineResponseFaxLineSchema>

export const FaxLineResponseSchema = z.object({
  fax_line: FaxLineResponseFaxLineSchema,
  warnings: WarningResponseSchema.exactOptional(),
})

export type FaxLineResponse = z.infer<typeof FaxLineResponseSchema>

export const FaxLineAreaCodeGetResponseSchema = z.object({ area_codes: z.array(z.int()) })

export type FaxLineAreaCodeGetResponse = z.infer<typeof FaxLineAreaCodeGetResponseSchema>

export const FaxLineListResponseSchema = z.object({
  list_info: ListInfoResponseSchema,
  fax_lines: z.array(FaxLineResponseFaxLineSchema),
  warnings: WarningResponseSchema.exactOptional(),
})

export type FaxLineListResponse = z.infer<typeof FaxLineListResponseSchema>

export const FaxListResponseSchema = z.object({
  faxes: z.array(FaxResponseSchema),
  list_info: ListInfoResponseSchema,
})

export type FaxListResponse = z.infer<typeof FaxListResponseSchema>

export const FileResponseSchema = z.object({
  file_url: z.string().meta({ description: 'URL to the file.' }),
  expires_at: z.int().meta({ description: 'When the link expires.' }),
})

export type FileResponse = z.infer<typeof FileResponseSchema>

export const FileResponseDataUriSchema = z.object({
  data_uri: z.string().meta({ description: 'File as base64 encoded string.' }),
})

export type FileResponseDataUri = z.infer<typeof FileResponseDataUriSchema>

export const ReportResponseSchema = z
  .object({
    success: z
      .string()
      .meta({ description: "A message indicating the requested operation's success" })
      .exactOptional(),
    start_date: z
      .string()
      .meta({ description: 'The (inclusive) start date for the report data in MM/DD/YYYY format.' })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ description: 'The (inclusive) end date for the report data in MM/DD/YYYY format.' })
      .exactOptional(),
    report_type: z
      .array(z.enum(['user_activity', 'document_status', 'sms_activity', 'fax_usage']))
      .meta({
        description:
          'The type(s) of the report you are requesting. Allowed values are "user_activity" and "document_status". User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the report request.' })

export type ReportResponse = z.infer<typeof ReportResponseSchema>

export const ReportCreateResponseSchema = z.object({
  report: ReportResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type ReportCreateResponse = z.infer<typeof ReportCreateResponseSchema>

export const SignatureRequestGetResponseSchema = z.object({
  signature_request: SignatureRequestResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type SignatureRequestGetResponse = z.infer<typeof SignatureRequestGetResponseSchema>

export const SignatureRequestListResponseSchema = z.object({
  signature_requests: z
    .array(SignatureRequestResponseSchema)
    .meta({ description: 'Contains information about signature requests.' }),
  list_info: ListInfoResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type SignatureRequestListResponse = z.infer<typeof SignatureRequestListResponseSchema>

export const SignatureRequestResponseCustomFieldCheckboxSchema = z
  .intersection(
    SignatureRequestResponseCustomFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('checkbox')
        .meta({
          description:
            "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
        })
        .exactOptional(),
      value: z.boolean().meta({ description: 'A true/false for checkbox fields' }).exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `SignatureRequestResponseCustomFieldBase`.' })

export type SignatureRequestResponseCustomFieldCheckbox = z.infer<
  typeof SignatureRequestResponseCustomFieldCheckboxSchema
>

export const SignatureRequestResponseCustomFieldTextSchema = z
  .intersection(
    SignatureRequestResponseCustomFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('text')
        .meta({
          description:
            "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
        })
        .exactOptional(),
      value: z.string().meta({ description: 'A text string for text fields' }).exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `SignatureRequestResponseCustomFieldBase`.' })

export type SignatureRequestResponseCustomFieldText = z.infer<
  typeof SignatureRequestResponseCustomFieldTextSchema
>

export const SignatureRequestResponseCustomFieldTypeEnumSchema = z.enum(['text', 'checkbox'])

export type SignatureRequestResponseCustomFieldTypeEnum = z.infer<
  typeof SignatureRequestResponseCustomFieldTypeEnumSchema
>

export const SignatureRequestResponseDataTypeEnumSchema = z.enum([
  'text',
  'checkbox',
  'date_signed',
  'dropdown',
  'initials',
  'radio',
  'signature',
  'text-merge',
  'checkbox-merge',
])

export type SignatureRequestResponseDataTypeEnum = z.infer<
  typeof SignatureRequestResponseDataTypeEnumSchema
>

export const SignatureRequestResponseDataValueCheckboxSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z.string().default('checkbox').meta({ description: 'A yes/no checkbox' }).exactOptional(),
    value: z.boolean().meta({ description: 'The value of the form field.' }).exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueCheckbox = z.infer<
  typeof SignatureRequestResponseDataValueCheckboxSchema
>

export const SignatureRequestResponseDataValueCheckboxMergeSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z
      .string()
      .default('checkbox-merge')
      .meta({ description: 'A checkbox field that has default value set by the api' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the form field.' }).exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueCheckboxMerge = z.infer<
  typeof SignatureRequestResponseDataValueCheckboxMergeSchema
>

export const SignatureRequestResponseDataValueDateSignedSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z.string().default('date_signed').meta({ description: 'A date' }).exactOptional(),
    value: z.string().meta({ description: 'The value of the form field.' }).exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueDateSigned = z.infer<
  typeof SignatureRequestResponseDataValueDateSignedSchema
>

export const SignatureRequestResponseDataValueDropdownSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z
      .string()
      .default('dropdown')
      .meta({ description: 'An input field for dropdowns' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the form field.' }).exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueDropdown = z.infer<
  typeof SignatureRequestResponseDataValueDropdownSchema
>

export const SignatureRequestResponseDataValueInitialsSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z
      .string()
      .default('initials')
      .meta({ description: 'An input field for initials' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the form field.' }).exactOptional(),
    is_signed: z
      .boolean()
      .nullable()
      .meta({ description: 'This field contains the boolean true if the field is signed.' })
      .exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueInitials = z.infer<
  typeof SignatureRequestResponseDataValueInitialsSchema
>

export const SignatureRequestResponseDataValueRadioSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z
      .string()
      .default('radio')
      .meta({ description: 'An input field for radios' })
      .exactOptional(),
    value: z.boolean().meta({ description: 'The value of the form field.' }).exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueRadio = z.infer<
  typeof SignatureRequestResponseDataValueRadioSchema
>

export const SignatureRequestResponseDataValueSignatureSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z
      .string()
      .default('signature')
      .meta({ description: 'A signature input field' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the form field.' }).exactOptional(),
    is_signed: z
      .boolean()
      .nullable()
      .meta({ description: 'This field contains the boolean true if the field is signed.' })
      .exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueSignature = z.infer<
  typeof SignatureRequestResponseDataValueSignatureSchema
>

export const SignatureRequestResponseDataValueTextSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z.string().default('text').meta({ description: 'A text input field' }).exactOptional(),
    value: z.string().meta({ description: 'The value of the form field.' }).exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueText = z.infer<
  typeof SignatureRequestResponseDataValueTextSchema
>

export const SignatureRequestResponseDataValueTextMergeSchema = z.intersection(
  SignatureRequestResponseDataBaseSchema,
  z.object({
    type: z
      .string()
      .default('text-merge')
      .meta({ description: 'A text field that has default text set by the api' })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the form field.' }).exactOptional(),
  }),
)

export type SignatureRequestResponseDataValueTextMerge = z.infer<
  typeof SignatureRequestResponseDataValueTextMergeSchema
>

export const SignatureRequestSignerExperienceSchema = z
  .looseObject({})
  .refine((val) => ['form_view'].every((key) => key in val))
  .meta({
    description:
      'Configuration options for modifying the settings of the signer application. Supports changing the form view behavior.',
  })

export type SignatureRequestSignerExperience = z.infer<
  typeof SignatureRequestSignerExperienceSchema
>

export const TeamResponseSchema = z
  .object({
    name: z.string().meta({ description: 'The name of your Team' }).exactOptional(),
    accounts: z.array(AccountResponseSchema).exactOptional(),
    invited_accounts: z
      .array(AccountResponseSchema)
      .meta({
        description:
          'A list of all Accounts that have an outstanding invitation to join your Team. Note that this response is a subset of the response parameters found in `GET /account`.',
      })
      .exactOptional(),
    invited_emails: z
      .array(z.string())
      .meta({
        description:
          'A list of email addresses that have an outstanding invitation to join your Team and do not yet have a Dropbox Sign account.',
      })
      .exactOptional(),
    team_id: z.string().meta({ description: 'The id of a team' }).exactOptional(),
    parent_team_id: z
      .string()
      .nullable()
      .meta({
        description: "The id of this team's parent team. `null` when the team has no parent.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about your team and its members' })

export type TeamResponse = z.infer<typeof TeamResponseSchema>

export const TeamParentResponseSchema = z
  .object({
    team_id: z.string().meta({ description: 'The id of a team' }).exactOptional(),
    name: z.string().meta({ description: 'The name of a team' }).exactOptional(),
  })
  .nullable()
  .meta({
    description: 'Information about the parent team if a team has one, set to `null` otherwise.',
  })

export type TeamParentResponse = z.infer<typeof TeamParentResponseSchema>

export const TeamInfoResponseSchema = z.object({
  team_id: z.string().meta({ description: 'The id of a team' }).exactOptional(),
  team_parent: TeamParentResponseSchema.exactOptional(),
  name: z.string().meta({ description: 'The name of a team' }).exactOptional(),
  num_members: z.int().meta({ description: 'Number of members within a team' }).exactOptional(),
  num_sub_teams: z.int().meta({ description: 'Number of sub teams within a team' }).exactOptional(),
})

export type TeamInfoResponse = z.infer<typeof TeamInfoResponseSchema>

export const TeamInviteResponseSchema = z.object({
  email_address: z
    .string()
    .meta({ description: 'Email address of the user invited to this team.' })
    .exactOptional(),
  team_id: z.string().meta({ description: 'Id of the team.' }).exactOptional(),
  role: z.string().meta({ description: 'Role of the user invited to this team.' }).exactOptional(),
  sent_at: z.int().meta({ description: 'Timestamp when the invitation was sent.' }).exactOptional(),
  redeemed_at: z
    .int()
    .meta({ description: 'Timestamp when the invitation was redeemed.' })
    .exactOptional(),
  expires_at: z
    .int()
    .meta({ description: 'Timestamp when the invitation is expiring.' })
    .exactOptional(),
})

export type TeamInviteResponse = z.infer<typeof TeamInviteResponseSchema>

export const TeamMemberResponseSchema = z.object({
  account_id: z.string().meta({ description: 'Account id of the team member.' }).exactOptional(),
  email_address: z
    .string()
    .meta({ description: 'Email address of the team member.' })
    .exactOptional(),
  role: z
    .string()
    .meta({ description: 'The specific role a member has on the team.' })
    .exactOptional(),
})

export type TeamMemberResponse = z.infer<typeof TeamMemberResponseSchema>

export const TeamSettingsResponseSettingsSchema = z.strictObject({
  company: SettingResponseSchema.meta({
    description: 'Company name associated with this account or team.',
  }),
  custom_signing_redirect_enabled: SettingResponseSchema.meta({
    description:
      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
  }),
  custom_signing_redirect_url: SettingResponseSchema.meta({
    description:
      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
  }),
  custom_tagline: SettingResponseSchema.meta({
    description: 'Company tagline shown with the account or team branding.',
  }),
  date_format: SettingResponseSchema.meta({
    description:
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  }),
  is_signature_reminders_enabled: SettingResponseSchema.meta({
    description:
      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
  }),
  request_email_from: SettingResponseSchema.meta({
    description:
      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
  }),
  request_email_signature: SettingResponseSchema.meta({
    description: 'Text appended to the end of signature request emails.',
  }),
  required_signature_types: SettingResponseSchema.meta({
    description: 'Signature creation methods a signer is allowed to use.',
  }),
  should_enable_tamper_proof: SettingResponseSchema.meta({
    description: 'Whether a tamper-proof seal is applied to sent signature requests.',
  }),
  should_include_distinct_pdfs: SettingResponseSchema.meta({
    description:
      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
  }),
  should_offer_signer_access_code: SettingResponseSchema.meta({
    description:
      'Whether senders can require a custom access code before a signer can open a document.',
  }),
  should_offer_signer_sms_authentication: SettingResponseSchema.meta({
    description:
      'Whether senders can require a text-message verification code before a signer can open a document.',
  }),
  should_remove_document_id: SettingResponseSchema.meta({
    description: 'Whether the document ID is removed from all pages of sent documents.',
  }),
  data_residency: SettingResponseSchema.meta({
    description: "Region where the team's documents are stored at rest.",
  }),
  allow_team_delete_document_for_everyone: SettingResponseSchema.meta({
    description:
      'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
  }),
  allow_team_download_csv: SettingResponseSchema.meta({
    description: 'Whether the sender, in addition to admins, can download document data as a CSV.',
  }),
  lock_team_template_creation: SettingResponseSchema.meta({
    description: 'When enabled, only admins can create and edit templates and template links.',
  }),
  lock_team_template_gallery: SettingResponseSchema.meta({
    description: 'When enabled, only admins can access and use the template gallery.',
  }),
  self_sign_message: SettingResponseSchema.meta({
    description:
      'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
  }),
  self_sign_title: SettingResponseSchema.meta({
    description:
      'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
  }),
  signature_request_message: SettingResponseSchema.meta({
    description:
      'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
  }),
  signature_request_title: SettingResponseSchema.meta({
    description:
      'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
  }),
  multifactor_auth_app: SettingResponseSchema.meta({
    description:
      'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
  }),
  multifactor_auth_sms: SettingResponseSchema.meta({
    description:
      'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
  }),
  qualified_esignature_enabled: SettingResponseSchema.meta({
    description: 'Whether qualified electronic signatures are enabled for the team.',
  }),
  sms_signature_delivery: SettingResponseSchema.meta({
    description: 'Whether signature requests can be delivered by SMS.',
  }),
  nom151_enabled: SettingResponseSchema.meta({
    description: 'Whether NOM-151 compliance is enabled for the team.',
  }),
  should_enable_in_person_signing: SettingResponseSchema.meta({
    description: 'Whether in-person signing is enabled for the team.',
  }),
  everyone_has_signed_email: SettingResponseSchema.meta({
    description: 'Email address notified when everyone has signed.',
  }),
  timezone: SettingResponseSchema.meta({ description: "The team's time zone identifier." }),
  notify_cc_recipients_setting: SettingResponseSchema.meta({
    description: 'Events for which CC recipients receive notifications.',
  }),
})

export type TeamSettingsResponseSettings = z.infer<typeof TeamSettingsResponseSettingsSchema>

export const SubTeamResponseSchema = z.object({
  team_id: z.string().meta({ description: 'The id of a team' }).exactOptional(),
  name: z.string().meta({ description: 'The name of a team' }).exactOptional(),
})

export type SubTeamResponse = z.infer<typeof SubTeamResponseSchema>

export const TemplateResponseSignerRoleSchema = z.object({
  name: z.string().meta({ description: 'The name of the Role.' }).exactOptional(),
  order: z
    .int()
    .meta({ description: 'If signer order is assigned this is the 0-based index for this role.' })
    .exactOptional(),
})

export type TemplateResponseSignerRole = z.infer<typeof TemplateResponseSignerRoleSchema>

export const TemplateResponseCCRoleSchema = z.object({
  name: z.string().meta({ description: 'The name of the Role.' }).exactOptional(),
})

export type TemplateResponseCCRole = z.infer<typeof TemplateResponseCCRoleSchema>

export const TemplateResponseDocumentFieldGroupRuleSchema = z
  .object({
    requirement: z
      .string()
      .meta({
        description:
          'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
      })
      .exactOptional(),
    groupLabel: z.string().meta({ description: 'Name of the group' }).exactOptional(),
  })
  .meta({
    description:
      'The rule used to validate checkboxes in the form field group. See [checkbox field grouping](/api/reference/constants/#checkbox-field-grouping).',
  })

export type TemplateResponseDocumentFieldGroupRule = z.infer<
  typeof TemplateResponseDocumentFieldGroupRuleSchema
>

export const TemplateResponseDocumentFieldGroupSchema = z.object({
  name: z.string().meta({ description: 'The name of the form field group.' }).exactOptional(),
  rule: TemplateResponseDocumentFieldGroupRuleSchema.exactOptional(),
})

export type TemplateResponseDocumentFieldGroup = z.infer<
  typeof TemplateResponseDocumentFieldGroupSchema
>

export const TemplateResponseDocumentFormFieldBaseSchema = z
  .object({
    api_id: z.string().meta({ description: 'A unique id for the form field.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the form field.' }).exactOptional(),
    type: z.string(),
    signer: z.string().meta({ description: 'The signer of the Form Field.' }).exactOptional(),
    x: z
      .int()
      .meta({ description: 'The horizontal offset in pixels for this form field.' })
      .exactOptional(),
    y: z
      .int()
      .meta({ description: 'The vertical offset in pixels for this form field.' })
      .exactOptional(),
    width: z.int().meta({ description: 'The width in pixels of this form field.' }).exactOptional(),
    height: z
      .int()
      .meta({ description: 'The height in pixels of this form field.' })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Boolean showing whether or not this field is required.' })
      .exactOptional(),
  })
  .meta({
    description: 'An array of Form Field objects containing the name and type of each named field.',
  })

export type TemplateResponseDocumentFormFieldBase = z.infer<
  typeof TemplateResponseDocumentFormFieldBaseSchema
>

export const TemplateResponseDocumentCustomFieldBaseSchema = z
  .object({
    api_id: z.string().meta({ description: 'The unique ID for this field.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the Custom Field.' }).exactOptional(),
    type: z.string(),
    signer: z
      .string()
      .nullable()
      .meta({
        description:
          'The signer of the Custom Field. Can be `null` if field is a merge field (assigned to Sender).',
      })
      .exactOptional(),
    x: z
      .int()
      .meta({ description: 'The horizontal offset in pixels for this form field.' })
      .exactOptional(),
    y: z
      .int()
      .meta({ description: 'The vertical offset in pixels for this form field.' })
      .exactOptional(),
    width: z.int().meta({ description: 'The width in pixels of this form field.' }).exactOptional(),
    height: z
      .int()
      .meta({ description: 'The height in pixels of this form field.' })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Boolean showing whether or not this field is required.' })
      .exactOptional(),
    group: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'An array of Form Field objects containing the name and type of each named field.',
  })

export type TemplateResponseDocumentCustomFieldBase = z.infer<
  typeof TemplateResponseDocumentCustomFieldBaseSchema
>

export const TemplateResponseDocumentStaticFieldBaseSchema = z
  .object({
    api_id: z.string().meta({ description: 'A unique id for the static field.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the static field.' }).exactOptional(),
    type: z.string(),
    signer: z
      .string()
      .default('me_now')
      .meta({ description: 'The signer of the Static Field.' })
      .exactOptional(),
    x: z
      .int()
      .meta({ description: 'The horizontal offset in pixels for this static field.' })
      .exactOptional(),
    y: z
      .int()
      .meta({ description: 'The vertical offset in pixels for this static field.' })
      .exactOptional(),
    width: z
      .int()
      .meta({ description: 'The width in pixels of this static field.' })
      .exactOptional(),
    height: z
      .int()
      .meta({ description: 'The height in pixels of this static field.' })
      .exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Boolean showing whether or not this field is required.' })
      .exactOptional(),
    group: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
  })

export type TemplateResponseDocumentStaticFieldBase = z.infer<
  typeof TemplateResponseDocumentStaticFieldBaseSchema
>

export const TemplateResponseDocumentSchema = z.object({
  name: z.string().meta({ description: 'Name of the associated file.' }).exactOptional(),
  index: z
    .int()
    .meta({
      description:
        'Document ordering, the lowest index is displayed first and the highest last (0-based indexing).',
    })
    .exactOptional(),
  field_groups: z
    .array(TemplateResponseDocumentFieldGroupSchema)
    .meta({ description: 'An array of Form Field Group objects.' })
    .exactOptional(),
  form_fields: z
    .array(TemplateResponseDocumentFormFieldBaseSchema)
    .meta({
      description:
        'An array of Form Field objects containing the name and type of each named field.',
    })
    .exactOptional(),
  custom_fields: z
    .array(TemplateResponseDocumentCustomFieldBaseSchema)
    .meta({
      description:
        'An array of Form Field objects containing the name and type of each named field.',
    })
    .exactOptional(),
  static_fields: z
    .array(TemplateResponseDocumentStaticFieldBaseSchema)
    .meta({
      description:
        'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
    })
    .exactOptional(),
})

export type TemplateResponseDocument = z.infer<typeof TemplateResponseDocumentSchema>

export const TemplateResponseAccountQuotaSchema = z
  .object({
    templates_left: z.int().meta({ description: 'API templates remaining.' }).exactOptional(),
    api_signature_requests_left: z
      .int()
      .meta({ description: 'API signature requests remaining.' })
      .exactOptional(),
    documents_left: z.int().meta({ description: 'Signature requests remaining.' }).exactOptional(),
    sms_verifications_left: z
      .int()
      .meta({ description: 'SMS verifications remaining.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
  })

export type TemplateResponseAccountQuota = z.infer<typeof TemplateResponseAccountQuotaSchema>

export const TemplateResponseAccountSchema = z.object({
  account_id: z.string().meta({ description: 'The id of the Account.' }).exactOptional(),
  email_address: z
    .string()
    .meta({ description: 'The email address associated with the Account.' })
    .exactOptional(),
  is_locked: z
    .boolean()
    .meta({
      description:
        'Returns `true` if the user has been locked out of their account by a team admin.',
    })
    .exactOptional(),
  is_paid_hs: z
    .boolean()
    .meta({ description: 'Returns `true` if the user has a paid Dropbox Sign account.' })
    .exactOptional(),
  is_paid_hf: z
    .boolean()
    .meta({ description: 'Returns `true` if the user has a paid HelloFax account.' })
    .exactOptional(),
  quotas: TemplateResponseAccountQuotaSchema.exactOptional(),
})

export type TemplateResponseAccount = z.infer<typeof TemplateResponseAccountSchema>

export const TemplateResponseSchema = z
  .object({
    template_id: z.string().meta({ description: 'The id of the Template.' }).exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the Template. This will also be the default subject of the message sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'The default message that will be sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
      })
      .exactOptional(),
    updated_at: z
      .int()
      .meta({ description: 'Time the template was last updated.' })
      .exactOptional(),
    is_embedded: z
      .boolean()
      .nullable()
      .meta({
        description:
          '`true` if this template was created using an embedded flow, `false` if it was created on our website. Will be `null` when you are not the creator of the Template.',
      })
      .exactOptional(),
    is_creator: z
      .boolean()
      .meta({
        description:
          "`true` if you are the owner of this template, `false` if it's been shared with you by a team member.",
      })
      .exactOptional(),
    can_edit: z
      .boolean()
      .meta({
        description:
          "Indicates whether edit rights have been granted to you by the owner (always `true` if that's you).",
      })
      .exactOptional(),
    is_locked: z
      .boolean()
      .meta({
        description:
          'Indicates whether the template is locked.\nIf `true`, then the template was created outside your quota and can only be used in `test_mode`.\nIf `false`, then the template is within your quota and can be used to create signature requests.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({ description: 'The metadata attached to the template.' })
      .exactOptional(),
    signer_roles: z
      .array(TemplateResponseSignerRoleSchema)
      .meta({
        description:
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      })
      .exactOptional(),
    cc_roles: z
      .array(TemplateResponseCCRoleSchema)
      .meta({
        description:
          'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
      })
      .exactOptional(),
    documents: z
      .array(TemplateResponseDocumentSchema)
      .meta({
        description:
          'An array describing each document associated with this Template. Includes form field data for each document.',
      })
      .exactOptional(),
    custom_fields: z
      .array(TemplateResponseDocumentCustomFieldBaseSchema)
      .nullable()
      .meta({
        description:
          'Deprecated. Use `custom_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
        deprecated: true,
      })
      .exactOptional(),
    named_form_fields: z
      .array(TemplateResponseDocumentFormFieldBaseSchema)
      .nullable()
      .meta({
        description:
          'Deprecated. Use `form_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
        deprecated: true,
      })
      .exactOptional(),
    accounts: z
      .array(TemplateResponseAccountSchema)
      .meta({ description: 'An array of the Accounts that can use this Template.' })
      .exactOptional(),
    attachments: z
      .array(SignatureRequestResponseAttachmentSchema)
      .meta({ description: 'Signer attachments.' })
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the templates you and your team have created.' })

export type TemplateResponse = z.infer<typeof TemplateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseTemplateSchema = z
  .object({
    template_id: z.string().meta({ description: 'The id of the Template.' }).exactOptional(),
    edit_url: z.string().meta({ description: 'Link to edit the template.' }).exactOptional(),
    expires_at: z.int().meta({ description: 'When the link expires.' }).exactOptional(),
    warnings: z
      .array(WarningResponseSchema)
      .meta({ description: 'A list of warnings.', deprecated: true })
      .exactOptional(),
  })
  .meta({
    description: 'Template object with parameters: `template_id`, `edit_url`, `expires_at`.',
  })

export type TemplateCreateEmbeddedDraftResponseTemplate = z.infer<
  typeof TemplateCreateEmbeddedDraftResponseTemplateSchema
>

export const TemplateCreateResponseTemplateSchema = z
  .object({
    template_id: z.string().meta({ description: 'The id of the Template.' }).exactOptional(),
  })
  .meta({ description: 'Template object with parameters: `template_id`.' })

export type TemplateCreateResponseTemplate = z.infer<typeof TemplateCreateResponseTemplateSchema>

export const TemplateResponseDocumentCustomFieldCheckboxSchema = z
  .intersection(
    TemplateResponseDocumentCustomFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('checkbox')
        .meta({
          description:
            'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentCustomFieldBase`' })

export type TemplateResponseDocumentCustomFieldCheckbox = z.infer<
  typeof TemplateResponseDocumentCustomFieldCheckboxSchema
>

export const TemplateResponseFieldAvgTextLengthSchema = z
  .object({
    num_lines: z.int().meta({ description: 'Number of lines.' }).exactOptional(),
    num_chars_per_line: z
      .int()
      .meta({ description: 'Number of characters per line.' })
      .exactOptional(),
  })
  .meta({ description: 'Average text length in this field.' })

export type TemplateResponseFieldAvgTextLength = z.infer<
  typeof TemplateResponseFieldAvgTextLengthSchema
>

export const TemplateResponseDocumentCustomFieldTextSchema = z
  .intersection(
    TemplateResponseDocumentCustomFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('text')
        .meta({
          description:
            'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
        })
        .exactOptional(),
      avg_text_length: TemplateResponseFieldAvgTextLengthSchema.exactOptional(),
      isMultiline: z
        .boolean()
        .meta({ description: 'Whether this form field is multiline text.' })
        .exactOptional(),
      originalFontSize: z
        .int()
        .meta({ description: "Original font size used in this form field's text." })
        .exactOptional(),
      fontFamily: z
        .string()
        .meta({ description: "Font family used in this form field's text." })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentCustomFieldBase`' })

export type TemplateResponseDocumentCustomFieldText = z.infer<
  typeof TemplateResponseDocumentCustomFieldTextSchema
>

export const TemplateResponseDocumentFormFieldCheckboxSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('checkbox')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      group: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldCheckbox = z.infer<
  typeof TemplateResponseDocumentFormFieldCheckboxSchema
>

export const TemplateResponseDocumentFormFieldDateSignedSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('date_signed')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      group: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldDateSigned = z.infer<
  typeof TemplateResponseDocumentFormFieldDateSignedSchema
>

export const TemplateResponseDocumentFormFieldDropdownSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('dropdown')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      group: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
      options: z
        .array(z.string())
        .meta({ description: 'The options available for this dropdown form field.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldDropdown = z.infer<
  typeof TemplateResponseDocumentFormFieldDropdownSchema
>

export const TemplateResponseDocumentFormFieldHyperlinkSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('hyperlink')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      avg_text_length: TemplateResponseFieldAvgTextLengthSchema.exactOptional(),
      isMultiline: z
        .boolean()
        .meta({ description: 'Whether this form field is multiline text.' })
        .exactOptional(),
      originalFontSize: z
        .int()
        .meta({ description: "Original font size used in this form field's text." })
        .exactOptional(),
      fontFamily: z
        .string()
        .meta({ description: "Font family used in this form field's text." })
        .exactOptional(),
      group: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldHyperlink = z.infer<
  typeof TemplateResponseDocumentFormFieldHyperlinkSchema
>

export const TemplateResponseDocumentFormFieldInitialsSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('initials')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      group: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldInitials = z.infer<
  typeof TemplateResponseDocumentFormFieldInitialsSchema
>

export const TemplateResponseDocumentFormFieldRadioSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('radio')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      group: z
        .string()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldRadio = z.infer<
  typeof TemplateResponseDocumentFormFieldRadioSchema
>

export const TemplateResponseDocumentFormFieldSignatureSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('signature')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      group: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldSignature = z.infer<
  typeof TemplateResponseDocumentFormFieldSignatureSchema
>

export const TemplateResponseDocumentFormFieldTextSchema = z
  .intersection(
    TemplateResponseDocumentFormFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('text')
        .meta({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        })
        .exactOptional(),
      avg_text_length: TemplateResponseFieldAvgTextLengthSchema.exactOptional(),
      isMultiline: z
        .boolean()
        .meta({ description: 'Whether this form field is multiline text.' })
        .exactOptional(),
      originalFontSize: z
        .int()
        .meta({ description: "Original font size used in this form field's text." })
        .exactOptional(),
      fontFamily: z
        .string()
        .meta({ description: "Font family used in this form field's text." })
        .exactOptional(),
      validation_type: z
        .enum([
          'numbers_only',
          'letters_only',
          'phone_number',
          'bank_routing_number',
          'bank_account_number',
          'email_address',
          'zip_code',
          'social_security_number',
          'employer_identification_number',
          'custom_regex',
        ])
        .nullable()
        .meta({
          description:
            'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.',
        })
        .exactOptional(),
      validation_custom_regex: z
        .string()
        .nullable()
        .meta({
          description:
            'When `validation_type` is set to `custom_regex`, this specifies the custom regular expression pattern that will be used to validate the text field.',
        })
        .exactOptional(),
      validation_custom_regex_format_label: z
        .string()
        .nullable()
        .meta({
          description:
            'When `validation_type` is set to `custom_regex`, this specifies the error message displayed to the signer when the text does not match the provided regex pattern.',
        })
        .exactOptional(),
      group: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })

export type TemplateResponseDocumentFormFieldText = z.infer<
  typeof TemplateResponseDocumentFormFieldTextSchema
>

export const TemplateResponseDocumentStaticFieldCheckboxSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('checkbox')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldCheckbox = z.infer<
  typeof TemplateResponseDocumentStaticFieldCheckboxSchema
>

export const TemplateResponseDocumentStaticFieldDateSignedSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('date_signed')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldDateSigned = z.infer<
  typeof TemplateResponseDocumentStaticFieldDateSignedSchema
>

export const TemplateResponseDocumentStaticFieldDropdownSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('dropdown')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldDropdown = z.infer<
  typeof TemplateResponseDocumentStaticFieldDropdownSchema
>

export const TemplateResponseDocumentStaticFieldHyperlinkSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('hyperlink')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldHyperlink = z.infer<
  typeof TemplateResponseDocumentStaticFieldHyperlinkSchema
>

export const TemplateResponseDocumentStaticFieldInitialsSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('initials')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldInitials = z.infer<
  typeof TemplateResponseDocumentStaticFieldInitialsSchema
>

export const TemplateResponseDocumentStaticFieldRadioSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('radio')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldRadio = z.infer<
  typeof TemplateResponseDocumentStaticFieldRadioSchema
>

export const TemplateResponseDocumentStaticFieldSignatureSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('signature')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldSignature = z.infer<
  typeof TemplateResponseDocumentStaticFieldSignatureSchema
>

export const TemplateResponseDocumentStaticFieldTextSchema = z
  .intersection(
    TemplateResponseDocumentStaticFieldBaseSchema,
    z.object({
      type: z
        .string()
        .default('text')
        .meta({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })

export type TemplateResponseDocumentStaticFieldText = z.infer<
  typeof TemplateResponseDocumentStaticFieldTextSchema
>

export const TemplateUpdateFilesResponseTemplateSchema = z
  .object({
    template_id: z.string().meta({ description: 'The id of the Template.' }).exactOptional(),
    warnings: z
      .array(WarningResponseSchema)
      .meta({ description: 'A list of warnings.', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Contains template id' })

export type TemplateUpdateFilesResponseTemplate = z.infer<
  typeof TemplateUpdateFilesResponseTemplateSchema
>

export const UnclaimedDraftResponseSchema = z
  .object({
    signature_request_id: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the signature request that is represented by this UnclaimedDraft.',
      })
      .exactOptional(),
    claim_url: z
      .string()
      .meta({ description: 'The URL to be used to claim this UnclaimedDraft.' })
      .exactOptional(),
    signing_redirect_url: z
      .string()
      .nullable()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    requesting_redirect_url: z
      .string()
      .nullable()
      .meta({
        description:
          'The URL you want signers redirected to after they successfully request a signature (Will only be returned in the response if it is applicable to the request.).',
      })
      .exactOptional(),
    expires_at: z.int().nullable().meta({ description: 'When the link expires.' }).exactOptional(),
    test_mode: z
      .boolean()
      .meta({
        description:
          'Whether this is a test draft. Signature requests made from test drafts have no legal value.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A group of documents that a user can take ownership of via the claim URL.',
  })

export type UnclaimedDraftResponse = z.infer<typeof UnclaimedDraftResponseSchema>

export const TeamGetResponseSchema = z.object({
  team: TeamResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type TeamGetResponse = z.infer<typeof TeamGetResponseSchema>

export const TeamGetInfoResponseSchema = z.object({
  team: TeamInfoResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type TeamGetInfoResponse = z.infer<typeof TeamGetInfoResponseSchema>

export const TeamInvitesResponseSchema = z.object({
  team_invites: z
    .array(TeamInviteResponseSchema)
    .meta({ description: 'Contains a list of team invites and their roles.' }),
  warnings: z.array(WarningResponseSchema).exactOptional(),
})

export type TeamInvitesResponse = z.infer<typeof TeamInvitesResponseSchema>

export const TeamMembersResponseSchema = z.object({
  team_members: z
    .array(TeamMemberResponseSchema)
    .meta({ description: 'Contains a list of team members and their roles for a specific team.' }),
  list_info: ListInfoResponseSchema,
  warnings: z.array(WarningResponseSchema).exactOptional(),
})

export type TeamMembersResponse = z.infer<typeof TeamMembersResponseSchema>

export const TeamSettingsResponseSchema = z.object({
  team_id: z.string(),
  settings: TeamSettingsResponseSettingsSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type TeamSettingsResponse = z.infer<typeof TeamSettingsResponseSchema>

export const TeamSubTeamsResponseSchema = z.object({
  sub_teams: z
    .array(SubTeamResponseSchema)
    .meta({ description: 'Contains a list with sub teams.' }),
  list_info: ListInfoResponseSchema,
  warnings: z.array(WarningResponseSchema).exactOptional(),
})

export type TeamSubTeamsResponse = z.infer<typeof TeamSubTeamsResponseSchema>

export const TemplateCreateResponseSchema = z.object({
  template: TemplateCreateResponseTemplateSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type TemplateCreateResponse = z.infer<typeof TemplateCreateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseSchema = z.object({
  template: TemplateCreateEmbeddedDraftResponseTemplateSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type TemplateCreateEmbeddedDraftResponse = z.infer<
  typeof TemplateCreateEmbeddedDraftResponseSchema
>

export const TemplateGetResponseSchema = z.object({
  template: TemplateResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type TemplateGetResponse = z.infer<typeof TemplateGetResponseSchema>

export const TemplateListResponseSchema = z.object({
  templates: z
    .array(TemplateResponseSchema)
    .meta({ description: 'List of templates that the API caller has access to.' }),
  list_info: ListInfoResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type TemplateListResponse = z.infer<typeof TemplateListResponseSchema>

export const TemplateUpdateFilesResponseSchema = z.object({
  template: TemplateUpdateFilesResponseTemplateSchema,
})

export type TemplateUpdateFilesResponse = z.infer<typeof TemplateUpdateFilesResponseSchema>

export const UnclaimedDraftCreateResponseSchema = z.object({
  unclaimed_draft: UnclaimedDraftResponseSchema,
  warnings: z
    .array(WarningResponseSchema)
    .meta({ description: 'A list of warnings.' })
    .exactOptional(),
})

export type UnclaimedDraftCreateResponse = z.infer<typeof UnclaimedDraftCreateResponseSchema>

export const EventCallbackRequestEventMetadataSchema = z
  .object({
    related_signature_id: z
      .string()
      .nullable()
      .meta({
        description:
          'Signature ID for a specific signer. Applicable to `signature_request_signed` and `signature_request_viewed` events.',
      })
      .exactOptional(),
    reported_for_account_id: z
      .string()
      .nullable()
      .meta({ description: 'Account ID the event was reported for.' })
      .exactOptional(),
    reported_for_app_id: z
      .string()
      .nullable()
      .meta({ description: 'App ID the event was reported for.' })
      .exactOptional(),
    event_message: z
      .string()
      .nullable()
      .meta({ description: 'Message about a declined or failed (due to error) signature flow.' })
      .exactOptional(),
  })
  .meta({ description: 'Specific metadata about the event.' })

export type EventCallbackRequestEventMetadata = z.infer<
  typeof EventCallbackRequestEventMetadataSchema
>

export const EventCallbackRequestEventSchema = z
  .object({
    event_time: z.string().meta({ description: 'Time the event was created (using Unix time).' }),
    event_type: z
      .enum([
        'account_confirmed',
        'unknown_error',
        'file_error',
        'sign_url_invalid',
        'signature_request_viewed',
        'signature_request_signed',
        'signature_request_sent',
        'signature_request_all_signed',
        'signature_request_email_bounce',
        'signature_request_remind',
        'signature_request_incomplete_qes',
        'signature_request_destroyed',
        'signature_request_canceled',
        'signature_request_downloadable',
        'signature_request_declined',
        'signature_request_reassigned',
        'signature_request_invalid',
        'signature_request_prepared',
        'signature_request_expired',
        'template_created',
        'template_error',
        'callback_test',
        'signature_request_signer_removed',
        'fax_received',
        'fax_sent',
        'fax_on_hold',
        'fax_busy',
        'fax_no_answer',
        'fax_disconnected',
        'fax_blacklisted',
      ])
      .meta({ description: 'Type of callback event that was triggered.' }),
    event_hash: z
      .string()
      .meta({ description: 'Generated hash used to verify source of event data.' }),
    event_metadata: EventCallbackRequestEventMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Basic information about the event that occurred.' })

export type EventCallbackRequestEvent = z.infer<typeof EventCallbackRequestEventSchema>

export const EventCallbackRequestSchema = z.object({
  event: EventCallbackRequestEventSchema,
  account: AccountResponseSchema.exactOptional(),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
  template: TemplateResponseSchema.exactOptional(),
})

export type EventCallbackRequest = z.infer<typeof EventCallbackRequestSchema>

export const EventCallbackSignatureRequestViewedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_viewed').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestViewed = z.infer<
  typeof EventCallbackSignatureRequestViewedSchema
>

export const EventCallbackSignatureRequestSignedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_signed').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestSigned = z.infer<
  typeof EventCallbackSignatureRequestSignedSchema
>

export const EventCallbackSignatureRequestSignerRemovedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_signer_removed').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestSignerRemoved = z.infer<
  typeof EventCallbackSignatureRequestSignerRemovedSchema
>

export const EventCallbackSignatureRequestDownloadableSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_downloadable').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestDownloadable = z.infer<
  typeof EventCallbackSignatureRequestDownloadableSchema
>

export const EventCallbackSignatureRequestSentSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_sent').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestSent = z.infer<
  typeof EventCallbackSignatureRequestSentSchema
>

export const EventCallbackSignatureRequestAllSignedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_all_signed').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestAllSigned = z.infer<
  typeof EventCallbackSignatureRequestAllSignedSchema
>

export const EventCallbackSignatureRequestInvalidSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_invalid').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestInvalid = z.infer<
  typeof EventCallbackSignatureRequestInvalidSchema
>

export const EventCallbackSignatureRequestEmailBounceSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_email_bounce').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestEmailBounce = z.infer<
  typeof EventCallbackSignatureRequestEmailBounceSchema
>

export const EventCallbackSignatureRequestRemindSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_remind').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestRemind = z.infer<
  typeof EventCallbackSignatureRequestRemindSchema
>

export const EventCallbackSignatureRequestIncompleteQesSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_incomplete_qes').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestIncompleteQes = z.infer<
  typeof EventCallbackSignatureRequestIncompleteQesSchema
>

export const EventCallbackSignatureRequestDestroyedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_destroyed').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestDestroyed = z.infer<
  typeof EventCallbackSignatureRequestDestroyedSchema
>

export const EventCallbackSignatureRequestCanceledSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_canceled').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestCanceled = z.infer<
  typeof EventCallbackSignatureRequestCanceledSchema
>

export const EventCallbackSignatureRequestDeclinedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_declined').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestDeclined = z.infer<
  typeof EventCallbackSignatureRequestDeclinedSchema
>

export const EventCallbackSignatureRequestExpiredSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_expired').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestExpired = z.infer<
  typeof EventCallbackSignatureRequestExpiredSchema
>

export const EventCallbackSignatureRequestReassignedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_reassigned').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestReassigned = z.infer<
  typeof EventCallbackSignatureRequestReassignedSchema
>

export const EventCallbackSignatureRequestPreparedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('signature_request_prepared').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignatureRequestPrepared = z.infer<
  typeof EventCallbackSignatureRequestPreparedSchema
>

export const EventCallbackAccountConfirmedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('account_confirmed').exactOptional() }),
  ),
  account: AccountResponseSchema.exactOptional(),
})

export type EventCallbackAccountConfirmed = z.infer<typeof EventCallbackAccountConfirmedSchema>

export const EventCallbackUnknownErrorSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('unknown_error').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackUnknownError = z.infer<typeof EventCallbackUnknownErrorSchema>

export const EventCallbackFileErrorSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('file_error').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFileError = z.infer<typeof EventCallbackFileErrorSchema>

export const EventCallbackTemplateCreatedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('template_created').exactOptional() }),
  ),
  template: TemplateResponseSchema.exactOptional(),
})

export type EventCallbackTemplateCreated = z.infer<typeof EventCallbackTemplateCreatedSchema>

export const EventCallbackTemplateErrorSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('template_error').exactOptional() }),
  ),
  template: TemplateResponseSchema.exactOptional(),
})

export type EventCallbackTemplateError = z.infer<typeof EventCallbackTemplateErrorSchema>

export const EventCallbackSignUrlInvalidSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('sign_url_invalid').exactOptional() }),
  ),
  signature_request: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackSignUrlInvalid = z.infer<typeof EventCallbackSignUrlInvalidSchema>

export const EventCallbackCallbackTestSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('callback_test').exactOptional() }),
  ),
})

export type EventCallbackCallbackTest = z.infer<typeof EventCallbackCallbackTestSchema>

export const EventCallbackFaxReceivedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('fax_received').exactOptional() }),
  ),
  transmission: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFaxReceived = z.infer<typeof EventCallbackFaxReceivedSchema>

export const EventCallbackFaxSentSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('fax_sent').exactOptional() }),
  ),
  transmission: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFaxSent = z.infer<typeof EventCallbackFaxSentSchema>

export const EventCallbackFaxOnHoldSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('fax_on_hold').exactOptional() }),
  ),
  transmission: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFaxOnHold = z.infer<typeof EventCallbackFaxOnHoldSchema>

export const EventCallbackFaxBusySchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('fax_busy').exactOptional() }),
  ),
  transmission: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFaxBusy = z.infer<typeof EventCallbackFaxBusySchema>

export const EventCallbackFaxNoAnswerSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('fax_no_answer').exactOptional() }),
  ),
  transmission: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFaxNoAnswer = z.infer<typeof EventCallbackFaxNoAnswerSchema>

export const EventCallbackFaxDisconnectedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('fax_disconnected').exactOptional() }),
  ),
  transmission: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFaxDisconnected = z.infer<typeof EventCallbackFaxDisconnectedSchema>

export const EventCallbackFaxBlacklistedSchema = z.object({
  event: z.intersection(
    EventCallbackRequestEventSchema,
    z.object({ event_type: z.literal('fax_blacklisted').exactOptional() }),
  ),
  transmission: SignatureRequestResponseSchema.exactOptional(),
})

export type EventCallbackFaxBlacklisted = z.infer<typeof EventCallbackFaxBlacklistedSchema>

export const EventCallbackPayloadSchema = z
  .xor([
    EventCallbackSignatureRequestViewedSchema,
    EventCallbackSignatureRequestSignedSchema,
    EventCallbackSignatureRequestSignerRemovedSchema,
    EventCallbackSignatureRequestDownloadableSchema,
    EventCallbackSignatureRequestSentSchema,
    EventCallbackSignatureRequestAllSignedSchema,
    EventCallbackSignatureRequestInvalidSchema,
    EventCallbackSignatureRequestEmailBounceSchema,
    EventCallbackSignatureRequestRemindSchema,
    EventCallbackSignatureRequestIncompleteQesSchema,
    EventCallbackSignatureRequestDestroyedSchema,
    EventCallbackSignatureRequestCanceledSchema,
    EventCallbackSignatureRequestDeclinedSchema,
    EventCallbackSignatureRequestExpiredSchema,
    EventCallbackSignatureRequestReassignedSchema,
    EventCallbackSignatureRequestPreparedSchema,
    EventCallbackAccountConfirmedSchema,
    EventCallbackUnknownErrorSchema,
    EventCallbackFileErrorSchema,
    EventCallbackTemplateCreatedSchema,
    EventCallbackTemplateErrorSchema,
    EventCallbackSignUrlInvalidSchema,
    EventCallbackCallbackTestSchema,
    EventCallbackFaxReceivedSchema,
    EventCallbackFaxSentSchema,
    EventCallbackFaxOnHoldSchema,
    EventCallbackFaxBusySchema,
    EventCallbackFaxNoAnswerSchema,
    EventCallbackFaxDisconnectedSchema,
    EventCallbackFaxBlacklistedSchema,
  ])
  .meta({
    description:
      'JSON payload delivered for a webhook event. The concrete shape is selected by `event.event_type`.',
  })

export type EventCallbackPayload = z.infer<typeof EventCallbackPayloadSchema>

export const IdempotencyKeyParamsSchema = z.string().min(1).max(255)

export const XRateLimitLimitHeaderSchema = z.int32().meta({ examples: [100] })
export const XRateLimitRemainingHeaderSchema = z.int32().meta({ examples: [99] })
export const XRatelimitResetHeaderSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ examples: [1430170900] })
export const IdempotentReplayedHeaderSchema = z.boolean()

export const ApiKeySecurityScheme = {
  type: 'http',
  description:
    'Your API key can be used to make calls to the Dropbox Sign API. See [Authentication](/api/reference/authentication) for more information.\n✅ Supported by Try it console (calls sent in `test_mode` only).',
  scheme: 'basic',
}
export const Oauth2SecurityScheme = {
  type: 'http',
  description:
    'You can use an Access Token issued through an OAuth flow to send calls to the Dropbox Sign API from your app. The access scopes required by this endpoint are listed in the gray box above. See [Authentication](/api/reference/authentication) for more information.\n❌ **Not supported** by Try it console.',
  bearerFormat: 'JWT',
  scheme: 'bearer',
}

export const EventCallbackAccountRequestRequestBody = {
  description:
    '**Account Callback Payloads --**\n      Events that are reported at the Account level through the the *Account callback URL* defined in your [API settings](https://app.hellosign.com/home/myAccount#api). The *Account callback URL* can also be updated by calling [Update Account](/api/reference/operation/accountUpdate) and passing a `callback_url`.',
  content: {
    'multipart/form-data': {
      schema: EventCallbackRequestSchema,
      examples: {
        signature_request_sent_example: {
          $ref: '#/components/examples/EventCallbackAccountSignatureRequestSent',
        },
        template_created_example: {
          $ref: '#/components/examples/EventCallbackAccountTemplateCreated',
        },
      },
    },
  },
}
export const EventCallbackAppRequestRequestBody = {
  description:
    '**API App Callback Payloads --**\nEvents that are reported at the API App level through the *Event callback URL* defined in your [API settings](https://app.hellosign.com/home/myAccount#api) for a specific app. The *Event callback URL* can also be updated by calling [Update API App](/api/reference/operation/apiAppUpdate) and passing a `callback_url`.',
  content: {
    'multipart/form-data': {
      schema: EventCallbackRequestSchema,
      examples: {
        account_confirmed_example: {
          $ref: '#/components/examples/EventCallbackAppAccountConfirmed',
        },
        signature_request_sent_example: {
          $ref: '#/components/examples/EventCallbackAppSignatureRequestSent',
        },
        template_created_example: { $ref: '#/components/examples/EventCallbackAppTemplateCreated' },
      },
    },
  },
}

export const EventCallbackResponseResponse = {
  description: 'successful operation',
  content: { 'text/plain': { schema: z.string().default('Hello API Event Received') } },
  'x-fern-audiences': ['events'],
}

export const AccountApiKeyCreateRequestExample = {
  summary: 'Default Example',
  value: { name: 'Production' },
}
export const AccountApiKeyUpdateRequestExample = {
  summary: 'Default Example',
  value: { name: 'Billing', is_primary: true },
}
export const AccountCreateRequestExample = {
  summary: 'Default Example',
  value: { email_address: 'newuser@dropboxsign.com' },
}
export const AccountCreateRequestOAuthExample = {
  summary: 'OAuth Example',
  value: {
    email_address: 'newuser@dropboxsign.com',
    client_id: 'cc91c61d00f8bb2ece1428035716b',
    client_secret: '1d14434088507ffa390e6f5528465',
  },
}
export const AccountUpdateRequestExample = {
  summary: 'Default Example',
  value: { callback_url: 'https://www.example.com/callback', locale: 'en-US' },
}
export const AccountVerifyRequestExample = {
  summary: 'Default Example',
  value: { email_address: 'some_user@dropboxsign.com' },
}
export const ApiAppCreateRequestExample = {
  summary: 'Default Example',
  value: {
    name: 'My Production App',
    custom_logo_file: 'CustomLogoFile.png',
    domains: ['example.com'],
    oauth: {
      callback_url: 'https://example.com/oauth',
      scopes: ['basic_account_info', 'request_signature'],
    },
    white_labeling_options: {
      primary_button_color: '#00b3e6',
      primary_button_text_color: '#ffffff',
    },
  },
}
export const ApiAppUpdateRequestExample = {
  summary: 'Default Example',
  value: {
    name: 'New Name',
    callback_url: 'https://example.com/dropboxsign',
    custom_logo_file: 'CustomLogoFile.png',
    domains: ['example.com'],
    oauth: {
      callback_url: 'https://example.com/oauth',
      scopes: ['basic_account_info', 'request_signature'],
    },
    white_labeling_options: {
      primary_button_color: '#00b3e6',
      primary_button_text_color: '#ffffff',
    },
  },
}
export const EmbeddedEditUrlRequestExample = {
  summary: 'Default Example',
  value: { cc_roles: [''], merge_fields: [] },
}
export const FaxLineAddUserRequestExample = {
  summary: 'Default Example',
  value: { number: '[FAX_NUMBER]', email_address: 'member@dropboxsign.com' },
}
export const FaxLineCreateRequestExample = {
  summary: 'Default Example',
  value: { area_code: 209, country: 'US' },
}
export const FaxLineDeleteRequestExample = {
  summary: 'Default Example',
  value: { number: '[FAX_NUMBER]' },
}
export const FaxLineRemoveUserRequestExample = {
  summary: 'Default Example',
  value: { number: '[FAX_NUMBER]', email_address: 'member@dropboxsign.com' },
}
export const FaxSendRequestExample = {
  summary: 'Default Example',
  value: {
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    test_mode: 'true',
    recipient: '16690000001',
    sender: '16690000000',
    cover_page_to: 'Jill Fax',
    cover_page_message: "I'm sending you a fax!",
    cover_page_from: 'Faxer Faxerson',
    title: 'This is what the fax is about!',
  },
}
export const OAuthTokenGenerateRequestExample = {
  summary: 'OAuth Token Generate Example',
  value: {
    state: '900e06e2',
    code: '1b0d28d90c86c141',
    grant_type: 'authorization_code',
    client_id: 'cc91c61d00f8bb2ece1428035716b',
    client_secret: '1d14434088507ffa390e6f5528465',
  },
}
export const OAuthTokenRefreshRequestExample = {
  summary: 'OAuth Token Refresh Example',
  value: {
    grant_type: 'refresh_token',
    refresh_token: 'hNTI2MTFmM2VmZDQxZTZjOWRmZmFjZmVmMGMyNGFjMzI2MGI5YzgzNmE3',
  },
}
export const ReportCreateRequestExample = {
  summary: 'Default Example',
  value: {
    start_date: '09/01/2020',
    end_date: '09/01/2020',
    report_type: ['user_activity', 'document_status'],
  },
}
export const SignatureRequestBulkCreateEmbeddedWithTemplateRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: '1a659d9ad95bccd307ecad78d72192f8',
    template_ids: ['c26b8a16784a872da37ea946b9ddec7c1e11dff6'],
    subject: 'Purchase Order',
    message: 'Glad we could come to an agreement.',
    signer_list: [
      {
        signers: [
          { role: 'Client', name: 'George', email_address: 'george@example.com', pin: 'd79a3td' },
        ],
        custom_fields: [{ name: 'company', value: 'ABC Corp' }],
      },
      {
        signers: [
          { role: 'Client', name: 'Mary', email_address: 'mary@example.com', pin: 'gd9as5b' },
        ],
        custom_fields: [{ name: 'company', value: '123 LLC' }],
      },
    ],
    ccs: [{ role: 'Accounting', email_address: 'accounting@example.com' }],
    test_mode: true,
  },
}
export const SignatureRequestBulkSendWithTemplateRequestExample = {
  summary: 'Default Example',
  value: {
    template_ids: ['c26b8a16784a872da37ea946b9ddec7c1e11dff6'],
    subject: 'Purchase Order',
    message: 'Glad we could come to an agreement.',
    signer_list: [
      {
        signers: [
          { role: 'Client', name: 'George', email_address: 'george@example.com', pin: 'd79a3td' },
        ],
        custom_fields: [{ name: 'company', value: 'ABC Corp' }],
      },
      {
        signers: [
          { role: 'Client', name: 'Mary', email_address: 'mary@example.com', pin: 'gd9as5b' },
        ],
        custom_fields: [{ name: 'company', value: '123 LLC' }],
      },
    ],
    ccs: [{ role: 'Accounting', email_address: 'accounting@example.com' }],
    test_mode: true,
  },
}
export const SignatureRequestCreateEmbeddedRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    signers: [
      { email_address: 'jack@example.com', name: 'Jack', order: 0 },
      { email_address: 'jill@example.com', name: 'Jill', order: 1 },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    signing_options: {
      draw: true,
      type: true,
      upload: true,
      phone: false,
      default_type: 'draw',
      force_advanced_signature_details: false,
    },
    test_mode: true,
  },
}
export const SignatureRequestCreateEmbeddedRequestGroupedSignersExample = {
  summary: 'Grouped Signers Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    grouped_signers: [
      {
        group: 'Group #1',
        order: 0,
        signers: [
          { email_address: 'jack@example.com', name: 'Jack' },
          { email_address: 'jill@example.com', name: 'Jill' },
        ],
      },
      {
        group: 'Group #2',
        order: 1,
        signers: [
          { email_address: 'bob@example.com', name: 'Bob' },
          { email_address: 'charlie@example.com', name: 'Charlie' },
        ],
      },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    test_mode: true,
  },
}
export const SignatureRequestCreateEmbeddedWithTemplateRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    template_ids: ['c26b8a16784a872da37ea946b9ddec7c1e11dff6'],
    subject: 'Purchase Order',
    message: 'Glad we could come to an agreement.',
    signers: [{ role: 'Client', name: 'George', email_address: 'george@example.com' }],
    signing_options: {
      draw: true,
      type: true,
      upload: true,
      phone: false,
      default_type: 'draw',
      force_advanced_signature_details: false,
    },
    test_mode: true,
  },
}
export const SignatureRequestEditRequestExample = {
  summary: 'Default Example',
  value: {
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    signers: [
      { email_address: 'jack@example.com', name: 'Jack', order: 0 },
      { email_address: 'jill@example.com', name: 'Jill', order: 1 },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    metadata: { custom_id: 1234, custom_text: 'NDA #9' },
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    field_options: { date_format: 'DD - MM - YYYY' },
    test_mode: true,
  },
}
export const SignatureRequestEditRequestGroupedSignersExample = {
  summary: 'Grouped Signers Example',
  value: {
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    grouped_signers: [
      {
        group: 'Group #1',
        order: 0,
        signers: [
          { email_address: 'jack@example.com', name: 'Jack' },
          { email_address: 'jill@example.com', name: 'Jill' },
        ],
      },
      {
        group: 'Group #2',
        order: 1,
        signers: [
          { email_address: 'bob@example.com', name: 'Bob' },
          { email_address: 'charlie@example.com', name: 'Charlie' },
        ],
      },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    metadata: { custom_id: 1234, custom_text: 'NDA #9' },
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    field_options: { date_format: 'DD - MM - YYYY' },
    test_mode: true,
  },
}
export const SignatureRequestEditEmbeddedRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    signers: [
      { email_address: 'jack@example.com', name: 'Jack', order: 0 },
      { email_address: 'jill@example.com', name: 'Jill', order: 1 },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    test_mode: true,
  },
}
export const SignatureRequestEditEmbeddedRequestGroupedSignersExample = {
  summary: 'Grouped Signers Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    grouped_signers: [
      {
        group: 'Group #1',
        order: 0,
        signers: [
          { email_address: 'jack@example.com', name: 'Jack' },
          { email_address: 'jill@example.com', name: 'Jill' },
        ],
      },
      {
        group: 'Group #2',
        order: 1,
        signers: [
          { email_address: 'bob@example.com', name: 'Bob' },
          { email_address: 'charlie@example.com', name: 'Charlie' },
        ],
      },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    test_mode: true,
  },
}
export const SignatureRequestEditEmbeddedWithTemplateRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    template_ids: ['c26b8a16784a872da37ea946b9ddec7c1e11dff6'],
    subject: 'Purchase Order',
    message: 'Glad we could come to an agreement.',
    signers: [{ role: 'Client', name: 'George', email_address: 'george@example.com' }],
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    test_mode: true,
  },
}
export const SignatureRequestEditWithTemplateRequestExample = {
  summary: 'Default Example',
  value: {
    template_ids: ['61a832ff0d8423f91d503e76bfbcc750f7417c78'],
    subject: 'Purchase Order',
    message: 'Glad we could come to an agreement.',
    signers: [{ role: 'Client', name: 'George', email_address: 'george@example.com' }],
    ccs: [{ role: 'Accounting', email_address: 'accounting@example.com' }],
    custom_fields: [{ name: 'Cost', value: '$20,000', editor: 'Client', required: true }],
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    test_mode: true,
  },
}
export const SignatureRequestRemindRequestExample = {
  summary: 'Default Example',
  value: { email_address: 'john@example.com' },
}
export const SignatureRequestSendRequestExample = {
  summary: 'Default Example',
  value: {
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    signers: [
      { email_address: 'jack@example.com', name: 'Jack', order: 0 },
      { email_address: 'jill@example.com', name: 'Jill', order: 1 },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    metadata: { custom_id: 1234, custom_text: 'NDA #9' },
    signing_options: {
      draw: true,
      type: true,
      upload: true,
      phone: false,
      default_type: 'draw',
      force_advanced_signature_details: false,
    },
    field_options: { date_format: 'DD - MM - YYYY' },
    test_mode: true,
  },
}
export const SignatureRequestSendRequestGroupedSignersExample = {
  summary: 'Grouped Signers Example',
  value: {
    title: 'NDA with Acme Co.',
    subject: 'The NDA we talked about',
    message:
      'Please sign this NDA and then we can discuss more. Let me know if you\nhave any questions.',
    grouped_signers: [
      {
        group: 'Group #1',
        order: 0,
        signers: [
          { email_address: 'jack@example.com', name: 'Jack' },
          { email_address: 'jill@example.com', name: 'Jill' },
        ],
      },
      {
        group: 'Group #2',
        order: 1,
        signers: [
          { email_address: 'bob@example.com', name: 'Bob' },
          { email_address: 'charlie@example.com', name: 'Charlie' },
        ],
      },
    ],
    cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    metadata: { custom_id: 1234, custom_text: 'NDA #9' },
    signing_options: { draw: true, type: true, upload: true, phone: false, default_type: 'draw' },
    field_options: { date_format: 'DD - MM - YYYY' },
    test_mode: true,
  },
}
export const SignatureRequestSendWithTemplateRequestExample = {
  summary: 'Default Example',
  value: {
    template_ids: ['61a832ff0d8423f91d503e76bfbcc750f7417c78'],
    subject: 'Purchase Order',
    message: 'Glad we could come to an agreement.',
    signers: [{ role: 'Client', name: 'George', email_address: 'george@example.com' }],
    ccs: [{ role: 'Accounting', email_address: 'accounting@example.com' }],
    custom_fields: [{ name: 'Cost', value: '$20,000', editor: 'Client', required: true }],
    signing_options: {
      draw: true,
      type: true,
      upload: true,
      phone: false,
      default_type: 'draw',
      force_advanced_signature_details: false,
    },
    test_mode: true,
  },
}
export const SignatureRequestUpdateRequestExample = {
  summary: 'Default Example',
  value: {
    email_address: 'john@example.com',
    signature_id: '2f9781e1a8e2045224d808c153c2e1d3df6f8f2f',
  },
}
export const TeamAddMemberRequestExample = {
  summary: 'Email Address Example',
  value: { email_address: 'george@example.com' },
}
export const TeamAddMemberRequestAccountIdExample = {
  summary: 'Account ID Example',
  value: { account_id: 'f57db65d3f933b5316d398057a36176831451a35' },
}
export const TeamCreateRequestExample = {
  summary: 'Default Example',
  value: { name: 'New Team Name' },
}
export const TeamRemoveMemberRequestExample = {
  summary: 'Email Address Example',
  value: {
    email_address: 'teammate@dropboxsign.com',
    new_owner_email_address: 'new_teammate@dropboxsign.com',
  },
}
export const TeamRemoveMemberRequestAccountIdExample = {
  summary: 'Account ID Example',
  value: { account_id: 'f57db65d3f933b5316d398057a36176831451a35' },
}
export const TeamUpdateRequestExample = {
  summary: 'Default Example',
  value: { name: 'New Team Name' },
}
export const TemplateAddUserRequestExample = {
  summary: 'Default Example',
  value: { email_address: 'george@dropboxsign.com' },
}
export const TemplateCreateRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        placeholder: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 1,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    test_mode: true,
  },
}
export const TemplateCreateRequestFormFieldsPerDocumentExample = {
  summary: 'Form Fields Per Document Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        placeholder: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 1,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    test_mode: true,
  },
}
export const TemplateCreateRequestFormFieldGroupsExample = {
  summary: 'Form Fields Per Document and Groups Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'radio',
        x: 112,
        y: 328,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 1,
        signer: 0,
        page: 1,
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'radio',
        x: 112,
        y: 370,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 0,
        signer: 0,
        page: 1,
      },
    ],
    form_field_groups: [
      {
        group_id: 'RadioItemGroup1',
        group_label: 'Radio Item Group 1',
        requirement: 'require_0-1',
      },
    ],
    test_mode: true,
  },
}
export const TemplateCreateRequestFormFieldRulesExample = {
  summary: 'Form Fields Per Document and Rules Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 0,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    form_field_rules: [
      {
        id: 'rule_1',
        trigger_operator: 'AND',
        triggers: [{ id: 'uniqueIdHere_1', operator: 'is', value: 'foo' }],
        actions: [{ field_id: 'uniqueIdHere_2', hidden: 1, type: 'change-field-visibility' }],
      },
    ],
    test_mode: true,
  },
}
export const TemplateCreateEmbeddedDraftRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    test_mode: true,
  },
}
export const TemplateCreateEmbeddedDraftRequestFormFieldsPerDocumentExample = {
  summary: 'Form Fields Per Document Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        placeholder: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 1,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    test_mode: true,
  },
}
export const TemplateCreateEmbeddedDraftRequestFormFieldGroupsExample = {
  summary: 'Form Fields Per Document and Groups Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'radio',
        x: 112,
        y: 328,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 1,
        signer: 0,
        page: 1,
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'radio',
        x: 112,
        y: 370,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 0,
        signer: 0,
        page: 1,
      },
    ],
    form_field_groups: [
      {
        group_id: 'RadioItemGroup1',
        group_label: 'Radio Item Group 1',
        requirement: 'require_0-1',
      },
    ],
    test_mode: true,
  },
}
export const TemplateCreateEmbeddedDraftRequestFormFieldRulesExample = {
  summary: 'Form Fields Per Document and Rules Example',
  value: {
    client_id: '37dee8d8440c66d54cfa05d92c160882',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    title: 'Test Template',
    subject: 'Please sign this document',
    message: 'For your approval',
    signer_roles: [
      { name: 'Client', order: 0 },
      { name: 'Witness', order: 1 },
    ],
    cc_roles: ['Manager'],
    merge_fields: [
      { name: 'Full Name', type: 'text' },
      { name: 'Is Registered?', type: 'checkbox' },
    ],
    field_options: { date_format: 'DD - MM - YYYY' },
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 0,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    form_field_rules: [
      {
        id: 'rule_1',
        trigger_operator: 'AND',
        triggers: [{ id: 'uniqueIdHere_1', operator: 'is', value: 'foo' }],
        actions: [{ field_id: 'uniqueIdHere_2', hidden: 1, type: 'change-field-visibility' }],
      },
    ],
    test_mode: true,
  },
}
export const TemplateRemoveUserRequestExample = {
  summary: 'Default Example',
  value: { email_address: 'george@dropboxsign.com' },
}
export const TemplateUpdateFilesRequestExample = {
  summary: 'Default Example',
  value: { file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'] },
}
export const UnclaimedDraftCreateRequestExample = {
  summary: 'Default Example',
  value: {
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    signers: [{ email_address: 'jack@example.com', name: 'Jack', order: 0 }],
    type: 'request_signature',
    test_mode: true,
  },
}
export const UnclaimedDraftCreateRequestFormFieldsPerDocumentExample = {
  summary: 'Form Fields Per Document Example',
  value: {
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        placeholder: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 1,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    type: 'request_signature',
    test_mode: false,
  },
}
export const UnclaimedDraftCreateRequestFormFieldGroupsExample = {
  summary: 'Form Fields Per Document and Groups Example',
  value: {
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'radio',
        x: 112,
        y: 328,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 1,
        signer: 0,
        page: 1,
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'radio',
        x: 112,
        y: 370,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 0,
        signer: 0,
        page: 1,
      },
    ],
    form_field_groups: [
      {
        group_id: 'RadioItemGroup1',
        group_label: 'Radio Item Group 1',
        requirement: 'require_0-1',
      },
    ],
    type: 'request_signature',
    test_mode: false,
  },
}
export const UnclaimedDraftCreateRequestFormFieldRulesExample = {
  summary: 'Form Fields Per Document and Rules Example',
  value: {
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 0,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    form_field_rules: [
      {
        id: 'rule_1',
        trigger_operator: 'AND',
        triggers: [{ id: 'uniqueIdHere_1', operator: 'is', value: 'foo' }],
        actions: [{ field_id: 'uniqueIdHere_2', hidden: 1, type: 'change-field-visibility' }],
      },
    ],
    type: 'request_signature',
    test_mode: false,
  },
}
export const UnclaimedDraftCreateEmbeddedRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    requester_email_address: 'jack@dropboxsign.com',
    test_mode: true,
  },
}
export const UnclaimedDraftCreateEmbeddedRequestFormFieldsPerDocumentExample = {
  summary: 'Form Fields Per Document Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        placeholder: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 1,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    requester_email_address: 'jack@dropboxsign.com',
    test_mode: false,
  },
}
export const UnclaimedDraftCreateEmbeddedRequestFormFieldGroupsExample = {
  summary: 'Form Fields Per Document and Groups Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'radio',
        x: 112,
        y: 328,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 1,
        signer: 0,
        page: 1,
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'radio',
        x: 112,
        y: 370,
        width: 18,
        height: 18,
        required: false,
        group: 'RadioItemGroup1',
        is_checked: 0,
        signer: 0,
        page: 1,
      },
    ],
    form_field_groups: [
      {
        group_id: 'RadioItemGroup1',
        group_label: 'Radio Item Group 1',
        requirement: 'require_0-1',
      },
    ],
    requester_email_address: 'jack@dropboxsign.com',
    test_mode: false,
  },
}
export const UnclaimedDraftCreateEmbeddedRequestFormFieldRulesExample = {
  summary: 'Form Fields Per Document and Rules Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    file_urls: ['https://www.dropbox.com/s/ad9qnhbrjjn64tu/mutual-NDA-example.pdf?dl=1'],
    form_fields_per_document: [
      {
        document_index: 0,
        api_id: 'uniqueIdHere_1',
        name: '',
        type: 'text',
        x: 112,
        y: 328,
        width: 100,
        height: 16,
        required: true,
        signer: 0,
        page: 1,
        validation_type: 'numbers_only',
      },
      {
        document_index: 0,
        api_id: 'uniqueIdHere_2',
        name: '',
        type: 'signature',
        x: 530,
        y: 415,
        width: 120,
        height: 30,
        required: true,
        signer: 0,
        page: 1,
      },
    ],
    form_field_rules: [
      {
        id: 'rule_1',
        trigger_operator: 'AND',
        triggers: [{ id: 'uniqueIdHere_1', operator: 'is', value: 'foo' }],
        actions: [{ field_id: 'uniqueIdHere_2', hidden: 1, type: 'change-field-visibility' }],
      },
    ],
    requester_email_address: 'jack@dropboxsign.com',
    test_mode: false,
  },
}
export const UnclaimedDraftCreateEmbeddedWithTemplateRequestExample = {
  summary: 'Default Example',
  value: {
    client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
    template_ids: ['61a832ff0d8423f91d503e76bfbcc750f7417c78'],
    requester_email_address: 'jack@dropboxsign.com',
    signers: [{ role: 'Client', name: 'George', email_address: 'george@example.com' }],
    ccs: [{ role: 'Accounting', email_address: 'accounting@dropboxsign.com' }],
    test_mode: false,
  },
}
export const UnclaimedDraftEditAndResendRequestExample = {
  summary: 'Default Example',
  value: { client_id: 'b6b8e7deaf8f0b95c029dca049356d4a2cf9710a', test_mode: false },
}
export const AccountApiKeyCreateResponseExample = {
  summary: 'Default Example',
  value: {
    api_key: {
      api_key_id: 'c3d4e5f6a7b8490c1d2e3f4a5b6c7d8e9f012345',
      account_id: 'ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97',
      name: 'Production',
      is_primary: true,
      last_used_at: null,
      created_at: 1735689600,
      updated_at: 1735689600,
      secret: '00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff',
    },
    warnings: [],
  },
}
export const AccountApiKeyGetResponseExample = {
  summary: 'API key',
  value: {
    api_key: {
      api_key_id: 'c3d4e5f6a7b8490c1d2e3f4a5b6c7d8e9f012345',
      account_id: 'ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97',
      name: 'Production',
      is_primary: false,
      last_used_at: null,
      created_at: 1735689600,
      updated_at: 1735689600,
    },
    warnings: [],
  },
}
export const AccountApiKeyListResponseExample = {
  summary: 'API key list',
  value: {
    api_keys: [
      {
        api_key_id: 'c3d4e5f6a7b8490c1d2e3f4a5b6c7d8e9f012345',
        account_id: 'ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97',
        name: 'Production',
        is_primary: false,
        last_used_at: null,
        created_at: 1735689600,
        updated_at: 1735689600,
      },
    ],
    warnings: [],
  },
}
export const AccountCreateResponseExample = {
  summary: 'Account Create',
  value: {
    account: {
      account_id: 'a2b31224f7e6fb5581d2f8cbd91cf65fa2f86aae',
      email_address: 'newuser@dropboxsign.com',
      is_paid_hs: false,
      is_paid_hf: false,
      is_locked: false,
      quotas: {
        templates_left: 0,
        api_signature_requests_left: 0,
        documents_left: 3,
        sms_signatures_left: 5,
      },
      callback_url: null,
      role_code: null,
      locale: 'en-US',
    },
  },
}
export const AccountCreateOAuthResponseExample = {
  summary: 'Account Create with OAuth Authorization',
  value: {
    account: {
      account_id: 'b4680b45053c7601ca1eee3b126eca6b2b0a0219',
      email_address: 'jill@example.com',
      callback_url: null,
      role_code: null,
    },
    oauth_data: {
      access_token: 'NWNiOTMxOGFkOGVjMDhhNTAxZN2NkNjgxMjMwOWJiYTEzZTBmZGUzMjMThhMzYyMzc=',
      token_type: 'Bearer',
      refresh_token: 'hNTI2MTFmM2VmZDQxZTZjOWRmZmFjZmVmMGMyNGFjMzI2MGI5YzgzNmE3',
      expires_in: 86400,
    },
  },
}
export const AccountGetResponseExample = {
  summary: 'Account Get',
  value: {
    account: {
      account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
      email_address: 'me@dropboxsign.com',
      is_locked: false,
      is_paid_hs: true,
      is_paid_hf: false,
      quotas: {
        api_signature_requests_left: 1250,
        documents_left: null,
        templates_left: null,
        sms_signatures_left: 1,
      },
      callback_url: null,
      role_code: null,
      locale: 'en-US',
    },
  },
}
export const AccountVerifyFoundResponseExample = {
  summary: 'Account Found',
  value: { account: { email_address: 'some_user@dropboxsign.com' } },
}
export const AccountVerifyNotFoundResponseExample = { summary: 'Account Not Found', value: {} }
export const ApiAppGetResponseExample = {
  summary: 'API App',
  value: {
    api_app: {
      callback_url: null,
      client_id: '0dd3b823a682527788c4e40cb7b6f7e9',
      created_at: 1436232339,
      domains: ['example.com'],
      is_approved: true,
      name: 'My Production App',
      oauth: {
        callback_url: 'https://example.com/oauth',
        scopes: ['basic_account_info', 'request_signature'],
        secret: '98891a1b59f312d04cd88e4e0c498d75',
      },
      owner_account: {
        account_id: 'dc5deeb9e10b044c591ef2475aafad1d1d3bd888',
        email_address: 'john@example.com',
      },
    },
  },
}
export const ApiAppListResponseExample = {
  summary: 'API App List',
  value: {
    api_apps: [
      {
        callback_url: null,
        client_id: '0dd3b823a682527788c4e40cb7b6f7e9',
        created_at: 1436232339,
        domains: ['example.com'],
        is_approved: true,
        name: 'My Production App',
        oauth: {
          callback_url: 'https://example.com/oauth',
          scopes: ['basic_account_info', 'request_signature'],
          secret: '98891a1b59f312d04cd88e4e0c498d75',
        },
        owner_account: {
          account_id: 'dc5deeb9e10b044c591ef2475aafad1d1d3bd888',
          email_address: 'john@example.com',
        },
      },
      {
        callback_url: null,
        client_id: 'bff6d867fafcca27554cf89b1ca98793',
        created_at: 1433458421,
        domains: ['example.com'],
        is_approved: false,
        name: 'My Other App',
        oauth: null,
        owner_account: {
          account_id: 'dc5deeb9e10b044c591ef2475aafad1d1d3bd888',
          email_address: 'john@example.com',
        },
      },
    ],
    list_info: { num_pages: 1, num_results: 2, page: 1, page_size: 20 },
  },
}
export const BulkSendJobGetResponseExample = {
  summary: 'Bulk Send Job',
  value: {
    bulk_send_job: {
      bulk_send_job_id: '6e683bc0369ba3d5b6f43c2c22a8031dbf6bd174',
      total: 1,
      is_creator: true,
      created_at: 1532640962,
    },
    list_info: { page: 1, num_pages: 1, num_results: 1, page_size: 20 },
    signature_requests: [
      {
        signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
        title: 'Purchase Agreement',
        subject: 'Purchase Agreement',
        message: 'Please sign and return.',
        is_complete: true,
        is_declined: false,
        has_error: false,
        custom_fields: [],
        response_data: [
          {
            api_id: '80c678_1',
            name: 'Needs Express Shipping',
            signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
            value: true,
            type: 'checkbox',
          },
          {
            api_id: '80c678_2',
            name: 'Shipping Address',
            signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
            value: '1212 Park Avenue',
            type: 'text',
          },
          {
            api_id: '80c678_3',
            name: 'DateSigned',
            signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
            value: '09/01/2012',
            type: 'text',
          },
        ],
        signing_url: null,
        signing_redirect_url: null,
        details_url:
          'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
        requester_email_address: 'me@dropboxsign.com',
        signatures: [
          {
            signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
            signer_email_address: 'john@example.com',
            signer_name: 'John Doe',
            signer_role: null,
            order: null,
            status_code: 'signed',
            signed_at: 1346521550,
            last_viewed_at: 1346521483,
            last_reminded_at: null,
            has_pin: false,
          },
        ],
        cc_email_addresses: [],
        bulk_send_job_id: '6e683bc0369ba3d5b6f43c2c22a8031dbf6bd174',
      },
    ],
  },
}
export const BulkSendJobListResponseExample = {
  summary: 'Bulk Send Job List',
  value: {
    list_info: { page: 1, num_pages: 1, num_results: 2, page_size: 20 },
    bulk_send_jobs: [
      {
        bulk_send_job_id: 'fef03f144d9384737a98ff2ca6c1fd9d7bc2239a',
        total: 250,
        is_creator: false,
        created_at: 1532740871,
      },
      {
        bulk_send_job_id: '6e683bc0369ba3d5b6f43c2c22a8031dbf6bd174',
        total: 1,
        is_creator: true,
        created_at: 1532640962,
      },
    ],
  },
}
export const EmbeddedEditUrlResponseExample = {
  summary: 'Embedded Edit URL',
  value: {
    embedded: {
      edit_url:
        'https://app.hellosign.com/editor/embeddedTemplate?token=70ca8e5779c9a931125db09f3170efc1&amp;root_snapshot_guids[]=a97ce534aec6cbe09e70cdd55112e31bd320ed00&amp;edited_template_guid=61a832ff0d8423f91d503e76bfbcc750f7417c78&amp;guid=56ecaf0659aa29215d2ee489c0c88ff8c9496099&amp;force_signer_input=1',
      expires_at: 1634313821,
    },
  },
}
export const EmbeddedSignUrlResponseExample = {
  summary: 'Embedded Sign URL',
  value: {
    embedded: {
      sign_url:
        'https://app.hellosign.com/editor/embeddedSign?signature_id=50e3542f738adfa7ddd4cbd4c00d2a8ab6e4194b&amp;token=b6b8e7deaf8f0b95c029dca049356d4a2cf9710a',
      expires_at: 1634313821,
    },
  },
}
export const Error400ResponseExample = {
  summary: 'Error 400 bad_request',
  value: {
    error: {
      error_msg: 'This value should not be blank',
      error_path: 'cc_email_addresses[0]',
      error_name: 'bad_request',
    },
  },
}
export const Error401ResponseExample = {
  summary: 'Error 401 unauthorized',
  value: {
    error: { error_msg: 'Unauthorized user. No credentials supplied.', error_name: 'unauthorized' },
  },
}
export const Error402ResponseExample = {
  summary: 'Error 402 payment_required',
  value: {
    error: {
      error_msg: 'You must upgrade to make additional requests.',
      error_name: 'payment_required',
    },
  },
}
export const Error403ResponseExample = {
  summary: 'Error 403 forbidden',
  value: {
    error: {
      error_msg: 'A paid API plan is required to access this endpoint.',
      error_name: 'forbidden',
    },
  },
}
export const Error404ResponseExample = {
  summary: 'Error 404 not_found',
  value: { error: { error_msg: 'Not found.', error_name: 'not_found' } },
}
export const Error409ResponseExample = {
  summary: 'Error 409 conflict',
  value: {
    error: {
      error_msg: 'An identical request is already being processed.',
      error_name: 'conflict',
    },
  },
}
export const Error410ResponseExample = {
  summary: 'Error 410 deleted',
  value: { error: { error_msg: 'This resource has been deleted.', error_name: 'deleted' } },
}
export const Error422ResponseExample = {
  summary: 'Error 422 unprocessable_entity',
  value: {
    error: { error_msg: 'This entity is unprocessable.', error_name: 'unprocessable_entity' },
  },
}
export const Error429ResponseExample = {
  summary: 'Error 429 exceeded_rate',
  value: { error: { error_msg: 'Too many requests.', error_name: 'exceeded_rate' } },
}
export const Error4XXResponseExample = {
  summary: 'Error 4XX failed_operation',
  value: {
    error: {
      error_msg: 'This value should not be blank',
      error_path: 'cc_email_addresses[0]',
      error_name: 'bad_request',
    },
  },
}
export const FaxGetResponseExample = {
  summary: 'Fax Response',
  value: {
    fax: {
      fax_id: 'c2e9691c85d9d6fa6ae773842e3680b2b8650f1d',
      title: 'example title',
      original_title: 'example original title',
      subject: 'example subject',
      message: 'example message',
      metadata: [],
      created_at: 1726774555,
      sender: 'me@dropboxsign.com',
      transmissions: [
        {
          recipient: 'recipient@dropboxsign.com',
          sender: 'me@dropboxsign.com',
          sent_at: 1723231831,
          status_code: 'success',
        },
      ],
      files_url: 'https://api.hellosign.com/v3/fax/files/2b388914e3ae3b738bd4e2ee2850c677e6dc53d2',
    },
  },
}
export const FaxLineResponseExample = {
  summary: 'Sample Fax Line Response',
  value: {
    fax_line: {
      number: '[FAX_NUMBER]',
      created_at: 1723231831,
      updated_at: 1723231831,
      accounts: [
        {
          account_id: 'c2e9691c85d9d6fa6ae773842e3680b2b8650f1d',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: false,
          is_paid_hf: true,
        },
      ],
    },
  },
}
export const FaxLineAreaCodeGetResponseExample = {
  summary: 'Sample Area Code Response',
  value: {
    area_codes: [
      209, 213, 310, 323, 408, 415, 424, 510, 530, 559, 562, 619, 626, 650, 657, 661, 669, 707, 714,
      747, 760, 805, 818, 831, 858, 909, 916, 925, 949, 951,
    ],
  },
}
export const FaxLineListResponseExample = {
  summary: 'Sample Fax Line List Response',
  value: {
    list_info: { num_pages: 1, num_results: 1, page: 1, page_size: 1 },
    fax_lines: [
      {
        number: '[FAX_NUMBER]',
        created_at: 1723231831,
        updated_at: 1723231831,
        accounts: [
          {
            account_id: 'c2e9691c85d9d6fa6ae773842e3680b2b8650f1d',
            email_address: 'me@dropboxsign.com',
            is_locked: false,
            is_paid_hs: false,
            is_paid_hf: true,
          },
        ],
      },
    ],
  },
}
export const FaxListResponseExample = {
  summary: 'Returns the properties and settings of multiple Faxes',
  value: {
    list_info: { num_pages: 1, num_results: 1, page: 1, page_size: 1 },
    faxes: [
      {
        fax_id: 'c2e9691c85d9d6fa6ae773842e3680b2b8650f1d',
        title: 'example title',
        original_title: 'example original title',
        subject: 'example subject',
        message: 'example message',
        metadata: [],
        created_at: 1726774555,
        sender: 'me@dropboxsign.com',
        transmissions: [
          {
            recipient: 'recipient@dropboxsign.com',
            sender: 'me@dropboxsign.com',
            sent_at: 1723231831,
            status_code: 'success',
          },
        ],
        files_url:
          'https://api.hellosign.com/v3/fax/files/2b388914e3ae3b738bd4e2ee2850c677e6dc53d2',
      },
    ],
  },
}
export const ReportCreateResponseExample = {
  summary: 'Report',
  value: {
    report: {
      success:
        'Your request is being processed. You will receive an email when the report is ready.',
      start_date: '09/01/2020',
      end_date: '09/02/2020',
      report_type: ['user_activity', 'document_status'],
    },
  },
}
export const SignatureRequestGetResponseExample = {
  summary: 'Get Signature Request',
  value: {
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: true,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [
        {
          api_id: '80c678_1',
          name: 'Needs Express Shipping',
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          value: true,
          type: 'checkbox',
        },
        {
          api_id: '80c678_2',
          name: 'Shipping Address',
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          value: '1212 Park Avenue',
          type: 'text',
        },
        {
          api_id: '80c678_3',
          name: 'DateSigned',
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          value: '09/01/2012',
          type: 'text',
        },
      ],
      signing_url: null,
      signing_redirect_url: null,
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
    },
  },
}
export const SignatureRequestListResponseExample = {
  summary: 'List Signature Requests',
  value: {
    list_info: { page: 1, num_pages: 1, num_results: 2, page_size: 20 },
    signature_requests: [
      {
        signature_request_id: 'd10338cad145e1cb68afc828',
        title: 'FHA',
        original_title: 'FHA',
        subject: 'FHA',
        message: 'Let me know if you two have any questions.',
        metadata: {},
        created_at: 1570471067,
        is_complete: false,
        is_declined: false,
        has_error: false,
        custom_fields: [],
        response_data: [],
        signing_url: 'https://app.hellosign.com/sign/d10338cad145e1cb68afc828',
        signing_redirect_url: null,
        details_url: 'https://app.hellosign.com/home/manage?guid=d10338cad145e1cb68afc828',
        requester_email_address: 'me@dropboxsign.com',
        signatures: [
          {
            signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
            signer_email_address: 'george-jetson@example.com',
            signer_name: 'George Jetson',
            signer_role: null,
            order: 0,
            status_code: 'awaiting_signature',
            signed_at: null,
            last_viewed_at: null,
            last_reminded_at: null,
            has_pin: false,
            has_sms_auth: false,
          },
          {
            signature_id: '616629ed37f8588d28600be17ab5d6b7',
            signer_email_address: 'jane-jetson@example.com',
            signer_name: 'Jane Jetson',
            signer_role: null,
            order: 1,
            status_code: 'awaiting_signature',
            signed_at: null,
            last_viewed_at: null,
            last_reminded_at: null,
            has_pin: false,
            has_sms_auth: false,
          },
        ],
        cc_email_addresses: ['stan@example.com'],
      },
      {
        signature_request_id: 'fa5c8a0b0f492d768749333a',
        title: 'Purchase Agreement',
        original_title: 'Purchase Agreement',
        subject: 'Purchase Agreement',
        message: 'Please sign and return.',
        metadata: {},
        is_complete: true,
        is_declined: false,
        has_error: false,
        custom_fields: [],
        response_data: [
          {
            api_id: 'uniqueIdHere_1',
            name: 'Needs Express Shipping',
            signature_id: '5687fb7bd5aaacb1689728762b600c74',
            value: true,
            type: 'checkbox',
          },
          {
            api_id: 'uniqueIdHere_2',
            name: 'Shipping Address',
            signature_id: '5687fb7bd5aaacb1689728762b600c74',
            value: '1212 Park Avenue',
            type: 'text',
          },
          {
            api_id: 'uniqueIdHere_3',
            name: 'DateSigned',
            signature_id: '5687fb7bd5aaacb1689728762b600c74',
            value: '09/01/2012',
            type: 'date_signed',
          },
        ],
        signing_url: null,
        signing_redirect_url: null,
        details_url: 'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333a',
        requester_email_address: 'me@dropboxsign.com',
        signatures: [
          {
            signature_id: '5687fb7bd5aaacb1689728762b600c74',
            signer_email_address: 'john@example.com',
            signer_name: 'John Doe',
            signer_role: null,
            order: null,
            status_code: 'signed',
            signed_at: 1346521550,
            last_viewed_at: 1346521483,
            last_reminded_at: null,
          },
        ],
        cc_email_addresses: [],
      },
    ],
  },
}
export const AccountUpdateResponseExample = {
  summary: 'Account Update',
  value: {
    account: {
      account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
      email_address: 'me@dropboxsign.com',
      is_locked: false,
      is_paid_hs: true,
      is_paid_hf: false,
      quotas: {
        api_signature_requests_left: 1250,
        documents_left: null,
        templates_left: null,
        sms_signatures_left: 1,
      },
      callback_url: 'https://www.example.com/callback',
      role_code: null,
      locale: 'en-US',
    },
  },
}
export const OAuthTokenGenerateResponseExample = {
  summary: 'Retrieving the OAuth token',
  value: {
    access_token: 'NWNiOTMxOGFkOGVjMDhhNTAxZN2NkNjgxMjMwOWJiYTEzZTBmZGUzMjMThhMzYyMzc=',
    token_type: 'Bearer',
    refresh_token: 'hNTI2MTFmM2VmZDQxZTZjOWRmZmFjZmVmMGMyNGFjMzI2MGI5YzgzNmE3',
    expires_in: 86400,
    state: '900e06e2',
  },
}
export const OAuthTokenRefreshResponseExample = {
  summary: 'Refresh an existing OAuth token',
  value: {
    access_token: 'MDZhYzBlMGI1YzQ0ZjI1ZjYzYmUyNmMzZWQ5ZGNmOGYyNmQxMmMyMmQ2NmNiY2M3NW=',
    expires_in: 86400,
    refresh_token: 'hNTI2MTFmM2VmZDQxZTZjOWRmZmFjZmVmMGMyNGFjMzI2MGI5YzgzNmE3',
    token_type: 'Bearer',
  },
}
export const ApiAppCreateResponseExample = {
  summary: 'API App',
  value: {
    api_app: {
      callback_url: null,
      client_id: '0dd3b823a682527788c4e40cb7b6f7e9',
      created_at: 1436232339,
      domains: ['example.com'],
      is_approved: false,
      name: 'My Production App',
      oauth: {
        callback_url: 'https://example.com/oauth',
        scopes: ['basic_account_info', 'request_signature'],
        secret: '98891a1b59f312d04cd88e4e0c498d75',
      },
      owner_account: {
        account_id: 'dc5deeb9e10b044c591ef2475aafad1d1d3bd888',
        email_address: 'john@example.com',
      },
      white_labeling_options: {
        primary_button_color: '#00b3e6',
        primary_button_text_color: '#ffffff',
      },
    },
  },
}
export const ApiAppUpdateResponseExample = {
  summary: 'API App Update',
  value: {
    api_app: {
      callback_url: 'https://example.com/dropboxsign',
      client_id: '0dd3b823a682527788c4e40cb7b6f7e9',
      created_at: 1436232339,
      domains: ['example.com'],
      is_approved: false,
      name: 'New Name',
      oauth: {
        callback_url: 'https://example.com/oauth',
        scopes: ['basic_account_info', 'request_signature'],
        secret: '98891a1b59f312d04cd88e4e0c498d75',
      },
      owner_account: {
        account_id: 'dc5deeb9e10b044c591ef2475aafad1d1d3bd888',
        email_address: 'john@example.com',
      },
      white_labeling_options: {
        primary_button_color: '#00b3e6',
        primary_button_text_color: '#ffffff',
      },
    },
  },
}
export const SignatureRequestCreateEmbeddedResponseExample = {
  summary: 'Create Embedded Signature Request',
  value: {
    signature_request: {
      signature_request_id: 'a9f4825edef25f47e7b4c14ce8100d81d1693160',
      title: 'NDA with Acme Co.',
      original_title: 'The NDA we talked about',
      subject: 'The NDA we talked about',
      message:
        'Please sign this NDA and then we can discuss more. Let me know if you have any questions.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      details_url:
        'https://app.hellosign.com/home/manage?guid=a9f4825edef25f47e7b4c14ce8100d81d1693160',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'jack@example.com',
          signer_name: 'Jack',
          signer_role: null,
          order: 0,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
        {
          signature_id: '616629ed37f8588d28600be17ab5d6b7',
          signer_email_address: 'jill@example.com',
          signer_name: 'Jill',
          signer_role: null,
          order: 1,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@dropboxsign.com'],
    },
  },
}
export const SignatureRequestCreateEmbeddedWithTemplateResponseExample = {
  summary: 'Create Embedded Signature Request With Template',
  value: {
    signature_request: {
      signature_request_id: '17d163069282df5eb63857d31ff4a3bffa9e46c0',
      title: 'Purchase Order',
      original_title: 'Purchase Order',
      subject: 'Purchase Order',
      metadata: {},
      message: 'Glad we could come to an agreement.',
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [
        { name: 'Cost', value: '$20,000', type: 'text', editor: 'Client', required: true },
      ],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      details_url:
        'https://app.hellosign.com/home/manage?guid=17d163069282df5eb63857d31ff4a3bffa9e46c0',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'george@example.com',
          signer_name: 'George',
          signer_role: 'Client',
          order: null,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: ['accounting@dropboxsign.com'],
    },
  },
}
export const SignatureRequestFilesResponseExample = {
  summary: 'Signature Requests Files',
  value: {
    file_url:
      'https://s3.amazonaws.com/hellofax_uploads/super_groups/2016/03/18/9aba07a585d7e223b4f137c8981c5e5892893c00/merged-completed.pdf?AWSAccessKeyId=EXAMPLE_ACCESS_KEY_ID&amp;Expires=1452868903&amp;Signature=EXAMPLE_SIGNATURE',
    expires_at: 1458605123,
  },
}
export const SignatureRequestReleaseHoldResponseExample = {
  summary: 'Send Signature Release Hold',
  value: {
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'ok',
      subject: 'ok',
      message: null,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: 'https://app.hellosign.com/sign/fa5c8a0b0f492d768749333ad6fcc214c111e967',
      signing_redirect_url: null,
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '5687fb7bd5aaacb1689728762b600c74',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          order: 0,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: 1346616433,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
    },
  },
}
export const SignatureRequestRemindResponseExample = {
  summary: 'Send Signature Request Reminder',
  value: {
    signature_request: {
      signature_request_id: '2f9781e1a8e2045224d808c153c2e1d3df6f8f2f',
      title: 'ok',
      original_title: 'ok',
      subject: 'ok',
      metadata: {},
      message: null,
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: 'https://app.hellosign.com/sign/2f9781e1a8e2045224d808c153c2e1d3df6f8f2f',
      signing_redirect_url: null,
      details_url:
        'https://app.hellosign.com/home/manage?guid=2f9781e1a8e2045224d808c153c2e1d3df6f8f2f',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '5687fb7bd5aaacb1689728762b600c74',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          order: 0,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: 1346616433,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
    },
  },
}
export const SignatureRequestSendResponseExample = {
  summary: 'Send Signature Request',
  value: {
    signature_request: {
      signature_request_id: '2b388914e3ae3b738bd4e2ee2850c677e6dc53d2',
      title: 'NDA with Acme Co.',
      original_title: 'The NDA we talked about',
      subject: 'The NDA we talked about',
      message:
        'Please sign this NDA and then we can discuss more. Let me know if you have any questions.',
      test_mode: true,
      metadata: { custom_id: '1234', custom_text: 'NDA #9' },
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: 'https://app.hellosign.com/sign/2b388914e3ae3b738bd4e2ee2850c677e6dc53d2',
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2b388914e3ae3b738bd4e2ee2850c677e6dc53d2',
      details_url:
        'https://app.hellosign.com/home/manage?guid=2b388914e3ae3b738bd4e2ee2850c677e6dc53d2',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'jack@example.com',
          signer_name: 'Jack',
          signer_role: null,
          order: 0,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
        {
          signature_id: '616629ed37f8588d28600be17ab5d6b7',
          signer_email_address: 'jill@example.com',
          signer_name: 'Jill',
          signer_role: null,
          order: 1,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: ['lawyer1@dropboxsign.com', 'lawyer2@example.com'],
      attachments: [
        {
          id: 'id_1',
          signer: '1',
          name: 'Attachment #1',
          required: true,
          instructions: 'Instructions #1',
          uploaded_at: 1650398513,
        },
        {
          id: 'id_2',
          signer: '2',
          name: 'Attachment #2',
          required: true,
          instructions: null,
          uploaded_at: null,
        },
      ],
      template_ids: null,
    },
  },
}
export const SignatureRequestSendWithTemplateResponseExample = {
  summary: 'Send Signature Request With Template',
  value: {
    signature_request: {
      signature_request_id: '17d163069282df5eb63857d31ff4a3bffa9e46c0',
      title: 'Purchase Order',
      original_title: 'Purchase Order',
      subject: 'Purchase Order',
      metadata: {},
      message: 'Glad we could come to an agreement.',
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [
        { name: 'Cost', value: '$20,000', type: 'text', editor: 'Client', required: true },
      ],
      response_data: [],
      signing_url: 'https://app.hellosign.com/sign/17d163069282df5eb63857d31ff4a3bffa9e46c0',
      signing_redirect_url: null,
      details_url:
        'https://app.hellosign.com/home/manage?guid=17d163069282df5eb63857d31ff4a3bffa9e46c0',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '10ab1cd037d9b6cba7975d61ff428c8d',
          signer_email_address: 'george@example.com',
          signer_name: 'George',
          signer_role: 'Client',
          order: null,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: ['accounting@dropboxsign.com'],
    },
  },
}
export const SignatureRequestUpdateResponseExample = {
  summary: 'Signature Request Update',
  value: {
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      subject: 'Purchase Agreement',
      message: 'Please sign and return.',
      created_at: 1570471067,
      is_complete: true,
      has_error: false,
      custom_fields: [],
      signing_url: null,
      signing_redirect_url: null,
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'danaerys@mereen.gov.ws',
          signer_name: 'Danaerys Stormborn',
          signer_role: null,
          order: null,
          status_code: 'awaiting_signature',
          signed_at: null,
          last_viewed_at: null,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
    },
  },
}
export const SignatureRequestBulkSendWithTemplateResponseExample = {
  summary: 'Send Signature Request With Template',
  value: {
    bulk_send_job: {
      bulk_send_job_id: '4bce667844dc3711d05e7aa4a1b5a6b64b738b2b',
      total: 1,
      is_creator: true,
      created_at: 1532640962,
    },
  },
}
export const SignatureRequestBulkCreateEmbeddedWithTemplateResponseExample = {
  summary: 'Bulk Send Create Embedded Signature Request With Template',
  value: {
    bulk_send_job: {
      bulk_send_job_id: 'ccaf88244ef006b6e31ebba5ed4cb53b3131d9ac',
      total: 3,
      is_creator: true,
      created_at: 1543556038,
    },
  },
}
export const TeamCreateResponseExample = {
  summary: 'Team Create',
  value: {
    team: {
      name: 'New Team Name',
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: { templates_left: null, documents_left: null, api_signature_requests_left: 1250 },
          role_code: 'a',
        },
      ],
      invited_accounts: [],
      invited_emails: [],
    },
  },
}
export const TeamMembersResponseExample = {
  summary: 'Team Members List',
  value: {
    list_info: { page: 1, num_pages: 1, num_results: 2, page_size: 20 },
    members: [
      {
        account_id: 'bb7e16df3cf8944a059ae908ba914539c1ce3d13',
        email_address: 'team-admin@example.com',
        role: 'Admin',
      },
      {
        account_id: '29b09ebad6013a2b56cda80ccdc25847158e06a8',
        email_address: 'developer@example.com',
        role: 'Developer',
      },
    ],
  },
}
export const TeamRemoveMemberResponseExample = {
  summary: 'Team Remove Member',
  value: {
    team: {
      name: 'Team Dropbox Sign',
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: { templates_left: null, documents_left: null, api_signature_requests_left: 1250 },
          role_code: 'a',
        },
      ],
      invited_accounts: [
        {
          account_id: '8e239b5a50eac117fdd9a0e2359620aa57cb2463',
          email_address: 'george@hellofax.com',
          is_locked: false,
          is_paid_hs: false,
          is_paid_hf: false,
          quotas: { templates_left: 0, documents_left: 3, api_signature_requests_left: 0 },
        },
      ],
      invited_emails: ['invite_1@example.com', 'invite_2@example.com', 'invite_3@example.com'],
    },
  },
}
export const TeamUpdateResponseExample = {
  summary: 'Team Update',
  value: {
    team: {
      name: 'New Team Name',
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: { templates_left: null, documents_left: null, api_signature_requests_left: 1250 },
          role_code: 'a',
        },
      ],
      invited_accounts: [
        {
          account_id: '8e239b5a50eac117fdd9a0e2359620aa57cb2463',
          email_address: 'george@hellofax.com',
          is_locked: false,
          is_paid_hs: false,
          is_paid_hf: false,
          quotas: { templates_left: 0, documents_left: 3, api_signature_requests_left: 0 },
        },
      ],
      invited_emails: ['invite_1@example.com', 'invite_2@example.com', 'invite_3@example.com'],
    },
  },
}
export const TeamDoesNotExistResponseExample = {
  summary: 'Team Does Not Exist',
  value: { error: { error_msg: 'Team does not exist', error_name: 'not_found' } },
}
export const TemplateAddUserResponseExample = {
  summary: 'Add User to Template',
  value: {
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_creator: true,
      is_embedded: false,
      can_edit: true,
      metadata: {},
      is_locked: false,
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              signer: '1',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              signer: '2',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              signer: '1',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              signer: '2',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              signer: '1',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [
            {
              name: 'Effective Date',
              type: 'text',
              signer: null,
              x: 378,
              y: 36,
              width: 84,
              height: 14,
              required: false,
              api_id: '78083014-32d8-4b5b-b65e-fe6010f3be64',
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 22 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
          ],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: {
            templates_left: null,
            documents_left: 3600000,
            api_signature_requests_left: 0,
            sms_verifications_left: 300000,
          },
        },
        {
          account_id: '',
          email_address: 'teammate@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: {
            templates_left: null,
            documents_left: 3600000,
            api_signature_requests_left: 0,
            sms_verifications_left: 300000,
          },
        },
      ],
    },
  },
}
export const TemplateFilesResponseExample = {
  summary: 'Template Files',
  value: {
    file_url:
      'https://s3.amazonaws.com/hellofax_uploads/super_groups/2016/03/18/9aba07a585d7e223b4f137c8981c5e5892893c00/merged-completed.pdf?AWSAccessKeyId=EXAMPLE_ACCESS_KEY_ID&amp;Expires=1452868903&amp;Signature=EXAMPLE_SIGNATURE',
    expires_at: 1458605123,
  },
}
export const TemplateRemoveUserResponseExample = {
  summary: 'Remove User from Template',
  value: {
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_creator: true,
      is_embedded: false,
      can_edit: true,
      metadata: {},
      is_locked: false,
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              signer: '1',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              signer: '2',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              signer: '1',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              signer: '2',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              signer: '1',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [
            {
              name: 'Effective Date',
              type: 'text',
              signer: null,
              x: 378,
              y: 36,
              width: 84,
              height: 14,
              required: false,
              api_id: '78083014-32d8-4b5b-b65e-fe6010f3be64',
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 22 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
          ],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: {
            templates_left: null,
            documents_left: 3600000,
            api_signature_requests_left: 0,
            sms_verifications_left: 300000,
          },
        },
      ],
    },
  },
}
export const UnclaimedDraftCreateEmbeddedResponseExample = {
  summary: 'Unclaimed Draft Create Embedded',
  value: {
    unclaimed_draft: {
      claim_url:
        'https://embedded.hellosign.com/prep-and-send/embedded-request?cached_params_token=30c4d8df776038c2fa5f7094c3718937',
      signing_redirect_url: null,
      expires_at: 1414093891,
      test_mode: true,
      signature_request_id: '340e9843ac552b5170ee9c374d67e312f53ca129',
      requesting_redirect_url: null,
    },
  },
}
export const UnclaimedDraftCreateEmbeddedWithTemplateResponseExample = {
  summary: 'Unclaimed Draft Create Embedded With Template',
  value: {
    unclaimed_draft: {
      claim_url:
        'https://embedded.hellosign.com/prep-and-send/embedded-request?cached_params_token=30c4d8df776038c2fa5f7094c3718937',
      signature_request_id: '8e55b3880c62497791dda0f3b4181cfd95f7ddb4',
      signing_redirect_url: null,
      requesting_redirect_url: null,
      test_mode: true,
    },
  },
}
export const UnclaimedDraftEditAndResendExample = {
  summary: 'Unclaimed Draft Edit and Resend',
  value: {
    unclaimed_draft: {
      claim_url:
        'https://embedded.hellosign.com/prep-and-send/embedded-request?cached_params_token=30c4d8df776038c2fa5f7094c3718937',
      signature_request_id: '8e55b3880c62497791dda0f3b4181cfd95f7ddb4',
      signing_redirect_url: null,
      requesting_redirect_url: null,
      test_mode: true,
      expires_at: 1414093891,
    },
  },
}
export const TeamGetResponseExample = {
  summary: 'Team Get',
  value: {
    team: {
      name: 'Team Dropbox Sign',
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: { templates_left: null, documents_left: null, api_signature_requests_left: 1250 },
          role_code: 'a',
        },
        {
          account_id: 'd3d3d7b98d80b67d07740df7cdfd1f49fa8e2b82',
          email_address: 'teammate@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: { templates_left: null, documents_left: null, api_signature_requests_left: 1250 },
          role_code: 'm',
        },
      ],
      invited_accounts: [
        {
          account_id: '8e239b5a50eac117fdd9a0e2359620aa57cb2463',
          email_address: 'george@hellofax.com',
          is_locked: false,
          is_paid_hs: false,
          is_paid_hf: false,
          quotas: { templates_left: 0, documents_left: 3, api_signature_requests_left: 0 },
        },
      ],
      invited_emails: ['invite_1@example.com', 'invite_2@example.com', 'invite_3@example.com'],
    },
  },
}
export const TeamGetInfoResponseExample = {
  summary: 'Team Get Info',
  value: {
    team: {
      team_id: '4fea99bfcf2b26bfccf6cea3e127fb8bb74d8d9c',
      name: 'Team A',
      num_sub_teams: 4,
      num_members: 0,
      parent_team: { team_id: '89dc8eea8361bf7dc760b09004856a9d4eae8faa', name: 'Root Team' },
    },
  },
}
export const TeamInvitesResponseExample = {
  summary: 'Team Invites',
  value: {
    team_invites: [
      {
        email_address: 'user@dropboxsign.com',
        team_id: 'e51f544655faa0f79e2a811c94eacaadf854162c',
        role: 'Member',
        sent_at: 1663261509,
        redeemed_at: null,
        expires_at: 1663263958,
      },
    ],
  },
}
export const TeamAddMemberResponseExample = {
  summary: 'Team Add Member',
  value: {
    team: {
      name: 'New Team Name',
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: { templates_left: null, documents_left: null, api_signature_requests_left: 1250 },
          role_code: 'a',
        },
      ],
      invited_accounts: [
        {
          account_id: '8e239b5a50eac117fdd9a0e2359620aa57cb2463',
          email_address: 'george@hellofax.com',
          is_locked: false,
          is_paid_hs: false,
          is_paid_hf: false,
          quotas: { templates_left: 0, documents_left: 3, api_signature_requests_left: 0 },
        },
      ],
      invited_emails: ['invite_1@example.com', 'invite_2@example.com', 'invite_3@example.com'],
    },
  },
}
export const TeamSubTeamsResponseExample = {
  summary: 'Team Sub Teams List',
  value: {
    list_info: { page: 1, num_pages: 1, num_results: 4, page_size: 20 },
    sub_teams: [
      { team_id: '29b09ebad6013a2b56cda80ccdc25847158e06a8', name: 'Team A' },
      { team_id: 'd6218f881ec36ae628507fa60c8099934730b7ca', name: 'Team B' },
    ],
  },
}
export const TemplateCreateResponseExample = {
  summary: 'Create Template',
  value: {
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_creator: true,
      is_embedded: false,
      can_edit: true,
      metadata: {},
      is_locked: false,
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              signer: '1',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              signer: '2',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              signer: '1',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              signer: '2',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              signer: '1',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [
            {
              name: 'Effective Date',
              type: 'text',
              signer: null,
              x: 378,
              y: 36,
              width: 84,
              height: 14,
              required: false,
              api_id: '78083014-32d8-4b5b-b65e-fe6010f3be64',
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 22 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
          ],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: {
            templates_left: null,
            documents_left: 3600000,
            api_signature_requests_left: 0,
            sms_verifications_left: 300000,
          },
        },
      ],
    },
  },
}
export const TemplateCreateEmbeddedDraftResponseExample = {
  summary: 'Create Embedded Draft Template',
  value: {
    template: {
      template_id: '61a832ff0d8423f91d503e76bfbcc750f7417c78',
      edit_url:
        'https://app.hellosign.com/editor/embeddedTemplate?token=8d80ead273a0405d6844005a20beb99b&amp;root_snapshot_guids%5B0%5D=74cc144a76afa5bdca3378278e9a6ac3c2947c92&amp;snapshot_access_guids%5B0%5D=9ceac764&amp;guid=61a832ff0d8423f91d503e76bfbcc750f7417c78',
      expires_at: 1427306768,
    },
  },
}
export const TemplateGetResponseExample = {
  summary: 'Get Template',
  value: {
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_creator: true,
      is_embedded: false,
      can_edit: true,
      metadata: {},
      is_locked: false,
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              signer: '1',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              signer: '2',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              signer: '1',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              signer: '2',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              signer: '2',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              signer: '1',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [
            {
              name: 'Effective Date',
              type: 'text',
              signer: null,
              x: 378,
              y: 36,
              width: 84,
              height: 14,
              required: false,
              api_id: '78083014-32d8-4b5b-b65e-fe6010f3be64',
              group: null,
              avg_text_length: { num_lines: 1, num_chars_per_line: 22 },
              isMultiline: false,
              originalFontSize: 12,
              fontFamily: 'arial',
            },
          ],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
          is_locked: false,
          is_paid_hs: true,
          is_paid_hf: false,
          quotas: {
            templates_left: null,
            documents_left: 3600000,
            api_signature_requests_left: 0,
            sms_verifications_left: 300000,
          },
        },
      ],
    },
  },
}
export const TemplateListResponseExample = {
  summary: 'List Templates',
  value: {
    list_info: { page: 1, num_pages: 1, num_results: 2, page_size: 20 },
    templates: [
      {
        template_id: 'c26b8a16784a872da37ea946b9ddec7c1e11dff6',
        title: 'Purchase order',
        message: '',
        updated_at: 1570471067,
        is_creator: false,
        is_embedded: false,
        can_edit: true,
        metadata: {},
        is_locked: false,
        signer_roles: [{ name: 'Client' }],
        cc_roles: [{ name: 'Accounting' }],
        documents: [
          {
            index: 0,
            name: 'purchase_order.pdf',
            field_groups: [],
            form_fields: [],
            custom_fields: [
              {
                name: 'Cost',
                type: 'text',
                signer: null,
                x: 378,
                y: 36,
                width: 84,
                height: 14,
                required: false,
                api_id: 'b0e195cf-fb85-4dd4-94ab-6f62450c7059',
                group: null,
                avg_text_length: { num_lines: 1, num_chars_per_line: 22 },
                isMultiline: false,
                originalFontSize: 12,
                fontFamily: 'arial',
              },
            ],
          },
        ],
        accounts: [
          {
            account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
            email_address: 'me@dropboxsign.com',
            is_locked: false,
            is_paid_hs: true,
            is_paid_hf: false,
            quotas: {
              templates_left: null,
              documents_left: 3600000,
              api_signature_requests_left: 0,
              sms_verifications_left: 300000,
            },
          },
        ],
      },
      {
        template_id: 'f57db65d3f933b5316d398057a36176831451a35',
        title: 'Mutual NDA',
        message: 'Please sign this NDA as soon as possible.',
        updated_at: 1570471067,
        is_creator: true,
        is_embedded: false,
        can_edit: true,
        metadata: {},
        is_locked: false,
        signer_roles: [
          { name: 'Outside Vendor', order: 0 },
          { name: 'Internal Manager', order: 1 },
        ],
        cc_roles: [{ name: 'Corporate Attorney' }],
        documents: [
          {
            index: 0,
            name: 'mutual_nda.pdf',
            field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
            form_fields: [
              {
                api_id: 'b65e03_10',
                name: 'DepartmentA',
                type: 'checkbox',
                signer: '1',
                x: 117,
                y: 19,
                width: 15,
                height: 15,
                required: false,
                group: 'group1',
              },
              {
                api_id: 'b65e03_11',
                name: 'DepartmentB',
                type: 'checkbox',
                signer: '2',
                x: 118,
                y: 41,
                width: 15,
                height: 15,
                required: false,
                group: 'group1',
              },
              {
                api_id: '0ec7a7_1',
                name: 'VendorName',
                type: 'text',
                signer: '1',
                x: 160,
                y: 141,
                width: 80,
                height: 30,
                required: true,
                group: null,
                avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
                isMultiline: false,
                originalFontSize: 12,
                fontFamily: 'arial',
              },
              {
                api_id: '0ec7a7_2',
                name: 'VendorTitle',
                type: 'text',
                signer: '2',
                x: 160,
                y: 181,
                width: 80,
                height: 30,
                required: true,
                group: null,
                avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
                isMultiline: false,
                originalFontSize: 12,
                fontFamily: 'arial',
              },
              {
                api_id: '0ec7a7_3',
                name: 'ManagerName',
                type: 'text',
                signer: '2',
                x: 160,
                y: 221,
                width: 80,
                height: 30,
                required: true,
                group: null,
                avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
                isMultiline: false,
                originalFontSize: 12,
                fontFamily: 'arial',
              },
              {
                api_id: '0ec7a7_4',
                name: 'ManagerTitle',
                type: 'text',
                signer: '2',
                x: 160,
                y: 251,
                width: 80,
                height: 30,
                required: true,
                group: null,
                avg_text_length: { num_lines: 1, num_chars_per_line: 19 },
                isMultiline: false,
                originalFontSize: 12,
                fontFamily: 'arial',
              },
              {
                api_id: '0ec7a7_5',
                name: 'DateSigned',
                type: 'date_signed',
                signer: '1',
                x: 523,
                y: 28,
                width: 105,
                height: 16,
                required: true,
                group: null,
              },
            ],
            custom_fields: [
              {
                name: 'Effective Date',
                type: 'text',
                signer: null,
                x: 378,
                y: 36,
                width: 84,
                height: 14,
                required: false,
                api_id: '78083014-32d8-4b5b-b65e-fe6010f3be64',
                group: null,
                avg_text_length: { num_lines: 1, num_chars_per_line: 22 },
                isMultiline: false,
                originalFontSize: 12,
                fontFamily: 'arial',
              },
            ],
          },
        ],
        accounts: [
          {
            account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
            email_address: 'me@dropboxsign.com',
            is_locked: false,
            is_paid_hs: true,
            is_paid_hf: false,
            quotas: {
              templates_left: null,
              documents_left: 3600000,
              api_signature_requests_left: 0,
              sms_verifications_left: 300000,
            },
          },
        ],
      },
    ],
  },
}
export const TemplateUpdateFilesResponseExample = {
  summary: 'Update Template Files',
  value: { template: { template_id: 'f57db65d3f933122019888057a36176831451a35' } },
}
export const UnclaimedDraftCreateResponseExample = {
  summary: 'Unclaimed Draft Create',
  value: {
    unclaimed_draft: {
      claim_url:
        'https://app.hellosign.com/send/resendDocs?root_snapshot_guids[]=7f967b7d06e154394eab693febedf61e8ebe49eb&amp;snapshot_access_guids[]=fb848631&amp;root_snapshot_guids[]=7aedaf31e12edf9f2672a0b2ddf028aca670e101&amp;snapshot_access_guids[]=f398ef87',
      signing_redirect_url: null,
      expires_at: 1414093891,
      test_mode: true,
    },
  },
}
export const EventCallbackAccountSignatureRequestSentExample = {
  summary: 'Example: signature_request_sent',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_sent',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackAccountTemplateCreatedExample = {
  summary: 'Example: template_created',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'template_created',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_embedded: false,
      metadata: {},
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [{ name: 'Effective Date', type: 'text' }],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
        },
      ],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackAppAccountConfirmedExample = {
  summary: 'Example: account_confirmed',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'account_confirmed',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: null,
        reported_for_app_id: '5b6eac0ac5f82db0cf5f394ce4f6b150',
      },
    },
    account: {
      account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
      email_address: 'me@dropboxsign.com',
      is_locked: false,
      is_paid_hs: true,
      is_paid_hf: false,
      quotas: { api_signature_requests_left: 1250, documents_left: null, templates_left: null },
      callback_url: null,
      role_code: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackAppSignatureRequestSentExample = {
  summary: 'Example: signature_request_sent',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_sent',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: null,
        reported_for_app_id: '5b6eac0ac5f82db0cf5f394ce4f6b150',
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: '5b6eac0ac5f82db0cf5f394ce4f6b150',
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackAppTemplateCreatedExample = {
  summary: 'Example: template_created',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'template_created',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: null,
        reported_for_app_id: '5b6eac0ac5f82db0cf5f394ce4f6b150',
      },
    },
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_embedded: false,
      metadata: {},
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [{ name: 'Effective Date', type: 'text' }],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
        },
      ],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestViewedExample = {
  summary: 'Signature Request Viewed Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_viewed',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestSignedExample = {
  summary: 'Signature Request Signed Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_signed',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestSignerRemovedExample = {
  summary: 'Signature Request Signer Removed Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_signer_removed',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestDownloadableExample = {
  summary: 'Signature Request Downloadable Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_downloadable',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: true,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestSentExample = {
  summary: 'Signature Request Sent Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_sent',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestAllSignedExample = {
  summary: 'Signature Request All Signed Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_all_signed',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: true,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestInvalidExample = {
  summary: 'Signature Request Invalid Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_invalid',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: true,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestEmailBounceExample = {
  summary: 'Signature Request Email Bounce Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_email_bounce',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestRemindExample = {
  summary: 'Signature Request Remind Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_remind',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestIncompleteQesExample = {
  summary: 'Signature Request Incomplete QES Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_incomplete_qes',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestDestroyedExample = {
  summary: 'Signature Request Destroyed Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_destroyed',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestCanceledExample = {
  summary: 'Signature Request Canceled Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_canceled',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestDeclinedExample = {
  summary: 'Signature Request Declined Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_declined',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: true,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestExpiredExample = {
  summary: 'Signature Request Expired Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_expired',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestReassignedExample = {
  summary: 'Signature Request Reassigned Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_reassigned',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignatureRequestPreparedExample = {
  summary: 'Signature Request Prepared Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'signature_request_prepared',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: false,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackAccountConfirmedExample = {
  summary: 'Account Confirmed Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'account_confirmed',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    account: {
      account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
      email_address: 'me@dropboxsign.com',
      is_locked: false,
      is_paid_hs: true,
      is_paid_hf: false,
      quotas: { api_signature_requests_left: 1250, documents_left: null, templates_left: null },
      callback_url: null,
      role_code: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackUnknownErrorExample = {
  summary: 'Unknown Error Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'unknown_error',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: true,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFileErrorExample = {
  summary: 'File Error Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'file_error',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: true,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackTemplateCreatedExample = {
  summary: 'Template Created Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'template_created',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_embedded: false,
      metadata: {},
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [{ name: 'Effective Date', type: 'text' }],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
        },
      ],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackTemplateErrorExample = {
  summary: 'Template Error Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'template_error',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    template: {
      template_id: 'f57db65d3f933b5316d398057a36176831451a35',
      title: 'Mutual NDA',
      message: 'Please sign this NDA as soon as possible.',
      updated_at: 1570471067,
      is_embedded: false,
      metadata: {},
      signer_roles: [
        { name: 'Outside Vendor', order: 0 },
        { name: 'Internal Manager', order: 1 },
      ],
      cc_roles: [{ name: 'Corporate Attorney' }],
      documents: [
        {
          index: 0,
          name: 'mutual_nda.pdf',
          field_groups: [{ name: 'group1', rule: 'require_1-ormore' }],
          form_fields: [
            {
              api_id: 'b65e03_10',
              name: 'DepartmentA',
              type: 'checkbox',
              x: 117,
              y: 19,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: 'b65e03_11',
              name: 'DepartmentB',
              type: 'checkbox',
              x: 118,
              y: 41,
              width: 15,
              height: 15,
              required: false,
              group: 'group1',
            },
            {
              api_id: '0ec7a7_1',
              name: 'VendorName',
              type: 'text',
              x: 160,
              y: 141,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_2',
              name: 'VendorTitle',
              type: 'text',
              x: 160,
              y: 181,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_3',
              name: 'ManagerName',
              type: 'text',
              x: 160,
              y: 221,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_4',
              name: 'ManagerTitle',
              type: 'text',
              x: 160,
              y: 251,
              width: 80,
              height: 30,
              required: true,
              group: null,
            },
            {
              api_id: '0ec7a7_5',
              name: 'DateSigned',
              type: 'date_signed',
              x: 523,
              y: 28,
              width: 105,
              height: 16,
              required: true,
              group: null,
            },
          ],
          custom_fields: [{ name: 'Effective Date', type: 'text' }],
        },
      ],
      accounts: [
        {
          account_id: '5008b25c7f67153e57d5a357b1687968068fb465',
          email_address: 'me@dropboxsign.com',
        },
      ],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackSignUrlInvalidExample = {
  summary: 'Sign URL Invalid Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'sign_url_invalid',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: 'ad4d8a769b555fa5ef38691465d426682bf2c992',
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    signature_request: {
      signature_request_id: 'fa5c8a0b0f492d768749333ad6fcc214c111e967',
      title: 'Purchase Agreement',
      original_title: 'Purchase Agreement',
      subject: 'Purchase Agreement we talked about',
      message: 'Please sign and return.',
      metadata: {},
      created_at: 1570471067,
      is_complete: false,
      is_declined: false,
      has_error: true,
      custom_fields: [],
      response_data: [],
      signing_url: null,
      signing_redirect_url: null,
      files_url:
        'https://api.hellosign.com/v3/signature_request/files/2d055d5449fcbf016f5ebf0cf967bdd2bc42494f',
      details_url:
        'https://app.hellosign.com/home/manage?guid=fa5c8a0b0f492d768749333ad6fcc214c111e967',
      requester_email_address: 'me@dropboxsign.com',
      signatures: [
        {
          signature_id: '78caf2a1d01cd39cea2bc1cbb340dac3',
          signer_email_address: 'john@example.com',
          signer_name: 'John Doe',
          signer_role: null,
          order: null,
          status_code: 'signed',
          signed_at: 1346521550,
          last_viewed_at: 1346521483,
          last_reminded_at: null,
          has_pin: false,
          has_sms_auth: false,
        },
      ],
      cc_email_addresses: [],
      template_ids: null,
      client_id: null,
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackCallbackTestExample = {
  summary: 'Callback Test Event Example',
  value: {
    event: {
      event_time: '1348177752',
      event_type: 'callback_test',
      event_hash: '3a31324d1919d7cdc849ff407adf38fc01e01107d9400b028ff8c892469ca947',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: null,
        reported_for_app_id: null,
      },
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFaxReceivedExample = {
  summary: 'Fax Received Event Example',
  value: {
    event: {
      event_time: '1738001529',
      event_type: 'fax_received',
      event_hash: '950d3bdf03a30d520dfa6ac51a952ff93fe3a4d9754dd1412b6aec36206c1e81',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    transmission: {
      test_mode: false,
      signature_request_id: '',
      title: 'Example Fax',
      original_title: 'Example Fax',
      subject: null,
      message: 'Please read',
      metadata: {},
      created_at: 1738001529,
      is_complete: false,
      is_declined: false,
      has_error: false,
      files_url: 'https://api.hellosign.com/v3/fax/files/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      cc_email_addresses: [],
      final_copy_uri: '/v3/transmission/final_copy/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      template_ids: [],
      custom_fields: [],
      attachments: [],
      response_data: [],
      signatures: [],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFaxSentExample = {
  summary: 'Fax Sent Event Example',
  value: {
    event: {
      event_time: '1738001529',
      event_type: 'fax_sent',
      event_hash: '950d3bdf03a30d520dfa6ac51a952ff93fe3a4d9754dd1412b6aec36206c1e81',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    transmission: {
      test_mode: false,
      signature_request_id: '',
      title: 'Example Fax',
      original_title: 'Example Fax',
      subject: null,
      message: 'Please read',
      metadata: {},
      created_at: 1738001529,
      is_complete: false,
      is_declined: false,
      has_error: false,
      files_url: 'https://api.hellosign.com/v3/fax/files/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      cc_email_addresses: [],
      final_copy_uri: '/v3/transmission/final_copy/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      template_ids: [],
      custom_fields: [],
      attachments: [],
      response_data: [],
      signatures: [],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFaxOnHoldExample = {
  summary: 'Fax On Hold Event Example',
  value: {
    event: {
      event_time: '1738001529',
      event_type: 'fax_on_hold',
      event_hash: '950d3bdf03a30d520dfa6ac51a952ff93fe3a4d9754dd1412b6aec36206c1e81',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    transmission: {
      test_mode: false,
      signature_request_id: '',
      title: 'Example Fax',
      original_title: 'Example Fax',
      subject: null,
      message: 'Please read',
      metadata: {},
      created_at: 1738001529,
      is_complete: false,
      is_declined: false,
      has_error: false,
      files_url: 'https://api.hellosign.com/v3/fax/files/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      cc_email_addresses: [],
      final_copy_uri: '/v3/transmission/final_copy/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      template_ids: [],
      custom_fields: [],
      attachments: [],
      response_data: [],
      signatures: [],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFaxBusyExample = {
  summary: 'Fax Busy Event Example',
  value: {
    event: {
      event_time: '1738001529',
      event_type: 'fax_busy',
      event_hash: '950d3bdf03a30d520dfa6ac51a952ff93fe3a4d9754dd1412b6aec36206c1e81',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    transmission: {
      test_mode: false,
      signature_request_id: '',
      title: 'Example Fax',
      original_title: 'Example Fax',
      subject: null,
      message: 'Please read',
      metadata: {},
      created_at: 1738001529,
      is_complete: false,
      is_declined: false,
      has_error: true,
      files_url: 'https://api.hellosign.com/v3/fax/files/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      cc_email_addresses: [],
      final_copy_uri: '/v3/transmission/final_copy/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      template_ids: [],
      custom_fields: [],
      attachments: [],
      response_data: [],
      signatures: [],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFaxNoAnswerExample = {
  summary: 'Fax No Answer Event Example',
  value: {
    event: {
      event_time: '1738001529',
      event_type: 'fax_no_answer',
      event_hash: '950d3bdf03a30d520dfa6ac51a952ff93fe3a4d9754dd1412b6aec36206c1e81',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    transmission: {
      test_mode: false,
      signature_request_id: '',
      title: 'Example Fax',
      original_title: 'Example Fax',
      subject: null,
      message: 'Please read',
      metadata: {},
      created_at: 1738001529,
      is_complete: false,
      is_declined: false,
      has_error: true,
      files_url: 'https://api.hellosign.com/v3/fax/files/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      cc_email_addresses: [],
      final_copy_uri: '/v3/transmission/final_copy/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      template_ids: [],
      custom_fields: [],
      attachments: [],
      response_data: [],
      signatures: [],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFaxDisconnectedExample = {
  summary: 'Fax Disconnected Event Example',
  value: {
    event: {
      event_time: '1738001529',
      event_type: 'fax_disconnected',
      event_hash: '950d3bdf03a30d520dfa6ac51a952ff93fe3a4d9754dd1412b6aec36206c1e81',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    transmission: {
      test_mode: false,
      signature_request_id: '',
      title: 'Example Fax',
      original_title: 'Example Fax',
      subject: null,
      message: 'Please read',
      metadata: {},
      created_at: 1738001529,
      is_complete: false,
      is_declined: false,
      has_error: true,
      files_url: 'https://api.hellosign.com/v3/fax/files/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      cc_email_addresses: [],
      final_copy_uri: '/v3/transmission/final_copy/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      template_ids: [],
      custom_fields: [],
      attachments: [],
      response_data: [],
      signatures: [],
    },
  },
  'x-fern-audiences': ['events'],
}
export const EventCallbackFaxBlacklistedExample = {
  summary: 'Fax Blacklisted Event Example',
  value: {
    event: {
      event_time: '1738001529',
      event_type: 'fax_blacklisted',
      event_hash: '950d3bdf03a30d520dfa6ac51a952ff93fe3a4d9754dd1412b6aec36206c1e81',
      event_metadata: {
        related_signature_id: null,
        reported_for_account_id: '63522885f9261e2b04eea043933ee7313eb674fd',
        reported_for_app_id: null,
      },
    },
    transmission: {
      test_mode: false,
      signature_request_id: '',
      title: 'Example Fax',
      original_title: 'Example Fax',
      subject: null,
      message: 'Please read',
      metadata: {},
      created_at: 1738001529,
      is_complete: false,
      is_declined: false,
      has_error: true,
      files_url: 'https://api.hellosign.com/v3/fax/files/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      cc_email_addresses: [],
      final_copy_uri: '/v3/transmission/final_copy/9c2c7e8c2ed1839f75a9a0227ce2954b1d7c3407',
      template_ids: [],
      custom_fields: [],
      attachments: [],
      response_data: [],
      signatures: [],
    },
  },
  'x-fern-audiences': ['events'],
}

export const getApiKeyHandler = defineHandler({
  query: z.object({ account_id: z.string().exactOptional() }),
  response: AccountApiKeyListResponseSchema,
})

export const postApiKeyHandler = defineHandler({
  query: z.object({ account_id: z.string().exactOptional() }),
  json: AccountApiKeyCreateRequestSchema,
  response: AccountApiKeyCreateResponseSchema,
})

export const getApiKeyApiKeyIdHandler = defineHandler({
  param: z.object({
    api_key_id: z
      .string()
      .regex(/^[0-9a-fA-F]{40}$/)
      .length(40),
  }),
  query: z.object({ account_id: z.string().exactOptional() }),
  response: AccountApiKeyGetResponseSchema,
})

export const putApiKeyApiKeyIdHandler = defineHandler({
  param: z.object({
    api_key_id: z
      .string()
      .regex(/^[0-9a-fA-F]{40}$/)
      .length(40),
  }),
  query: z.object({ account_id: z.string().exactOptional() }),
  json: AccountApiKeyUpdateRequestSchema,
  response: AccountApiKeyGetResponseSchema,
})

export const deleteApiKeyApiKeyIdHandler = defineHandler({
  param: z.object({
    api_key_id: z
      .string()
      .regex(/^[0-9a-fA-F]{40}$/)
      .length(40),
  }),
  query: z.object({ account_id: z.string().exactOptional() }),
})

export const postAccountCreateHandler = defineHandler({
  json: AccountCreateRequestSchema,
  response: AccountCreateResponseSchema,
})

export const getAccountHandler = defineHandler({
  query: z.object({
    account_id: z.string().exactOptional(),
    email_address: z.string().exactOptional(),
  }),
  response: AccountGetResponseSchema,
})

export const putAccountHandler = defineHandler({
  json: AccountUpdateRequestSchema,
  response: AccountGetResponseSchema,
})

export const getAccountSettingsHandler = defineHandler({
  query: z.object({ account_id: z.string().exactOptional() }),
  response: AccountSettingsResponseSchema,
})

export const postAccountSettingsHandler = defineHandler({
  query: z.object({ account_id: z.string().exactOptional() }),
  json: AccountSettingsUpdateRequestSchema,
  response: AccountSettingsResponseSchema,
})

export const postAccountVerifyHandler = defineHandler({
  json: AccountVerifyRequestSchema,
  response: AccountVerifyResponseSchema,
})

export const postApiAppHandler = defineHandler({
  form: z.object({
    callback_url: z
      .string()
      .meta({ description: 'The URL at which the ApiApp should receive event callbacks.' })
      .exactOptional(),
    custom_logo_file: z
      .file()
      .meta({
        description:
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      })
      .exactOptional(),
    domains: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1).max(10),
      )
      .meta({ description: 'The domain names the ApiApp will be associated with.' }),
    name: z.string().meta({ description: 'The name you want to assign to the ApiApp.' }),
    oauth: z
      .object({
        callback_url: z
          .string()
          .meta({
            description:
              'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
          })
          .exactOptional(),
        scopes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'request_signature',
                'basic_account_info',
                'account_access',
                'signature_request_access',
                'template_access',
                'team_access',
                'api_app_access',
                '',
              ]),
            ),
          )
          .meta({
            description:
              'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
          })
          .exactOptional(),
      })
      .meta({ description: 'OAuth related parameters.' })
      .exactOptional(),
    options: z
      .object({
        can_insert_everywhere: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Determines if signers can use "Insert Everywhere" when signing a document.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Additional options supported by API App.' })
      .exactOptional(),
    white_labeling_options: z
      .object({
        header_background_color: z.string().default('#1a1a1a').exactOptional(),
        legal_version: z.enum(['terms1', 'terms2']).default('terms1').exactOptional(),
        link_color: z.string().default('#0061FE').exactOptional(),
        page_background_color: z.string().default('#f7f8f9').exactOptional(),
        primary_button_color: z.string().default('#0061FE').exactOptional(),
        primary_button_color_hover: z.string().default('#0061FE').exactOptional(),
        primary_button_text_color: z.string().default('#ffffff').exactOptional(),
        primary_button_text_color_hover: z.string().default('#ffffff').exactOptional(),
        secondary_button_color: z.string().default('#ffffff').exactOptional(),
        secondary_button_color_hover: z.string().default('#ffffff').exactOptional(),
        secondary_button_text_color: z.string().default('#0061FE').exactOptional(),
        secondary_button_text_color_hover: z.string().default('#0061FE').exactOptional(),
        text_color1: z.string().default('#808080').exactOptional(),
        text_color2: z.string().default('#ffffff').exactOptional(),
        reset_to_default: z
          .stringbool()
          .meta({
            description:
              'Resets white labeling options to defaults. Only useful when updating an API App.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
      })
      .exactOptional(),
  }),
  json: ApiAppCreateRequestSchema,
  response: ApiAppGetResponseSchema,
})

export const getApiAppClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  response: ApiAppGetResponseSchema,
})

export const putApiAppClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
  form: z.object({
    callback_url: z
      .string()
      .meta({ description: 'The URL at which the API App should receive event callbacks.' })
      .exactOptional(),
    custom_logo_file: z
      .file()
      .meta({
        description:
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      })
      .exactOptional(),
    domains: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(10),
      )
      .meta({ description: 'The domain names the ApiApp will be associated with.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name you want to assign to the ApiApp.' })
      .exactOptional(),
    oauth: z
      .object({
        callback_url: z
          .string()
          .meta({
            description:
              'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
          })
          .exactOptional(),
        scopes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'request_signature',
                'basic_account_info',
                'account_access',
                'signature_request_access',
                'template_access',
                'team_access',
                'api_app_access',
                '',
              ]),
            ),
          )
          .meta({
            description:
              'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
          })
          .exactOptional(),
      })
      .meta({ description: 'OAuth related parameters.' })
      .exactOptional(),
    options: z
      .object({
        can_insert_everywhere: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Determines if signers can use "Insert Everywhere" when signing a document.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Additional options supported by API App.' })
      .exactOptional(),
    white_labeling_options: z
      .object({
        header_background_color: z.string().default('#1a1a1a').exactOptional(),
        legal_version: z.enum(['terms1', 'terms2']).default('terms1').exactOptional(),
        link_color: z.string().default('#0061FE').exactOptional(),
        page_background_color: z.string().default('#f7f8f9').exactOptional(),
        primary_button_color: z.string().default('#0061FE').exactOptional(),
        primary_button_color_hover: z.string().default('#0061FE').exactOptional(),
        primary_button_text_color: z.string().default('#ffffff').exactOptional(),
        primary_button_text_color_hover: z.string().default('#ffffff').exactOptional(),
        secondary_button_color: z.string().default('#ffffff').exactOptional(),
        secondary_button_color_hover: z.string().default('#ffffff').exactOptional(),
        secondary_button_text_color: z.string().default('#0061FE').exactOptional(),
        secondary_button_text_color_hover: z.string().default('#0061FE').exactOptional(),
        text_color1: z.string().default('#808080').exactOptional(),
        text_color2: z.string().default('#ffffff').exactOptional(),
        reset_to_default: z
          .stringbool()
          .meta({
            description:
              'Resets white labeling options to defaults. Only useful when updating an API App.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
      })
      .exactOptional(),
  }),
  json: ApiAppUpdateRequestSchema,
  response: ApiAppGetResponseSchema,
})

export const deleteApiAppClientIdHandler = defineHandler({
  param: z.object({ client_id: z.string() }),
})

export const getApiAppListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: ApiAppListResponseSchema,
})

export const getBulkSendJobBulkSendJobIdHandler = defineHandler({
  param: z.object({ bulk_send_job_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: BulkSendJobGetResponseSchema,
})

export const getBulkSendJobListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: BulkSendJobListResponseSchema,
})

export const postDocumentDetectFieldsHandler = defineHandler({
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
      })
      .exactOptional(),
    file_url: z
      .url()
      .meta({
        description:
          'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
      })
      .exactOptional(),
    detection_mode: z
      .union([
        z
          .string()
          .regex(/^annotations$/)
          .meta({ examples: ['annotations'] }),
        z
          .string()
          .regex(/^text_tags$/)
          .meta({ examples: ['text_tags'] }),
      ])
      .meta({
        description:
          'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
      }),
    page_range: z
      .string()
      .regex(/^(?:all|\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)$/)
      .meta({
        description:
          'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
        examples: ['0-2,5,7-9'],
      })
      .exactOptional(),
  }),
  json: DocumentFieldDetectionRequestSchema,
  response: DocumentFieldDetectionResponseSchema,
})

export const postEmbeddedEditUrlTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: EmbeddedEditUrlRequestSchema,
  response: EmbeddedEditUrlResponseSchema,
})

export const getEmbeddedSignUrlSignatureIdHandler = defineHandler({
  param: z.object({ signature_id: z.string() }),
  response: EmbeddedSignUrlResponseSchema,
})

export const getFaxFaxIdHandler = defineHandler({
  param: z.object({ fax_id: z.string() }),
  response: FaxGetResponseSchema,
})

export const deleteFaxFaxIdHandler = defineHandler({ param: z.object({ fax_id: z.string() }) })

export const getFaxFilesFaxIdHandler = defineHandler({ param: z.object({ fax_id: z.string() }) })

export const getFaxListHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: FaxListResponseSchema,
})

export const postFaxSendHandler = defineHandler({
  form: z.object({
    recipient: z
      .string()
      .meta({
        description:
          'Recipient of the fax \nCan be a phone number in E.164 format or email address',
        examples: ['recipient@example.com'],
      }),
    sender: z
      .string()
      .meta({
        description: 'Fax Send From Sender (used only with fax number)',
        examples: ['sender@example.com'],
      })
      .exactOptional(),
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({ description: 'API Test Mode Setting' })
      .exactOptional(),
    cover_page_to: z
      .string()
      .meta({ description: 'Fax cover page recipient information', examples: ['Recipient Name'] })
      .exactOptional(),
    cover_page_from: z
      .string()
      .meta({ description: 'Fax cover page sender information', examples: ['Sender Name'] })
      .exactOptional(),
    cover_page_message: z
      .string()
      .meta({
        description: 'Fax Cover Page Message',
        examples: ['Please find the attached documents.'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Fax Title', examples: ['Fax Title'] })
      .exactOptional(),
  }),
  json: FaxSendRequestSchema,
  response: FaxGetResponseSchema,
})

export const putFaxLineAddUserHandler = defineHandler({
  json: FaxLineAddUserRequestSchema,
  response: FaxLineResponseSchema,
})

export const getFaxLineAreaCodesHandler = defineHandler({
  query: z.object({
    country: z.enum(['CA', 'US', 'UK']).meta({ examples: ['US'] }),
    state: z
      .enum([
        'AK',
        'AL',
        'AR',
        'AZ',
        'CA',
        'CO',
        'CT',
        'DC',
        'DE',
        'FL',
        'GA',
        'HI',
        'IA',
        'ID',
        'IL',
        'IN',
        'KS',
        'KY',
        'LA',
        'MA',
        'MD',
        'ME',
        'MI',
        'MN',
        'MO',
        'MS',
        'MT',
        'NC',
        'ND',
        'NE',
        'NH',
        'NJ',
        'NM',
        'NV',
        'NY',
        'OH',
        'OK',
        'OR',
        'PA',
        'RI',
        'SC',
        'SD',
        'TN',
        'TX',
        'UT',
        'VA',
        'VT',
        'WA',
        'WI',
        'WV',
        'WY',
      ])
      .exactOptional(),
    province: z
      .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
      .exactOptional(),
    city: z.string().exactOptional(),
  }),
  response: FaxLineAreaCodeGetResponseSchema,
})

export const postFaxLineCreateHandler = defineHandler({
  json: FaxLineCreateRequestSchema,
  response: FaxLineResponseSchema,
})

export const getFaxLineHandler = defineHandler({
  query: z.object({ number: z.string().meta({ examples: ['123-123-1234'] }) }),
  response: FaxLineResponseSchema,
})

export const deleteFaxLineHandler = defineHandler({ json: FaxLineDeleteRequestSchema })

export const getFaxLineListHandler = defineHandler({
  query: z.object({
    account_id: z
      .string()
      .meta({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ examples: [20] })
      .exactOptional(),
    show_team_lines: z.stringbool().exactOptional(),
  }),
  response: FaxLineListResponseSchema,
})

export const putFaxLineRemoveUserHandler = defineHandler({
  json: FaxLineRemoveUserRequestSchema,
  response: FaxLineResponseSchema,
})

export const postOauthTokenHandler = defineHandler({
  json: OAuthTokenGenerateRequestSchema,
  response: OAuthTokenResponseSchema,
})

export const postOauthTokenRefreshHandler = defineHandler({
  json: OAuthTokenRefreshRequestSchema,
  response: OAuthTokenResponseSchema,
})

export const postReportCreateHandler = defineHandler({
  json: ReportCreateRequestSchema,
  response: ReportCreateResponseSchema,
})

export const postSignatureRequestBulkCreateEmbeddedWithTemplateHandler = defineHandler({
  form: z.object({
    template_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      }),
    signer_file: z
      .file()
      .meta({
        description:
          "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      })
      .exactOptional(),
    signer_list: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            custom_fields: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SubBulkSignerListCustomFieldSchema),
              )
              .meta({ description: 'An array of custom field values.' })
              .exactOptional(),
            signers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SubSignatureRequestTemplateSignerSchema),
              )
              .meta({
                description:
                  'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.any())
              .meta({
                description:
                  "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
      })
      .exactOptional(),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    ccs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubCCSchema),
      )
      .meta({
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      }),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    expires_at: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          }),
      )
      .exactOptional(),
  }),
  json: SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema,
  response: BulkSendJobSendResponseSchema,
})

export const postSignatureRequestBulkSendWithTemplateHandler = defineHandler({
  form: z.object({
    template_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      }),
    signer_file: z
      .file()
      .meta({
        description:
          "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      })
      .exactOptional(),
    signer_list: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            custom_fields: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SubBulkSignerListCustomFieldSchema),
              )
              .meta({ description: 'An array of custom field values.' })
              .exactOptional(),
            signers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SubSignatureRequestTemplateSignerSchema),
              )
              .meta({
                description:
                  'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.any())
              .meta({
                description:
                  "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
      })
      .exactOptional(),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    ccs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubCCSchema),
      )
      .meta({
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      })
      .exactOptional(),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    expires_at: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          }),
      )
      .exactOptional(),
  }),
  json: SignatureRequestBulkSendWithTemplateRequestSchema,
  response: BulkSendJobSendResponseSchema,
})

export const postSignatureRequestCancelSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
})

export const postSignatureRequestCreateEmbeddedHandler = defineHandler({
  form: z.object({
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            name: z.string().meta({ description: 'The name of the signer.' }),
            email_address: z.email().meta({ description: 'The email address of the signer.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({ description: 'The order the signer is required to sign in.' }),
              )
              .exactOptional(),
            pin: z
              .string()
              .min(4)
              .max(12)
              .meta({
                description:
                  "The 4- to 12-character access code that will secure this signer's signature page.",
              })
              .exactOptional(),
            sms_phone_number: z
              .string()
              .meta({
                description:
                  "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              })
              .exactOptional(),
            sms_phone_number_type: z
              .enum(['authentication', 'delivery'])
              .meta({
                description:
                  'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    grouped_signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            group: z.string().meta({ description: 'The name of the group.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({
                    description:
                      'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  }),
              )
              .exactOptional(),
            signers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    name: z.string().meta({ description: 'The name of the signer.' }),
                    email_address: z
                      .email()
                      .meta({ description: 'The email address of the signer.' }),
                    order: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable()
                          .meta({ description: 'The order the signer is required to sign in.' }),
                      )
                      .exactOptional(),
                    pin: z
                      .string()
                      .min(4)
                      .max(12)
                      .meta({
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      })
                      .exactOptional(),
                    sms_phone_number: z
                      .string()
                      .meta({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      })
                      .exactOptional(),
                    sms_phone_number_type: z
                      .enum(['authentication', 'delivery'])
                      .meta({
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description:
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
              }),
          }),
        ),
      )
      .meta({
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    allow_reassign: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
      })
      .exactOptional(),
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            instructions: z
              .string()
              .meta({ description: 'The instructions for uploading the attachment.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of attachment.' }),
            required: z
              .stringbool()
              .default(false)
              .meta({ description: 'Determines if the attachment must be uploaded.' })
              .exactOptional(),
            signer_index: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
              }),
          }),
        ),
      )
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_email_addresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email()),
      )
      .meta({ description: 'The email addresses that should be CCed.' })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      }),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    form_field_groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubFormFieldGroupSchema),
      )
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
            trigger_operator: z
              .string()
              .default('AND')
              .meta({
                description:
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
              }),
            triggers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        }),
                      operator: z
                        .enum(['any', 'is', 'match', 'none', 'not'])
                        .meta({
                          description:
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        })
                        .exactOptional(),
                      values: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                        })
                        .exactOptional(),
                    }),
                  )
                  .length(1),
              )
              .meta({
                description:
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
              }),
            actions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      field_id: z
                        .string()
                        .meta({
                          description:
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        })
                        .exactOptional(),
                      group_id: z
                        .string()
                        .meta({
                          description:
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        })
                        .exactOptional(),
                      hidden: z
                        .stringbool()
                        .meta({
                          description:
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        }),
                      type: z.enum(['change-field-visibility', 'change-group-visibility']),
                    }),
                  )
                  .min(1),
              )
              .meta({
                description:
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
              }),
          }),
        ),
      )
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              document_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                }),
              api_id: z
                .string()
                .meta({
                  description:
                    'An identifier for the field that is unique across all documents in the request.',
                }),
              height: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              name: z.string().meta({ description: 'Display name for the field.' }).exactOptional(),
              page: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    }),
                )
                .exactOptional(),
              required: z.stringbool().meta({ description: 'Whether this field is required.' }),
              signer: z
                .string()
                .meta({
                  description:
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                }),
              type: z.string(),
              width: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              x: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
              y: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
            })
            .meta({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
        ),
      )
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      })
      .exactOptional(),
    hide_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signing_options: z
      .object({
        default_type: z
          .enum(['draw', 'phone', 'type', 'upload'])
          .meta({ description: 'The default type shown (limited to the listed types)' }),
        draw: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows drawing the signature' })
          .exactOptional(),
        phone: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows using a smartphone to email the signature' })
          .exactOptional(),
        type: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows typing the signature' })
          .exactOptional(),
        upload: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows uploading the signature' })
          .exactOptional(),
        force_advanced_signature_details: z
          .stringbool()
          .default(false)
          .meta({ description: 'Turning on advanced signature details for the signature request' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    use_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
    populate_auto_fill_fields: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      })
      .exactOptional(),
    expires_at: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          }),
      )
      .exactOptional(),
  }),
  json: SignatureRequestCreateEmbeddedRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestCreateEmbeddedWithTemplateHandler = defineHandler({
  form: z.object({
    template_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      }),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    ccs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubCCSchema),
      )
      .meta({
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      }),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      })
      .exactOptional(),
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubSignatureRequestTemplateSignerSchema),
      )
      .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
    signing_options: z
      .object({
        default_type: z
          .enum(['draw', 'phone', 'type', 'upload'])
          .meta({ description: 'The default type shown (limited to the listed types)' }),
        draw: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows drawing the signature' })
          .exactOptional(),
        phone: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows using a smartphone to email the signature' })
          .exactOptional(),
        type: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows typing the signature' })
          .exactOptional(),
        upload: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows uploading the signature' })
          .exactOptional(),
        force_advanced_signature_details: z
          .stringbool()
          .default(false)
          .meta({ description: 'Turning on advanced signature details for the signature request' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    populate_auto_fill_fields: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      })
      .exactOptional(),
    expires_at: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          }),
      )
      .exactOptional(),
  }),
  json: SignatureRequestCreateEmbeddedWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  form: z.object({
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            name: z.string().meta({ description: 'The name of the signer.' }),
            email_address: z.email().meta({ description: 'The email address of the signer.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({ description: 'The order the signer is required to sign in.' }),
              )
              .exactOptional(),
            pin: z
              .string()
              .min(4)
              .max(12)
              .meta({
                description:
                  "The 4- to 12-character access code that will secure this signer's signature page.",
              })
              .exactOptional(),
            sms_phone_number: z
              .string()
              .meta({
                description:
                  "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              })
              .exactOptional(),
            sms_phone_number_type: z
              .enum(['authentication', 'delivery'])
              .meta({
                description:
                  'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    grouped_signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            group: z.string().meta({ description: 'The name of the group.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({
                    description:
                      'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  }),
              )
              .exactOptional(),
            signers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    name: z.string().meta({ description: 'The name of the signer.' }),
                    email_address: z
                      .email()
                      .meta({ description: 'The email address of the signer.' }),
                    order: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable()
                          .meta({ description: 'The order the signer is required to sign in.' }),
                      )
                      .exactOptional(),
                    pin: z
                      .string()
                      .min(4)
                      .max(12)
                      .meta({
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      })
                      .exactOptional(),
                    sms_phone_number: z
                      .string()
                      .meta({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      })
                      .exactOptional(),
                    sms_phone_number_type: z
                      .enum(['authentication', 'delivery'])
                      .meta({
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description:
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
              }),
          }),
        ),
      )
      .meta({
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    allow_reassign: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      })
      .exactOptional(),
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            instructions: z
              .string()
              .meta({ description: 'The instructions for uploading the attachment.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of attachment.' }),
            required: z
              .stringbool()
              .default(false)
              .meta({ description: 'Determines if the attachment must be uploaded.' })
              .exactOptional(),
            signer_index: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
              }),
          }),
        ),
      )
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_email_addresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email()),
      )
      .meta({ description: 'The email addresses that should be CCed.' })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      })
      .exactOptional(),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    form_field_groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubFormFieldGroupSchema),
      )
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
            trigger_operator: z
              .string()
              .default('AND')
              .meta({
                description:
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
              }),
            triggers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        }),
                      operator: z
                        .enum(['any', 'is', 'match', 'none', 'not'])
                        .meta({
                          description:
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        })
                        .exactOptional(),
                      values: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                        })
                        .exactOptional(),
                    }),
                  )
                  .length(1),
              )
              .meta({
                description:
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
              }),
            actions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      field_id: z
                        .string()
                        .meta({
                          description:
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        })
                        .exactOptional(),
                      group_id: z
                        .string()
                        .meta({
                          description:
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        })
                        .exactOptional(),
                      hidden: z
                        .stringbool()
                        .meta({
                          description:
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        }),
                      type: z.enum(['change-field-visibility', 'change-group-visibility']),
                    }),
                  )
                  .min(1),
              )
              .meta({
                description:
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
              }),
          }),
        ),
      )
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              document_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                }),
              api_id: z
                .string()
                .meta({
                  description:
                    'An identifier for the field that is unique across all documents in the request.',
                }),
              height: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              name: z.string().meta({ description: 'Display name for the field.' }).exactOptional(),
              page: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    }),
                )
                .exactOptional(),
              required: z.stringbool().meta({ description: 'Whether this field is required.' }),
              signer: z
                .string()
                .meta({
                  description:
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                }),
              type: z.string(),
              width: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              x: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
              y: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
            })
            .meta({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
        ),
      )
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      })
      .exactOptional(),
    hide_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      })
      .exactOptional(),
    is_eid: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signing_options: z
      .object({
        default_type: z
          .enum(['draw', 'phone', 'type', 'upload'])
          .meta({ description: 'The default type shown (limited to the listed types)' }),
        draw: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows drawing the signature' })
          .exactOptional(),
        phone: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows using a smartphone to email the signature' })
          .exactOptional(),
        type: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows typing the signature' })
          .exactOptional(),
        upload: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows uploading the signature' })
          .exactOptional(),
        force_advanced_signature_details: z
          .stringbool()
          .default(false)
          .meta({ description: 'Turning on advanced signature details for the signature request' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      })
      .exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    use_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
    expires_at: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          }),
      )
      .exactOptional(),
  }),
  json: SignatureRequestEditRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditEmbeddedSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  form: z.object({
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            name: z.string().meta({ description: 'The name of the signer.' }),
            email_address: z.email().meta({ description: 'The email address of the signer.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({ description: 'The order the signer is required to sign in.' }),
              )
              .exactOptional(),
            pin: z
              .string()
              .min(4)
              .max(12)
              .meta({
                description:
                  "The 4- to 12-character access code that will secure this signer's signature page.",
              })
              .exactOptional(),
            sms_phone_number: z
              .string()
              .meta({
                description:
                  "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              })
              .exactOptional(),
            sms_phone_number_type: z
              .enum(['authentication', 'delivery'])
              .meta({
                description:
                  'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    grouped_signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            group: z.string().meta({ description: 'The name of the group.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({
                    description:
                      'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  }),
              )
              .exactOptional(),
            signers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    name: z.string().meta({ description: 'The name of the signer.' }),
                    email_address: z
                      .email()
                      .meta({ description: 'The email address of the signer.' }),
                    order: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable()
                          .meta({ description: 'The order the signer is required to sign in.' }),
                      )
                      .exactOptional(),
                    pin: z
                      .string()
                      .min(4)
                      .max(12)
                      .meta({
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      })
                      .exactOptional(),
                    sms_phone_number: z
                      .string()
                      .meta({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      })
                      .exactOptional(),
                    sms_phone_number_type: z
                      .enum(['authentication', 'delivery'])
                      .meta({
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description:
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
              }),
          }),
        ),
      )
      .meta({
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    allow_reassign: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
      })
      .exactOptional(),
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            instructions: z
              .string()
              .meta({ description: 'The instructions for uploading the attachment.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of attachment.' }),
            required: z
              .stringbool()
              .default(false)
              .meta({ description: 'Determines if the attachment must be uploaded.' })
              .exactOptional(),
            signer_index: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
              }),
          }),
        ),
      )
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_email_addresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email()),
      )
      .meta({ description: 'The email addresses that should be CCed.' })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      }),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    form_field_groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubFormFieldGroupSchema),
      )
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
            trigger_operator: z
              .string()
              .default('AND')
              .meta({
                description:
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
              }),
            triggers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        }),
                      operator: z
                        .enum(['any', 'is', 'match', 'none', 'not'])
                        .meta({
                          description:
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        })
                        .exactOptional(),
                      values: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                        })
                        .exactOptional(),
                    }),
                  )
                  .length(1),
              )
              .meta({
                description:
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
              }),
            actions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      field_id: z
                        .string()
                        .meta({
                          description:
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        })
                        .exactOptional(),
                      group_id: z
                        .string()
                        .meta({
                          description:
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        })
                        .exactOptional(),
                      hidden: z
                        .stringbool()
                        .meta({
                          description:
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        }),
                      type: z.enum(['change-field-visibility', 'change-group-visibility']),
                    }),
                  )
                  .min(1),
              )
              .meta({
                description:
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
              }),
          }),
        ),
      )
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              document_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                }),
              api_id: z
                .string()
                .meta({
                  description:
                    'An identifier for the field that is unique across all documents in the request.',
                }),
              height: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              name: z.string().meta({ description: 'Display name for the field.' }).exactOptional(),
              page: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    }),
                )
                .exactOptional(),
              required: z.stringbool().meta({ description: 'Whether this field is required.' }),
              signer: z
                .string()
                .meta({
                  description:
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                }),
              type: z.string(),
              width: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              x: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
              y: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
            })
            .meta({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
        ),
      )
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      })
      .exactOptional(),
    hide_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signing_options: z
      .object({
        default_type: z
          .enum(['draw', 'phone', 'type', 'upload'])
          .meta({ description: 'The default type shown (limited to the listed types)' }),
        draw: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows drawing the signature' })
          .exactOptional(),
        phone: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows using a smartphone to email the signature' })
          .exactOptional(),
        type: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows typing the signature' })
          .exactOptional(),
        upload: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows uploading the signature' })
          .exactOptional(),
        force_advanced_signature_details: z
          .stringbool()
          .default(false)
          .meta({ description: 'Turning on advanced signature details for the signature request' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    use_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
    populate_auto_fill_fields: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      })
      .exactOptional(),
    expires_at: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          }),
      )
      .exactOptional(),
  }),
  json: SignatureRequestEditEmbeddedRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  form: z.object({
    template_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      }),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    ccs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubCCSchema),
      )
      .meta({
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      }),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      })
      .exactOptional(),
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubSignatureRequestTemplateSignerSchema),
      )
      .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
    signing_options: z
      .object({
        default_type: z
          .enum(['draw', 'phone', 'type', 'upload'])
          .meta({ description: 'The default type shown (limited to the listed types)' }),
        draw: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows drawing the signature' })
          .exactOptional(),
        phone: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows using a smartphone to email the signature' })
          .exactOptional(),
        type: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows typing the signature' })
          .exactOptional(),
        upload: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows uploading the signature' })
          .exactOptional(),
        force_advanced_signature_details: z
          .stringbool()
          .default(false)
          .meta({ description: 'Turning on advanced signature details for the signature request' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    populate_auto_fill_fields: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      })
      .exactOptional(),
  }),
  json: SignatureRequestEditEmbeddedWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditWithTemplateSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  form: z
    .object({
      template_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        }),
      allow_decline: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        })
        .exactOptional(),
      ccs: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubCCSchema),
        )
        .meta({
          description: 'Add CC email recipients. Required when a CC role exists for the Template.',
        })
        .exactOptional(),
      client_id: z
        .string()
        .meta({
          description:
            'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
        })
        .exactOptional(),
      custom_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                editor: z
                  .string()
                  .meta({
                    description:
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description:
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              }),
          ),
        )
        .meta({
          description:
            'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        })
        .exactOptional(),
      files: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .meta({
          description:
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      file_urls: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      is_eid: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        })
        .exactOptional(),
      message: z
        .string()
        .max(5000)
        .meta({ description: 'The custom message in the email that will be sent to the signers.' })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.any())
        .meta({
          description:
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        })
        .exactOptional(),
      signers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubSignatureRequestTemplateSignerSchema),
        )
        .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
      signing_options: z
        .object({
          default_type: z
            .enum(['draw', 'phone', 'type', 'upload'])
            .meta({ description: 'The default type shown (limited to the listed types)' }),
          draw: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows drawing the signature' })
            .exactOptional(),
          phone: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows using a smartphone to email the signature' })
            .exactOptional(),
          type: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows typing the signature' })
            .exactOptional(),
          upload: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows uploading the signature' })
            .exactOptional(),
          force_advanced_signature_details: z
            .stringbool()
            .default(false)
            .meta({
              description: 'Turning on advanced signature details for the signature request',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        })
        .exactOptional(),
      signing_redirect_url: z
        .string()
        .meta({
          description: 'The URL you want signers redirected to after they successfully sign.',
        })
        .exactOptional(),
      subject: z
        .string()
        .max(255)
        .meta({ description: 'The subject in the email that will be sent to the signers.' })
        .exactOptional(),
      test_mode: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        })
        .exactOptional(),
      title: z
        .string()
        .max(255)
        .meta({ description: 'The title you want to assign to the SignatureRequest.' })
        .exactOptional(),
    })
    .meta({ description: '' }),
  json: SignatureRequestEditWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const getSignatureRequestFilesSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  query: z.object({ file_type: z.enum(['pdf', 'zip']).default('pdf').exactOptional() }),
})

export const getSignatureRequestFilesAsDataUriSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  response: FileResponseDataUriSchema,
})

export const getSignatureRequestFilesAsFileUrlSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  query: z.object({
    force_download: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: FileResponseSchema,
})

export const getSignatureRequestSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  response: SignatureRequestGetResponseSchema,
})

export const getSignatureRequestListHandler = defineHandler({
  query: z.object({
    account_id: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .meta({ examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: SignatureRequestListResponseSchema,
})

export const postSignatureRequestReleaseHoldSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestRemindSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  json: SignatureRequestRemindRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestRemoveSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
})

export const postSignatureRequestSendHandler = defineHandler({
  form: z.object({
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            name: z.string().meta({ description: 'The name of the signer.' }),
            email_address: z.email().meta({ description: 'The email address of the signer.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({ description: 'The order the signer is required to sign in.' }),
              )
              .exactOptional(),
            pin: z
              .string()
              .min(4)
              .max(12)
              .meta({
                description:
                  "The 4- to 12-character access code that will secure this signer's signature page.",
              })
              .exactOptional(),
            sms_phone_number: z
              .string()
              .meta({
                description:
                  "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              })
              .exactOptional(),
            sms_phone_number_type: z
              .enum(['authentication', 'delivery'])
              .meta({
                description:
                  'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    grouped_signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            group: z.string().meta({ description: 'The name of the group.' }),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({
                    description:
                      'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  }),
              )
              .exactOptional(),
            signers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    name: z.string().meta({ description: 'The name of the signer.' }),
                    email_address: z
                      .email()
                      .meta({ description: 'The email address of the signer.' }),
                    order: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .nullable()
                          .meta({ description: 'The order the signer is required to sign in.' }),
                      )
                      .exactOptional(),
                    pin: z
                      .string()
                      .min(4)
                      .max(12)
                      .meta({
                        description:
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                      })
                      .exactOptional(),
                    sms_phone_number: z
                      .string()
                      .meta({
                        description:
                          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      })
                      .exactOptional(),
                    sms_phone_number_type: z
                      .enum(['authentication', 'delivery'])
                      .meta({
                        description:
                          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      })
                      .exactOptional(),
                  }),
                ),
              )
              .meta({
                description:
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
              }),
          }),
        ),
      )
      .meta({
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      })
      .exactOptional(),
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    allow_reassign: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      })
      .exactOptional(),
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            instructions: z
              .string()
              .meta({ description: 'The instructions for uploading the attachment.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of attachment.' }),
            required: z
              .stringbool()
              .default(false)
              .meta({ description: 'Determines if the attachment must be uploaded.' })
              .exactOptional(),
            signer_index: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
              }),
          }),
        ),
      )
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_email_addresses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email()),
      )
      .meta({ description: 'The email addresses that should be CCed.' })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      })
      .exactOptional(),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    form_field_groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubFormFieldGroupSchema),
      )
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
            trigger_operator: z
              .string()
              .default('AND')
              .meta({
                description:
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
              }),
            triggers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        }),
                      operator: z
                        .enum(['any', 'is', 'match', 'none', 'not'])
                        .meta({
                          description:
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        })
                        .exactOptional(),
                      values: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                        })
                        .exactOptional(),
                    }),
                  )
                  .length(1),
              )
              .meta({
                description:
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
              }),
            actions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      field_id: z
                        .string()
                        .meta({
                          description:
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        })
                        .exactOptional(),
                      group_id: z
                        .string()
                        .meta({
                          description:
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        })
                        .exactOptional(),
                      hidden: z
                        .stringbool()
                        .meta({
                          description:
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        }),
                      type: z.enum(['change-field-visibility', 'change-group-visibility']),
                    }),
                  )
                  .min(1),
              )
              .meta({
                description:
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
              }),
          }),
        ),
      )
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              document_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                }),
              api_id: z
                .string()
                .meta({
                  description:
                    'An identifier for the field that is unique across all documents in the request.',
                }),
              height: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              name: z.string().meta({ description: 'Display name for the field.' }).exactOptional(),
              page: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    }),
                )
                .exactOptional(),
              required: z.stringbool().meta({ description: 'Whether this field is required.' }),
              signer: z
                .string()
                .meta({
                  description:
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                }),
              type: z.string(),
              width: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              x: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
              y: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
            })
            .meta({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
        ),
      )
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      })
      .exactOptional(),
    hide_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      })
      .exactOptional(),
    is_eid: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signing_options: z
      .object({
        default_type: z
          .enum(['draw', 'phone', 'type', 'upload'])
          .meta({ description: 'The default type shown (limited to the listed types)' }),
        draw: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows drawing the signature' })
          .exactOptional(),
        phone: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows using a smartphone to email the signature' })
          .exactOptional(),
        type: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows typing the signature' })
          .exactOptional(),
        upload: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows uploading the signature' })
          .exactOptional(),
        force_advanced_signature_details: z
          .stringbool()
          .default(false)
          .meta({ description: 'Turning on advanced signature details for the signature request' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      })
      .exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    use_text_tags: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
    expires_at: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description:
              'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          }),
      )
      .exactOptional(),
  }),
  json: SignatureRequestSendRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestSendWithTemplateHandler = defineHandler({
  form: z
    .object({
      template_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        }),
      allow_decline: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        })
        .exactOptional(),
      ccs: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubCCSchema),
        )
        .meta({
          description: 'Add CC email recipients. Required when a CC role exists for the Template.',
        })
        .exactOptional(),
      client_id: z
        .string()
        .meta({
          description:
            'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
        })
        .exactOptional(),
      custom_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                editor: z
                  .string()
                  .meta({
                    description:
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description:
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              }),
          ),
        )
        .meta({
          description:
            'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        })
        .exactOptional(),
      files: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .meta({
          description:
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      file_urls: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      is_eid: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        })
        .exactOptional(),
      message: z
        .string()
        .max(5000)
        .meta({ description: 'The custom message in the email that will be sent to the signers.' })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.any())
        .meta({
          description:
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        })
        .exactOptional(),
      signers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubSignatureRequestTemplateSignerSchema),
        )
        .meta({ description: 'Add Signers to your Templated-based Signature Request.' }),
      signing_options: z
        .object({
          default_type: z
            .enum(['draw', 'phone', 'type', 'upload'])
            .meta({ description: 'The default type shown (limited to the listed types)' }),
          draw: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows drawing the signature' })
            .exactOptional(),
          phone: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows using a smartphone to email the signature' })
            .exactOptional(),
          type: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows typing the signature' })
            .exactOptional(),
          upload: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows uploading the signature' })
            .exactOptional(),
          force_advanced_signature_details: z
            .stringbool()
            .default(false)
            .meta({
              description: 'Turning on advanced signature details for the signature request',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        })
        .exactOptional(),
      signing_redirect_url: z
        .string()
        .meta({
          description: 'The URL you want signers redirected to after they successfully sign.',
        })
        .exactOptional(),
      subject: z
        .string()
        .max(255)
        .meta({ description: 'The subject in the email that will be sent to the signers.' })
        .exactOptional(),
      test_mode: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        })
        .exactOptional(),
      title: z
        .string()
        .max(255)
        .meta({ description: 'The title you want to assign to the SignatureRequest.' })
        .exactOptional(),
      expires_at: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .nullable()
            .meta({
              description:
                'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
            }),
        )
        .exactOptional(),
    })
    .meta({ description: '' }),
  json: SignatureRequestSendWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestUpdateSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  json: SignatureRequestUpdateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putTeamAddMemberHandler = defineHandler({
  query: z.object({ team_id: z.string().exactOptional() }),
  json: TeamAddMemberRequestSchema,
  response: TeamGetResponseSchema,
})

export const postTeamCreateHandler = defineHandler({
  json: TeamCreateRequestSchema,
  response: TeamGetResponseSchema,
})

export const deleteTeamDestroyHandler = defineHandler({})

export const getTeamHandler = defineHandler({ response: TeamGetResponseSchema })

export const putTeamHandler = defineHandler({
  json: TeamUpdateRequestSchema,
  response: TeamGetResponseSchema,
})

export const getTeamInfoHandler = defineHandler({
  query: z.object({ team_id: z.string().exactOptional() }),
  response: TeamGetInfoResponseSchema,
})

export const getTeamInvitesHandler = defineHandler({
  query: z.object({ email_address: z.string().exactOptional() }),
  response: TeamInvitesResponseSchema,
})

export const getTeamMembersTeamIdHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: TeamMembersResponseSchema,
})

export const postTeamRemoveMemberHandler = defineHandler({
  json: TeamRemoveMemberRequestSchema,
  response: TeamGetResponseSchema,
})

export const getTeamSettingsHandler = defineHandler({
  query: z.object({ team_id: z.string().exactOptional() }),
  response: TeamSettingsResponseSchema,
})

export const postTeamSettingsHandler = defineHandler({
  query: z.object({ team_id: z.string().exactOptional() }),
  json: TeamSettingsUpdateRequestSchema,
  response: TeamSettingsResponseSchema,
})

export const getTeamSubTeamsTeamIdHandler = defineHandler({
  param: z.object({ team_id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
  response: TeamSubTeamsResponseSchema,
})

export const postTemplateAddUserTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: TemplateAddUserRequestSchema,
  response: TemplateGetResponseSchema,
})

export const postTemplateCreateHandler = defineHandler({
  form: z.object({
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    allow_reassign: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      })
      .exactOptional(),
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            instructions: z
              .string()
              .meta({ description: 'The instructions for uploading the attachment.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of attachment.' }),
            required: z
              .stringbool()
              .default(false)
              .meta({ description: 'Determines if the attachment must be uploaded.' })
              .exactOptional(),
            signer_index: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
              }),
          }),
        ),
      )
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_roles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'The CC roles that must be assigned when using the template to send a signature request',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    form_field_groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubFormFieldGroupSchema),
      )
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
            trigger_operator: z
              .string()
              .default('AND')
              .meta({
                description:
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
              }),
            triggers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        }),
                      operator: z
                        .enum(['any', 'is', 'match', 'none', 'not'])
                        .meta({
                          description:
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        })
                        .exactOptional(),
                      values: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                        })
                        .exactOptional(),
                    }),
                  )
                  .length(1),
              )
              .meta({
                description:
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
              }),
            actions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      field_id: z
                        .string()
                        .meta({
                          description:
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        })
                        .exactOptional(),
                      group_id: z
                        .string()
                        .meta({
                          description:
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        })
                        .exactOptional(),
                      hidden: z
                        .stringbool()
                        .meta({
                          description:
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        }),
                      type: z.enum(['change-field-visibility', 'change-group-visibility']),
                    }),
                  )
                  .min(1),
              )
              .meta({
                description:
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
              }),
          }),
        ),
      )
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              document_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                }),
              api_id: z
                .string()
                .meta({
                  description:
                    'An identifier for the field that is unique across all documents in the request.',
                }),
              height: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              name: z.string().meta({ description: 'Display name for the field.' }).exactOptional(),
              page: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    }),
                )
                .exactOptional(),
              required: z.stringbool().meta({ description: 'Whether this field is required.' }),
              signer: z
                .string()
                .meta({
                  description:
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                }),
              type: z.string(),
              width: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              x: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
              y: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
            })
            .meta({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
        ),
      )
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    merge_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubMergeFieldSchema),
      )
      .meta({
        description:
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The default template email message.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    signer_roles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            name: z
              .string()
              .meta({
                description:
                  'The role name of the signer that will be displayed when the template is used to create a signature request.',
              })
              .exactOptional(),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({
                    description: 'The order in which this signer role is required to sign.',
                  }),
              )
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      }),
    subject: z
      .string()
      .max(200)
      .meta({ description: 'The template title (alias).' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    use_preexisting_fields: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
  }),
  json: TemplateCreateRequestSchema,
  response: TemplateCreateResponseSchema,
})

export const postTemplateCreateEmbeddedDraftHandler = defineHandler({
  form: z.object({
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    allow_ccs: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
      })
      .exactOptional(),
    allow_reassign: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      })
      .exactOptional(),
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            instructions: z
              .string()
              .meta({ description: 'The instructions for uploading the attachment.' })
              .exactOptional(),
            name: z.string().meta({ description: 'The name of attachment.' }),
            required: z
              .stringbool()
              .default(false)
              .meta({ description: 'Determines if the attachment must be uploaded.' })
              .exactOptional(),
            signer_index: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({
                description:
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
              }),
          }),
        ),
      )
      .meta({ description: 'A list describing the attachments' })
      .exactOptional(),
    cc_roles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'The CC roles that must be assigned when using the template to send a signature request',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
      }),
    editor_options: z
      .object({
        allow_edit_signers: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows requesters to edit the list of signers' })
          .exactOptional(),
        allow_edit_documents: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows requesters to edit documents, including delete and add' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify editor options when a preparing a document',
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    force_signer_roles: z
      .stringbool()
      .default(false)
      .meta({ description: 'Provide users the ability to review/edit the template signer roles.' })
      .exactOptional(),
    force_subject_message: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Provide users the ability to review/edit the template subject and message.',
      })
      .exactOptional(),
    form_field_groups: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubFormFieldGroupSchema),
      )
      .meta({
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      })
      .exactOptional(),
    form_field_rules: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
            trigger_operator: z
              .string()
              .default('AND')
              .meta({
                description:
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
              }),
            triggers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        }),
                      operator: z
                        .enum(['any', 'is', 'match', 'none', 'not'])
                        .meta({
                          description:
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        }),
                      value: z
                        .string()
                        .meta({
                          description:
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        })
                        .exactOptional(),
                      values: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .meta({
                          description:
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                        })
                        .exactOptional(),
                    }),
                  )
                  .length(1),
              )
              .meta({
                description:
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
              }),
            actions: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.object({
                      field_id: z
                        .string()
                        .meta({
                          description:
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        })
                        .exactOptional(),
                      group_id: z
                        .string()
                        .meta({
                          description:
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        })
                        .exactOptional(),
                      hidden: z
                        .stringbool()
                        .meta({
                          description:
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        }),
                      type: z.enum(['change-field-visibility', 'change-group-visibility']),
                    }),
                  )
                  .min(1),
              )
              .meta({
                description:
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
              }),
          }),
        ),
      )
      .meta({
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      })
      .exactOptional(),
    form_fields_per_document: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              document_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                }),
              api_id: z
                .string()
                .meta({
                  description:
                    'An identifier for the field that is unique across all documents in the request.',
                }),
              height: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              name: z.string().meta({ description: 'Display name for the field.' }).exactOptional(),
              page: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    }),
                )
                .exactOptional(),
              required: z.stringbool().meta({ description: 'Whether this field is required.' }),
              signer: z
                .string()
                .meta({
                  description:
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                }),
              type: z.string(),
              width: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Size of the field in pixels.' }),
              x: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
              y: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'Location coordinates of the field in pixels.' }),
            })
            .meta({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
        ),
      )
      .meta({
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      })
      .exactOptional(),
    merge_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubMergeFieldSchema),
      )
      .meta({
        description:
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The default template email message.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    show_preview: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      })
      .exactOptional(),
    show_progress_stepper: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      })
      .exactOptional(),
    signer_roles: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            name: z
              .string()
              .meta({
                description:
                  'The role name of the signer that will be displayed when the template is used to create a signature request.',
              })
              .exactOptional(),
            order: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .nullable()
                  .meta({
                    description: 'The order in which this signer role is required to sign.',
                  }),
              )
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      })
      .exactOptional(),
    skip_me_now: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(200)
      .meta({ description: 'The template title (alias).' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    use_preexisting_fields: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
      })
      .exactOptional(),
    ignore_text_tags_extraction_errors: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      })
      .exactOptional(),
  }),
  json: TemplateCreateEmbeddedDraftRequestSchema,
  response: TemplateCreateEmbeddedDraftResponseSchema,
})

export const postTemplateDeleteTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
})

export const getTemplateFilesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  query: z.object({ file_type: z.enum(['pdf', 'zip']).exactOptional() }),
})

export const getTemplateFilesAsDataUriTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: FileResponseDataUriSchema,
})

export const getTemplateFilesAsFileUrlTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  query: z.object({
    force_download: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: FileResponseSchema,
})

export const getTemplateTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  response: TemplateGetResponseSchema,
})

export const getTemplateListHandler = defineHandler({
  query: z.object({
    account_id: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: TemplateListResponseSchema,
})

export const postTemplateRemoveUserTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  json: TemplateRemoveUserRequestSchema,
  response: TemplateGetResponseSchema,
})

export const postTemplateUpdateFilesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  form: z.object({
    client_id: z
      .string()
      .meta({ description: "Client id of the app you're using to update this template." })
      .exactOptional(),
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The new default template email message.' })
      .exactOptional(),
    subject: z
      .string()
      .max(100)
      .meta({ description: 'The new default template email subject.' })
      .exactOptional(),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
  }),
  json: TemplateUpdateFilesRequestSchema,
  response: TemplateUpdateFilesResponseSchema,
})

export const postUnclaimedDraftCreateHandler = defineHandler({
  form: z
    .object({
      files: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .meta({
          description:
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      file_urls: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      allow_decline: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        })
        .exactOptional(),
      attachments: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              instructions: z
                .string()
                .meta({ description: 'The instructions for uploading the attachment.' })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of attachment.' }),
              required: z
                .stringbool()
                .default(false)
                .meta({ description: 'Determines if the attachment must be uploaded.' })
                .exactOptional(),
              signer_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                }),
            }),
          ),
        )
        .meta({ description: 'A list describing the attachments' })
        .exactOptional(),
      cc_email_addresses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.email()),
        )
        .meta({ description: 'The email addresses that should be CCed.' })
        .exactOptional(),
      client_id: z
        .string()
        .meta({
          description:
            'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
        })
        .exactOptional(),
      custom_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                editor: z
                  .string()
                  .meta({
                    description:
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description:
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              }),
          ),
        )
        .meta({
          description:
            'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        })
        .exactOptional(),
      field_options: SubFieldOptionsSchema.exactOptional(),
      form_field_groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubFormFieldGroupSchema),
        )
        .meta({
          description:
            'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        })
        .exactOptional(),
      form_field_rules: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
              trigger_operator: z
                .string()
                .default('AND')
                .meta({
                  description:
                    'Currently only `AND` is supported. Support for `OR` is being worked on.',
                }),
              triggers: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description:
                              'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                          }),
                        operator: z
                          .enum(['any', 'is', 'match', 'none', 'not'])
                          .meta({
                            description:
                              'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                          }),
                        value: z
                          .string()
                          .meta({
                            description:
                              '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          })
                          .exactOptional(),
                        values: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({
                            description:
                              '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          })
                          .exactOptional(),
                      }),
                    )
                    .length(1),
                )
                .meta({
                  description:
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                }),
              actions: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        field_id: z
                          .string()
                          .meta({
                            description:
                              '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          })
                          .exactOptional(),
                        group_id: z
                          .string()
                          .meta({
                            description:
                              '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          })
                          .exactOptional(),
                        hidden: z
                          .stringbool()
                          .meta({
                            description:
                              '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          }),
                        type: z.enum(['change-field-visibility', 'change-group-visibility']),
                      }),
                    )
                    .min(1),
                )
                .meta({
                  description:
                    'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                }),
            }),
          ),
        )
        .meta({
          description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
        })
        .exactOptional(),
      form_fields_per_document: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                document_index: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                  }),
                api_id: z
                  .string()
                  .meta({
                    description:
                      'An identifier for the field that is unique across all documents in the request.',
                  }),
                height: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Size of the field in pixels.' }),
                name: z
                  .string()
                  .meta({ description: 'Display name for the field.' })
                  .exactOptional(),
                page: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({
                        description:
                          'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                      }),
                  )
                  .exactOptional(),
                required: z.stringbool().meta({ description: 'Whether this field is required.' }),
                signer: z
                  .string()
                  .meta({
                    description:
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  }),
                type: z.string(),
                width: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Size of the field in pixels.' }),
                x: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Location coordinates of the field in pixels.' }),
                y: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Location coordinates of the field in pixels.' }),
              })
              .meta({
                description:
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              }),
          ),
        )
        .meta({
          description:
            'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        })
        .exactOptional(),
      hide_text_tags: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        })
        .exactOptional(),
      message: z
        .string()
        .max(5000)
        .meta({ description: 'The custom message in the email that will be sent to the signers.' })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.any())
        .meta({
          description:
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        })
        .exactOptional(),
      show_progress_stepper: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        })
        .exactOptional(),
      signers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              email_address: z.email().meta({ description: 'The email address of the signer.' }),
              name: z.string().meta({ description: 'The name of the signer.' }),
              order: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({ description: 'The order the signer is required to sign in.' }),
                )
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'Add Signers to your Unclaimed Draft Signature Request.' })
        .exactOptional(),
      signing_options: z
        .object({
          default_type: z
            .enum(['draw', 'phone', 'type', 'upload'])
            .meta({ description: 'The default type shown (limited to the listed types)' }),
          draw: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows drawing the signature' })
            .exactOptional(),
          phone: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows using a smartphone to email the signature' })
            .exactOptional(),
          type: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows typing the signature' })
            .exactOptional(),
          upload: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows uploading the signature' })
            .exactOptional(),
          force_advanced_signature_details: z
            .stringbool()
            .default(false)
            .meta({
              description: 'Turning on advanced signature details for the signature request',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        })
        .exactOptional(),
      signing_redirect_url: z
        .string()
        .meta({
          description: 'The URL you want signers redirected to after they successfully sign.',
        })
        .exactOptional(),
      subject: z
        .string()
        .max(200)
        .meta({ description: 'The subject in the email that will be sent to the signers.' })
        .exactOptional(),
      test_mode: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        })
        .exactOptional(),
      type: z
        .enum(['send_document', 'request_signature'])
        .meta({
          description:
            'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
        }),
      use_preexisting_fields: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        })
        .exactOptional(),
      use_text_tags: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        })
        .exactOptional(),
      ignore_text_tags_extraction_errors: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        })
        .exactOptional(),
      expires_at: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .nullable()
            .meta({
              description:
                'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
            }),
        )
        .exactOptional(),
    })
    .meta({ description: '' }),
  json: UnclaimedDraftCreateRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})

export const postUnclaimedDraftCreateEmbeddedHandler = defineHandler({
  form: z
    .object({
      files: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .meta({
          description:
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      file_urls: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        })
        .exactOptional(),
      allow_ccs: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
        })
        .exactOptional(),
      allow_decline: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        })
        .exactOptional(),
      allow_reassign: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        })
        .exactOptional(),
      attachments: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              instructions: z
                .string()
                .meta({ description: 'The instructions for uploading the attachment.' })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of attachment.' }),
              required: z
                .stringbool()
                .default(false)
                .meta({ description: 'Determines if the attachment must be uploaded.' })
                .exactOptional(),
              signer_index: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                }),
            }),
          ),
        )
        .meta({ description: 'A list describing the attachments' })
        .exactOptional(),
      cc_email_addresses: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.email()),
        )
        .meta({ description: 'The email addresses that should be CCed.' })
        .exactOptional(),
      client_id: z
        .string()
        .meta({
          description:
            'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
        }),
      custom_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                editor: z
                  .string()
                  .meta({
                    description:
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({
                    description:
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  }),
                required: z
                  .stringbool()
                  .default(false)
                  .meta({
                    description:
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description:
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              }),
          ),
        )
        .meta({
          description:
            'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        })
        .exactOptional(),
      editor_options: z
        .object({
          allow_edit_signers: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows requesters to edit the list of signers' })
            .exactOptional(),
          allow_edit_documents: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows requesters to edit documents, including delete and add' })
            .exactOptional(),
        })
        .meta({
          description:
            'This allows the requester to specify editor options when a preparing a document',
        })
        .exactOptional(),
      field_options: SubFieldOptionsSchema.exactOptional(),
      force_signer_page: z
        .stringbool()
        .default(false)
        .meta({ description: 'Provide users the ability to review/edit the signers.' })
        .exactOptional(),
      force_subject_message: z
        .stringbool()
        .default(false)
        .meta({ description: 'Provide users the ability to review/edit the subject and message.' })
        .exactOptional(),
      form_field_groups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubFormFieldGroupSchema),
        )
        .meta({
          description:
            'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        })
        .exactOptional(),
      form_field_rules: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              id: z.string().meta({ description: 'Must be unique across all defined rules.' }),
              trigger_operator: z
                .string()
                .default('AND')
                .meta({
                  description:
                    'Currently only `AND` is supported. Support for `OR` is being worked on.',
                }),
              triggers: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description:
                              'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                          }),
                        operator: z
                          .enum(['any', 'is', 'match', 'none', 'not'])
                          .meta({
                            description:
                              'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                          }),
                        value: z
                          .string()
                          .meta({
                            description:
                              '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          })
                          .exactOptional(),
                        values: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string()),
                          )
                          .meta({
                            description:
                              '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          })
                          .exactOptional(),
                      }),
                    )
                    .length(1),
                )
                .meta({
                  description:
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                }),
              actions: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        field_id: z
                          .string()
                          .meta({
                            description:
                              '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          })
                          .exactOptional(),
                        group_id: z
                          .string()
                          .meta({
                            description:
                              '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          })
                          .exactOptional(),
                        hidden: z
                          .stringbool()
                          .meta({
                            description:
                              '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          }),
                        type: z.enum(['change-field-visibility', 'change-group-visibility']),
                      }),
                    )
                    .min(1),
                )
                .meta({
                  description:
                    'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                }),
            }),
          ),
        )
        .meta({
          description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
        })
        .exactOptional(),
      form_fields_per_document: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                document_index: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                  }),
                api_id: z
                  .string()
                  .meta({
                    description:
                      'An identifier for the field that is unique across all documents in the request.',
                  }),
                height: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Size of the field in pixels.' }),
                name: z
                  .string()
                  .meta({ description: 'Display name for the field.' })
                  .exactOptional(),
                page: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({
                        description:
                          'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                      }),
                  )
                  .exactOptional(),
                required: z.stringbool().meta({ description: 'Whether this field is required.' }),
                signer: z
                  .string()
                  .meta({
                    description:
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  }),
                type: z.string(),
                width: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Size of the field in pixels.' }),
                x: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Location coordinates of the field in pixels.' }),
                y: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Location coordinates of the field in pixels.' }),
              })
              .meta({
                description:
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              }),
          ),
        )
        .meta({
          description:
            'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        })
        .exactOptional(),
      hide_text_tags: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        })
        .exactOptional(),
      hold_request: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
        })
        .exactOptional(),
      is_for_embedded_signing: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
        })
        .exactOptional(),
      message: z
        .string()
        .max(5000)
        .meta({ description: 'The custom message in the email that will be sent to the signers.' })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.any())
        .meta({
          description:
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        })
        .exactOptional(),
      requester_email_address: z
        .email()
        .meta({
          description:
            'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
        }),
      requesting_redirect_url: z
        .string()
        .meta({
          description:
            'The URL you want signers redirected to after they successfully request a signature.',
        })
        .exactOptional(),
      show_preview: z
        .stringbool()
        .meta({
          description:
            'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
        })
        .exactOptional(),
      show_progress_stepper: z
        .stringbool()
        .default(true)
        .meta({
          description:
            'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        })
        .exactOptional(),
      signers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              email_address: z.email().meta({ description: 'The email address of the signer.' }),
              name: z.string().meta({ description: 'The name of the signer.' }),
              order: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .nullable()
                    .meta({ description: 'The order the signer is required to sign in.' }),
                )
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'Add Signers to your Unclaimed Draft Signature Request.' })
        .exactOptional(),
      signing_options: z
        .object({
          default_type: z
            .enum(['draw', 'phone', 'type', 'upload'])
            .meta({ description: 'The default type shown (limited to the listed types)' }),
          draw: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows drawing the signature' })
            .exactOptional(),
          phone: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows using a smartphone to email the signature' })
            .exactOptional(),
          type: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows typing the signature' })
            .exactOptional(),
          upload: z
            .stringbool()
            .default(false)
            .meta({ description: 'Allows uploading the signature' })
            .exactOptional(),
          force_advanced_signature_details: z
            .stringbool()
            .default(false)
            .meta({
              description: 'Turning on advanced signature details for the signature request',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        })
        .exactOptional(),
      signing_redirect_url: z
        .string()
        .meta({
          description: 'The URL you want signers redirected to after they successfully sign.',
        })
        .exactOptional(),
      skip_me_now: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        })
        .exactOptional(),
      subject: z
        .string()
        .max(200)
        .meta({ description: 'The subject in the email that will be sent to the signers.' })
        .exactOptional(),
      test_mode: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        })
        .exactOptional(),
      type: z
        .enum(['send_document', 'request_signature'])
        .default('request_signature')
        .meta({
          description:
            'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
        })
        .exactOptional(),
      use_preexisting_fields: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        })
        .exactOptional(),
      use_text_tags: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        })
        .exactOptional(),
      ignore_text_tags_extraction_errors: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        })
        .exactOptional(),
      populate_auto_fill_fields: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        })
        .exactOptional(),
      expires_at: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .nullable()
            .meta({
              description:
                'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
            }),
        )
        .exactOptional(),
    })
    .meta({ description: '' }),
  json: UnclaimedDraftCreateEmbeddedRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})

export const postUnclaimedDraftCreateEmbeddedWithTemplateHandler = defineHandler({
  form: z.object({
    allow_decline: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      })
      .exactOptional(),
    allow_reassign: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      })
      .exactOptional(),
    ccs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubCCSchema),
      )
      .meta({
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description:
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      }),
    custom_fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .object({
              editor: z
                .string()
                .meta({
                  description:
                    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                }),
              required: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description:
                    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            }),
        ),
      )
      .meta({
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      })
      .exactOptional(),
    editor_options: z
      .object({
        allow_edit_signers: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows requesters to edit the list of signers' })
          .exactOptional(),
        allow_edit_documents: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows requesters to edit documents, including delete and add' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify editor options when a preparing a document',
      })
      .exactOptional(),
    field_options: SubFieldOptionsSchema.exactOptional(),
    files: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .meta({
        description:
          'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
      })
      .exactOptional(),
    file_urls: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
      })
      .exactOptional(),
    force_signer_roles: z
      .stringbool()
      .default(false)
      .meta({ description: 'Provide users the ability to review/edit the template signer roles.' })
      .exactOptional(),
    force_subject_message: z
      .stringbool()
      .default(false)
      .meta({
        description: 'Provide users the ability to review/edit the template subject and message.',
      })
      .exactOptional(),
    hold_request: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
      })
      .exactOptional(),
    is_for_embedded_signing: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(5000)
      .meta({ description: 'The custom message in the email that will be sent to the signers.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.any())
      .meta({
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      })
      .exactOptional(),
    preview_only: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
      })
      .exactOptional(),
    requester_email_address: z
      .email()
      .meta({
        description:
          'The email address of the user that should be designated as the requester of this draft.',
      }),
    requesting_redirect_url: z
      .string()
      .meta({
        description:
          'The URL you want signers redirected to after they successfully request a signature.',
      })
      .exactOptional(),
    show_preview: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      })
      .exactOptional(),
    show_progress_stepper: z
      .stringbool()
      .default(true)
      .meta({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      })
      .exactOptional(),
    signers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubUnclaimedDraftTemplateSignerSchema),
      )
      .meta({ description: 'Add Signers to your Templated-based Signature Request.' })
      .exactOptional(),
    signing_options: z
      .object({
        default_type: z
          .enum(['draw', 'phone', 'type', 'upload'])
          .meta({ description: 'The default type shown (limited to the listed types)' }),
        draw: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows drawing the signature' })
          .exactOptional(),
        phone: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows using a smartphone to email the signature' })
          .exactOptional(),
        type: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows typing the signature' })
          .exactOptional(),
        upload: z
          .stringbool()
          .default(false)
          .meta({ description: 'Allows uploading the signature' })
          .exactOptional(),
        force_advanced_signature_details: z
          .stringbool()
          .default(false)
          .meta({ description: 'Turning on advanced signature details for the signature request' })
          .exactOptional(),
      })
      .meta({
        description:
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      })
      .exactOptional(),
    signing_redirect_url: z
      .string()
      .meta({ description: 'The URL you want signers redirected to after they successfully sign.' })
      .exactOptional(),
    skip_me_now: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject in the email that will be sent to the signers.' })
      .exactOptional(),
    template_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
      }),
    test_mode: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      })
      .exactOptional(),
    title: z
      .string()
      .max(255)
      .meta({ description: 'The title you want to assign to the SignatureRequest.' })
      .exactOptional(),
    populate_auto_fill_fields: z
      .stringbool()
      .default(false)
      .meta({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      })
      .exactOptional(),
    allow_ccs: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
      })
      .exactOptional(),
  }),
  json: UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})

export const postUnclaimedDraftEditAndResendSignatureRequestIdHandler = defineHandler({
  param: z.object({ signature_request_id: z.string() }),
  json: UnclaimedDraftEditAndResendRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})
