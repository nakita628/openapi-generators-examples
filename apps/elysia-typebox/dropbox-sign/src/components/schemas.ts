import { t } from 'elysia'

export const AccountApiKeyCreateRequestSchema = t.Object({
  name: t.String({
    maxLength: 25,
    description: 'Name for the API key. Must be unique on the account and at most 25 characters.',
  }),
})

export const AccountApiKeyUpdateRequestSchema = t.Object({
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 25,
        description:
          'New name for the API key. Must be unique on the account and at most 25 characters.',
      }),
      t.Null(),
    ]),
  ),
  is_primary: t.Optional(
    t.Union([
      t.Boolean({
        description:
          "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
      }),
      t.Null(),
    ]),
  ),
})

export const AccountCreateRequestSchema = t.Object({
  client_id: t.Optional(
    t.String({
      description:
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
    }),
  ),
  client_secret: t.Optional(
    t.String({
      description:
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
    }),
  ),
  email_address: t.String({
    format: 'email',
    description: 'The email address which will be associated with the new Account.',
  }),
  locale: t.Optional(
    t.String({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    }),
  ),
})

export const DateFormatSchema = t.UnionEnum(['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY/MM/DD'], {
  description:
    'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  default: undefined,
})

export const RequiredSignatureTypeSchema = t.UnionEnum(['draw', 'phone', 'type', 'upload'], {
  description: 'A signature creation method a signer may use.',
  default: undefined,
})

export const AccountSettingsUpdateRequestSchema = t.Object(
  {
    set: t.Optional(
      t.Object(
        {
          company: t.Optional(
            t.String({ description: 'Company name associated with this account or team.' }),
          ),
          custom_signing_redirect_enabled: t.Optional(
            t.Boolean({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }),
          ),
          custom_signing_redirect_url: t.Optional(
            t.String({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }),
          ),
          custom_tagline: t.Optional(
            t.String({ description: 'Company tagline shown with the account or team branding.' }),
          ),
          date_format: t.Optional(DateFormatSchema),
          is_signature_reminders_enabled: t.Optional(
            t.Boolean({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }),
          ),
          request_email_from: t.Optional(
            t.String({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }),
          ),
          request_email_signature: t.Optional(
            t.String({ description: 'Text appended to the end of signature request emails.' }),
          ),
          required_signature_types: t.Optional(
            t.Array(RequiredSignatureTypeSchema, {
              uniqueItems: true,
              description: 'Signature creation methods a signer is allowed to use.',
            }),
          ),
          should_enable_tamper_proof: t.Optional(
            t.Boolean({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }),
          ),
          should_include_distinct_pdfs: t.Optional(
            t.Boolean({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }),
          ),
          should_offer_signer_access_code: t.Optional(
            t.Boolean({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }),
          ),
          should_offer_signer_sms_authentication: t.Optional(
            t.Boolean({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }),
          ),
          should_remove_document_id: t.Optional(
            t.Boolean({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }),
          ),
          is_notify_on_sign_enabled: t.Optional(
            t.Boolean({
              description: 'Whether to notify the account when someone signs a document it sent.',
            }),
          ),
          is_notify_on_view_enabled: t.Optional(
            t.Boolean({
              description: 'Whether to notify the account when someone opens a document it sent.',
            }),
          ),
          should_autocomplete: t.Optional(
            t.Boolean({
              description:
                'Whether values entered in text fields are saved and suggested for future signature requests.',
            }),
          ),
          should_include_requested_pdfs: t.Optional(
            t.Boolean({
              description:
                'Whether to email the account a PDF copy when a signature request it sent is completed.',
            }),
          ),
          should_include_requested_pdfs_for_others: t.Optional(
            t.Boolean({
              description:
                'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
            }),
          ),
          should_include_sent_doc_pdfs: t.Optional(
            t.Boolean({
              description: 'Whether to email the account a PDF copy when it sends a document.',
            }),
          ),
          should_include_sent_doc_pdfs_for_others: t.Optional(
            t.Boolean({
              description:
                'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
            }),
          ),
          should_send_daily_summary: t.Optional(
            t.Boolean({
              description:
                'Whether to send the account a daily email summarizing outstanding signature requests.',
            }),
          ),
          should_send_embedded_signature_conf_emails: t.Optional(
            t.Boolean({
              description:
                'Whether to notify the account when it signs a document on a third-party site.',
            }),
          ),
          should_send_ordered_sr_email: t.Optional(
            t.Boolean({
              description:
                'Whether to notify all parties when an ordered signature request starts.',
            }),
          ),
          should_send_outbound_conf_emails: t.Optional(
            t.Boolean({
              description: 'Whether to notify the account when it signs and sends a document.',
            }),
          ),
          template_link_signature_emails_enabled: t.Optional(
            t.Boolean({
              description:
                'Whether to notify the account when someone signs a document sent by its team through a template link.',
            }),
          ),
        },
        {
          additionalProperties: t.Unknown(),
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        },
      ),
    ),
    unset: t.Optional(
      t.Array(
        t.UnionEnum(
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
        },
      ),
    ),
  },
  { minProperties: 1, additionalProperties: false },
)

export const AccountUpdateRequestSchema = t.Object({
  account_id: t.Optional(t.Union([t.String({ description: 'The ID of the Account' }), t.Null()])),
  callback_url: t.Optional(
    t.String({ description: 'The URL that Dropbox Sign should POST events to.' }),
  ),
  locale: t.Optional(
    t.String({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    }),
  ),
})

export const AccountVerifyRequestSchema = t.Object({
  email_address: t.String({
    format: 'email',
    description: 'Email address to run the verification for.',
  }),
})

export const SubOAuthSchema = t.Object(
  {
    callback_url: t.Optional(
      t.String({
        description:
          'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
      }),
    ),
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'request_signature',
            'basic_account_info',
            'account_access',
            'signature_request_access',
            'template_access',
            'team_access',
            'api_app_access',
            '',
          ],
          { default: undefined },
        ),
        {
          description:
            'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
        },
      ),
    ),
  },
  { description: 'OAuth related parameters.' },
)

export const SubOptionsSchema = t.Object(
  {
    can_insert_everywhere: t.Optional(
      t.Boolean({
        description: 'Determines if signers can use "Insert Everywhere" when signing a document.',
        default: false,
      }),
    ),
  },
  { description: 'Additional options supported by API App.' },
)

export const SubWhiteLabelingOptionsSchema = t.Object(
  {
    header_background_color: t.Optional(t.String({ default: '#1a1a1a' })),
    legal_version: t.Optional(t.UnionEnum(['terms1', 'terms2'], { default: 'terms1' })),
    link_color: t.Optional(t.String({ default: '#0061FE' })),
    page_background_color: t.Optional(t.String({ default: '#f7f8f9' })),
    primary_button_color: t.Optional(t.String({ default: '#0061FE' })),
    primary_button_color_hover: t.Optional(t.String({ default: '#0061FE' })),
    primary_button_text_color: t.Optional(t.String({ default: '#ffffff' })),
    primary_button_text_color_hover: t.Optional(t.String({ default: '#ffffff' })),
    secondary_button_color: t.Optional(t.String({ default: '#ffffff' })),
    secondary_button_color_hover: t.Optional(t.String({ default: '#ffffff' })),
    secondary_button_text_color: t.Optional(t.String({ default: '#0061FE' })),
    secondary_button_text_color_hover: t.Optional(t.String({ default: '#0061FE' })),
    text_color1: t.Optional(t.String({ default: '#808080' })),
    text_color2: t.Optional(t.String({ default: '#ffffff' })),
    reset_to_default: t.Optional(
      t.Boolean({
        description:
          'Resets white labeling options to defaults. Only useful when updating an API App.',
      }),
    ),
  },
  {
    description:
      "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
  },
)

export const ApiAppCreateRequestSchema = t.Object({
  callback_url: t.Optional(
    t.String({ description: 'The URL at which the ApiApp should receive event callbacks.' }),
  ),
  custom_logo_file: t.Optional(
    t.File({
      description:
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
    }),
  ),
  domains: t.Array(t.String(), {
    minItems: 1,
    maxItems: 10,
    description: 'The domain names the ApiApp will be associated with.',
  }),
  name: t.String({ description: 'The name you want to assign to the ApiApp.' }),
  oauth: t.Optional(SubOAuthSchema),
  options: t.Optional(SubOptionsSchema),
  white_labeling_options: t.Optional(SubWhiteLabelingOptionsSchema),
})

export const ApiAppUpdateRequestSchema = t.Object({
  callback_url: t.Optional(
    t.String({ description: 'The URL at which the API App should receive event callbacks.' }),
  ),
  custom_logo_file: t.Optional(
    t.File({
      description:
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
    }),
  ),
  domains: t.Optional(
    t.Array(t.String(), {
      maxItems: 10,
      description: 'The domain names the ApiApp will be associated with.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name you want to assign to the ApiApp.' })),
  oauth: t.Optional(SubOAuthSchema),
  options: t.Optional(SubOptionsSchema),
  white_labeling_options: t.Optional(SubWhiteLabelingOptionsSchema),
})

export const DocumentFieldDetectionRequestSchema = t.Object({
  file: t.Optional(
    t.File({
      description:
        'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
    }),
  ),
  file_url: t.Optional(
    t.String({
      format: 'uri',
      description:
        'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
    }),
  ),
  detection_mode: t.Union(
    [
      t.String({ pattern: '^annotations$', example: 'annotations' }),
      t.String({ pattern: '^text_tags$', example: 'text_tags' }),
    ],
    {
      description:
        'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
    },
  ),
  page_range: t.Optional(
    t.String({
      pattern: '^(?:all|\\d+(?:-\\d+)?(?:,\\d+(?:-\\d+)?)*)$',
      example: '0-2,5,7-9',
      description:
        'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
    }),
  ),
})

export const SubEditorOptionsSchema = t.Object(
  {
    allow_edit_signers: t.Optional(
      t.Boolean({ description: 'Allows requesters to edit the list of signers', default: false }),
    ),
    allow_edit_documents: t.Optional(
      t.Boolean({
        description: 'Allows requesters to edit documents, including delete and add',
        default: false,
      }),
    ),
  },
  {
    description: 'This allows the requester to specify editor options when a preparing a document',
  },
)

export const SubMergeFieldSchema = t.Object({
  name: t.String({ description: 'The name of the merge field. Must be unique.' }),
  type: t.UnionEnum(['text', 'checkbox'], {
    description: 'The type of merge field.',
    default: undefined,
  }),
})

export const EmbeddedEditUrlRequestSchema = t.Object({
  allow_edit_ccs: t.Optional(
    t.Boolean({
      description:
        'This allows the requester to enable/disable to add or change CC roles when editing the template.',
      default: false,
    }),
  ),
  cc_roles: t.Optional(
    t.Array(t.String(), {
      description:
        'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
    }),
  ),
  editor_options: t.Optional(SubEditorOptionsSchema),
  force_signer_roles: t.Optional(
    t.Boolean({
      description: 'Provide users the ability to review/edit the template signer roles.',
      default: false,
    }),
  ),
  force_subject_message: t.Optional(
    t.Boolean({
      description: 'Provide users the ability to review/edit the template subject and message.',
      default: false,
    }),
  ),
  merge_fields: t.Optional(
    t.Array(SubMergeFieldSchema, {
      description:
        'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
    }),
  ),
  preview_only: t.Optional(
    t.Boolean({
      description:
        "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
      default: false,
    }),
  ),
  show_preview: t.Optional(
    t.Boolean({
      description: 'This allows the requester to enable the editor/preview experience.',
      default: false,
    }),
  ),
  show_progress_stepper: t.Optional(
    t.Boolean({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      default: true,
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
})

export const FaxLineAddUserRequestSchema = t.Object({
  number: t.String({ description: 'The Fax Line number' }),
  account_id: t.Optional(
    t.String({ example: 'ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97', description: 'Account ID' }),
  ),
  email_address: t.Optional(t.String({ format: 'email', description: 'Email address' })),
})

export const FaxLineAreaCodeGetStateEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const FaxLineAreaCodeGetProvinceEnumSchema = t.UnionEnum(
  ['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'],
  { default: undefined },
)

export const FaxLineAreaCodeGetCountryEnumSchema = t.UnionEnum(['CA', 'US', 'UK'], {
  default: undefined,
})

export const FaxLineCreateRequestSchema = t.Object({
  area_code: t.Integer({ maximum: 9007199254740991, description: 'Area code of the new Fax Line' }),
  country: t.UnionEnum(['CA', 'US', 'UK'], {
    description: 'Country of the area code',
    default: undefined,
  }),
  city: t.Optional(t.String({ description: 'City of the area code' })),
  account_id: t.Optional(
    t.String({
      example: 'ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97',
      description: 'Account ID of the account that will be assigned this new Fax Line',
    }),
  ),
})

export const FaxLineDeleteRequestSchema = t.Object({
  number: t.String({ description: 'The Fax Line number' }),
})

export const FaxLineRemoveUserRequestSchema = t.Object({
  number: t.String({ description: 'The Fax Line number' }),
  account_id: t.Optional(
    t.String({
      example: 'ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97',
      description: 'Account ID of the user to remove access',
    }),
  ),
  email_address: t.Optional(
    t.String({ format: 'email', description: 'Email address of the user to remove access' }),
  ),
})

export const FaxSendRequestSchema = t.Object({
  recipient: t.String({
    example: 'recipient@example.com',
    description: 'Recipient of the fax \nCan be a phone number in E.164 format or email address',
  }),
  sender: t.Optional(
    t.String({
      example: 'sender@example.com',
      description: 'Fax Send From Sender (used only with fax number)',
    }),
  ),
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  test_mode: t.Optional(t.Boolean({ description: 'API Test Mode Setting', default: false })),
  cover_page_to: t.Optional(
    t.String({ example: 'Recipient Name', description: 'Fax cover page recipient information' }),
  ),
  cover_page_from: t.Optional(
    t.String({ example: 'Sender Name', description: 'Fax cover page sender information' }),
  ),
  cover_page_message: t.Optional(
    t.String({
      example: 'Please find the attached documents.',
      description: 'Fax Cover Page Message',
    }),
  ),
  title: t.Optional(t.String({ example: 'Fax Title', description: 'Fax Title' })),
})

export const OAuthTokenGenerateRequestSchema = t.Object({
  client_id: t.String({ description: 'The client id of the app requesting authorization.' }),
  client_secret: t.String({ description: 'The secret token of your app.' }),
  code: t.String({ description: 'The code passed to your callback when the user granted access.' }),
  grant_type: t.String({
    description: 'When generating a new token use `authorization_code`.',
    default: 'authorization_code',
  }),
  state: t.String({ description: 'Same as the state you specified earlier.' }),
})

export const OAuthTokenRefreshRequestSchema = t.Object({
  grant_type: t.String({
    description: 'When refreshing an existing token use `refresh_token`.',
    default: 'refresh_token',
  }),
  refresh_token: t.String({
    description: 'The token provided when you got the expired access token.',
  }),
  client_id: t.Optional(
    t.String({
      description:
        'The client ID for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
    }),
  ),
  client_secret: t.Optional(
    t.String({
      description:
        'The client secret for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
    }),
  ),
})

export const ReportCreateRequestSchema = t.Object({
  end_date: t.String({
    description: 'The (inclusive) end date for the report data in `MM/DD/YYYY` format.',
  }),
  report_type: t.Array(
    t.UnionEnum(['user_activity', 'document_status', 'sms_activity', 'fax_usage'], {
      default: undefined,
    }),
    {
      minItems: 1,
      maxItems: 2,
      description:
        'The type(s) of the report you are requesting. Allowed values are `user_activity` and `document_status`. User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
    },
  ),
  start_date: t.String({
    description: 'The (inclusive) start date for the report data in `MM/DD/YYYY` format.',
  }),
})

export const SubBulkSignerListCustomFieldSchema = t.Object({
  name: t.String({
    description: "The name of the custom field. Must be the field's `name` or `api_id`.",
  }),
  value: t.String({ description: 'The value of the custom field.' }),
})

export const SubSignatureRequestTemplateSignerSchema = t.Object({
  role: t.String({
    description: "Must match an existing role in chosen Template(s). It's case-sensitive.",
  }),
  name: t.String({ description: 'The name of the signer.' }),
  email_address: t.String({ format: 'email', description: 'The email address of the signer.' }),
  pin: t.Optional(
    t.String({
      minLength: 4,
      maxLength: 12,
      description:
        "The 4- to 12-character access code that will secure this signer's signature page.",
    }),
  ),
  sms_phone_number: t.Optional(
    t.String({
      description:
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
    }),
  ),
  sms_phone_number_type: t.Optional(
    t.UnionEnum(['authentication', 'delivery'], {
      description:
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
      default: undefined,
    }),
  ),
})

export const SubBulkSignerListSchema = t.Object({
  custom_fields: t.Optional(
    t.Array(SubBulkSignerListCustomFieldSchema, {
      description: 'An array of custom field values.',
    }),
  ),
  signers: t.Optional(
    t.Array(SubSignatureRequestTemplateSignerSchema, {
      description:
        'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      maxProperties: 10,
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
})

export const SubCCSchema = t.Object({
  role: t.String({
    description:
      'Must match an existing CC role in chosen Template(s). Multiple CC recipients cannot share the same CC role.',
  }),
  email_address: t.String({
    format: 'email',
    description: 'The email address of the CC recipient.',
  }),
})

export const SubCustomFieldSchema = t.Object(
  {
    editor: t.Optional(
      t.String({
        description:
          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
      }),
    ),
    name: t.String({
      description:
        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
    }),
    required: t.Optional(
      t.Boolean({
        description:
          'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
        default: false,
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
      }),
    ),
  },
  {
    description:
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
  },
)

export const SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema = t.Object({
  template_ids: t.Array(t.String(), {
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  signer_file: t.Optional(
    t.File({
      description:
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
    }),
  ),
  signer_list: t.Optional(
    t.Array(SubBulkSignerListSchema, {
      description:
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    }),
  ),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  ccs: t.Optional(
    t.Array(SubCCSchema, {
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: t.String({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      maxProperties: 10,
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_redirect_url: t.Optional(
    t.String({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const SignatureRequestBulkSendWithTemplateRequestSchema = t.Object({
  template_ids: t.Array(t.String(), {
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  signer_file: t.Optional(
    t.File({
      description:
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
    }),
  ),
  signer_list: t.Optional(
    t.Array(SubBulkSignerListSchema, {
      description:
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    }),
  ),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  ccs: t.Optional(
    t.Array(SubCCSchema, {
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: t.Optional(
    t.String({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      maxProperties: 10,
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_redirect_url: t.Optional(
    t.String({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const SubSignatureRequestSignerSchema = t.Object({
  name: t.String({ description: 'The name of the signer.' }),
  email_address: t.String({ format: 'email', description: 'The email address of the signer.' }),
  order: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The order the signer is required to sign in.',
      }),
      t.Null(),
    ]),
  ),
  pin: t.Optional(
    t.String({
      minLength: 4,
      maxLength: 12,
      description:
        "The 4- to 12-character access code that will secure this signer's signature page.",
    }),
  ),
  sms_phone_number: t.Optional(
    t.String({
      description:
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
    }),
  ),
  sms_phone_number_type: t.Optional(
    t.UnionEnum(['authentication', 'delivery'], {
      description:
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
      default: undefined,
    }),
  ),
})

export const SubSignatureRequestGroupedSignersSchema = t.Object({
  group: t.String({ description: 'The name of the group.' }),
  order: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The order the group is required to sign in. Use this instead of Signer-level `order`.',
      }),
      t.Null(),
    ]),
  ),
  signers: t.Array(SubSignatureRequestSignerSchema, {
    description:
      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
  }),
})

export const SubAttachmentSchema = t.Object({
  instructions: t.Optional(
    t.String({ description: 'The instructions for uploading the attachment.' }),
  ),
  name: t.String({ description: 'The name of attachment.' }),
  required: t.Optional(
    t.Boolean({ description: 'Determines if the attachment must be uploaded.', default: false }),
  ),
  signer_index: t.Integer({
    maximum: 9007199254740991,
    description:
      "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
  }),
})

export const SubFieldOptionsSchema = t.Object(
  {
    date_format: t.UnionEnum(
      [
        'MM / DD / YYYY',
        'MM - DD - YYYY',
        'DD / MM / YYYY',
        'DD - MM - YYYY',
        'YYYY / MM / DD',
        'YYYY - MM - DD',
      ],
      {
        description:
          'Allows requester to specify the date format (see list of allowed [formats](/api/reference/constants/#date-formats))\n\n**NOTE:** Only available for Premium and higher.',
        default: undefined,
      },
    ),
  },
  { description: 'This allows the requester to specify field options for a signature request.' },
)

export const SubFormFieldGroupSchema = t.Object({
  group_id: t.String({
    description:
      'ID of group. Use this to reference a specific group from the `group` value in `form_fields_per_document`.',
  }),
  group_label: t.String({ description: 'Name of the group' }),
  requirement: t.String({
    description:
      'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
  }),
})

export const SubFormFieldRuleTriggerSchema = t.Object({
  id: t.String({
    description:
      'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
  }),
  operator: t.UnionEnum(['any', 'is', 'match', 'none', 'not'], {
    description:
      'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
    default: undefined,
  }),
  value: t.Optional(
    t.String({
      description:
        '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
    }),
  ),
  values: t.Optional(
    t.Array(t.String(), {
      description:
        '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
    }),
  ),
})

export const SubFormFieldRuleActionSchema = t.Object({
  field_id: t.Optional(
    t.String({
      description:
        '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
    }),
  ),
  group_id: t.Optional(
    t.String({
      description:
        '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
    }),
  ),
  hidden: t.Boolean({
    description: '`true` to hide the target field when rule is satisfied, otherwise `false`.',
  }),
  type: t.UnionEnum(['change-field-visibility', 'change-group-visibility'], { default: undefined }),
})

export const SubFormFieldRuleSchema = t.Object({
  id: t.String({ description: 'Must be unique across all defined rules.' }),
  trigger_operator: t.String({
    description: 'Currently only `AND` is supported. Support for `OR` is being worked on.',
    default: 'AND',
  }),
  triggers: t.Array(SubFormFieldRuleTriggerSchema, {
    minItems: 1,
    maxItems: 1,
    description:
      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
  }),
  actions: t.Array(SubFormFieldRuleActionSchema, {
    minItems: 1,
    description:
      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
  }),
})

export const SubFormFieldsPerDocumentBaseSchema = t.Object(
  {
    document_index: t.Integer({
      maximum: 9007199254740991,
      description:
        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
    }),
    api_id: t.String({
      description:
        'An identifier for the field that is unique across all documents in the request.',
    }),
    height: t.Integer({ maximum: 9007199254740991, description: 'Size of the field in pixels.' }),
    name: t.Optional(t.String({ description: 'Display name for the field.' })),
    page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
        }),
        t.Null(),
      ]),
    ),
    required: t.Boolean({ description: 'Whether this field is required.' }),
    signer: t.String({
      description:
        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
    }),
    type: t.String(),
    width: t.Integer({ maximum: 9007199254740991, description: 'Size of the field in pixels.' }),
    x: t.Integer({
      maximum: 9007199254740991,
      description: 'Location coordinates of the field in pixels.',
    }),
    y: t.Integer({
      maximum: 9007199254740991,
      description: 'Location coordinates of the field in pixels.',
    }),
  },
  {
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  },
)

export const SubSigningOptionsSchema = t.Object(
  {
    default_type: t.UnionEnum(['draw', 'phone', 'type', 'upload'], {
      description: 'The default type shown (limited to the listed types)',
      default: undefined,
    }),
    draw: t.Optional(t.Boolean({ description: 'Allows drawing the signature', default: false })),
    phone: t.Optional(
      t.Boolean({
        description: 'Allows using a smartphone to email the signature',
        default: false,
      }),
    ),
    type: t.Optional(t.Boolean({ description: 'Allows typing the signature', default: false })),
    upload: t.Optional(
      t.Boolean({ description: 'Allows uploading the signature', default: false }),
    ),
    force_advanced_signature_details: t.Optional(
      t.Boolean({
        description: 'Turning on advanced signature details for the signature request',
        default: false,
      }),
    ),
  },
  {
    description:
      'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
  },
)

export const SignatureRequestCreateEmbeddedRequestSchema = t.Object({
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: t.Optional(
    t.Array(SubSignatureRequestSignerSchema, {
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: t.Optional(
    t.Array(SubSignatureRequestGroupedSignersSchema, {
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  allow_reassign: t.Optional(
    t.Boolean({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
      default: false,
    }),
  ),
  attachments: t.Optional(
    t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
  ),
  cc_email_addresses: t.Optional(
    t.Array(t.String({ format: 'email' }), {
      description: 'The email addresses that should be CCed.',
    }),
  ),
  client_id: t.String({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: t.Optional(SubFieldOptionsSchema),
  form_field_groups: t.Optional(
    t.Array(SubFormFieldGroupSchema, {
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: t.Optional(
    t.Array(SubFormFieldRuleSchema, {
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: t.Optional(
    t.Array(SubFormFieldsPerDocumentBaseSchema, {
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: t.Optional(
    t.Boolean({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      default: false,
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: t.Optional(SubSigningOptionsSchema),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  use_text_tags: t.Optional(
    t.Boolean({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      default: false,
    }),
  ),
  ignore_text_tags_extraction_errors: t.Optional(
    t.Boolean({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      default: false,
    }),
  ),
  populate_auto_fill_fields: t.Optional(
    t.Boolean({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      default: false,
    }),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const SignatureRequestCreateEmbeddedWithTemplateRequestSchema = t.Object({
  template_ids: t.Array(t.String(), {
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  ccs: t.Optional(
    t.Array(SubCCSchema, {
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: t.String({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signers: t.Array(SubSignatureRequestTemplateSignerSchema, {
    description: 'Add Signers to your Templated-based Signature Request.',
  }),
  signing_options: t.Optional(SubSigningOptionsSchema),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  populate_auto_fill_fields: t.Optional(
    t.Boolean({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      default: false,
    }),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const SignatureRequestEditRequestSchema = t.Object({
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: t.Optional(
    t.Array(SubSignatureRequestSignerSchema, {
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: t.Optional(
    t.Array(SubSignatureRequestGroupedSignersSchema, {
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  allow_reassign: t.Optional(
    t.Boolean({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      default: false,
    }),
  ),
  attachments: t.Optional(
    t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
  ),
  cc_email_addresses: t.Optional(
    t.Array(t.String({ format: 'email' }), {
      description: 'The email addresses that should be CCed.',
    }),
  ),
  client_id: t.Optional(
    t.String({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: t.Optional(SubFieldOptionsSchema),
  form_field_groups: t.Optional(
    t.Array(SubFormFieldGroupSchema, {
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: t.Optional(
    t.Array(SubFormFieldRuleSchema, {
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: t.Optional(
    t.Array(SubFormFieldsPerDocumentBaseSchema, {
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: t.Optional(
    t.Boolean({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      default: false,
    }),
  ),
  is_eid: t.Optional(
    t.Boolean({
      description:
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      default: false,
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: t.Optional(SubSigningOptionsSchema),
  signing_redirect_url: t.Optional(
    t.String({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  use_text_tags: t.Optional(
    t.Boolean({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      default: false,
    }),
  ),
  ignore_text_tags_extraction_errors: t.Optional(
    t.Boolean({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      default: false,
    }),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const SignatureRequestEditEmbeddedRequestSchema = t.Object({
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: t.Optional(
    t.Array(SubSignatureRequestSignerSchema, {
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: t.Optional(
    t.Array(SubSignatureRequestGroupedSignersSchema, {
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  allow_reassign: t.Optional(
    t.Boolean({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
      default: false,
    }),
  ),
  attachments: t.Optional(
    t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
  ),
  cc_email_addresses: t.Optional(
    t.Array(t.String({ format: 'email' }), {
      description: 'The email addresses that should be CCed.',
    }),
  ),
  client_id: t.String({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: t.Optional(SubFieldOptionsSchema),
  form_field_groups: t.Optional(
    t.Array(SubFormFieldGroupSchema, {
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: t.Optional(
    t.Array(SubFormFieldRuleSchema, {
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: t.Optional(
    t.Array(SubFormFieldsPerDocumentBaseSchema, {
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: t.Optional(
    t.Boolean({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      default: false,
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: t.Optional(SubSigningOptionsSchema),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  use_text_tags: t.Optional(
    t.Boolean({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      default: false,
    }),
  ),
  ignore_text_tags_extraction_errors: t.Optional(
    t.Boolean({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      default: false,
    }),
  ),
  populate_auto_fill_fields: t.Optional(
    t.Boolean({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      default: false,
    }),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const SignatureRequestEditEmbeddedWithTemplateRequestSchema = t.Object({
  template_ids: t.Array(t.String(), {
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  ccs: t.Optional(
    t.Array(SubCCSchema, {
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: t.String({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signers: t.Array(SubSignatureRequestTemplateSignerSchema, {
    description: 'Add Signers to your Templated-based Signature Request.',
  }),
  signing_options: t.Optional(SubSigningOptionsSchema),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  populate_auto_fill_fields: t.Optional(
    t.Boolean({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      default: false,
    }),
  ),
})

export const SignatureRequestEditWithTemplateRequestSchema = t.Object(
  {
    template_ids: t.Array(t.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    allow_decline: t.Optional(
      t.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: t.Optional(
      t.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: t.Optional(
      t.Array(SubCustomFieldSchema, {
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      }),
    ),
    files: t.Optional(
      t.Array(t.File(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: t.Optional(
      t.Array(t.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    is_eid: t.Optional(
      t.Boolean({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        default: false,
      }),
    ),
    message: t.Optional(
      t.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signers: t.Array(SubSignatureRequestTemplateSignerSchema, {
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
    signing_options: t.Optional(SubSigningOptionsSchema),
    signing_redirect_url: t.Optional(
      t.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: t.Optional(
      t.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
  },
  { description: '' },
)

export const SignatureRequestRemindRequestSchema = t.Object({
  email_address: t.String({
    format: 'email',
    description: 'The email address of the signer to send a reminder to.',
  }),
  name: t.Optional(
    t.String({
      description:
        'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
    }),
  ),
})

export const SignatureRequestSendRequestSchema = t.Object({
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: t.Optional(
    t.Array(SubSignatureRequestSignerSchema, {
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: t.Optional(
    t.Array(SubSignatureRequestGroupedSignersSchema, {
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  allow_reassign: t.Optional(
    t.Boolean({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      default: false,
    }),
  ),
  attachments: t.Optional(
    t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
  ),
  cc_email_addresses: t.Optional(
    t.Array(t.String({ format: 'email' }), {
      description: 'The email addresses that should be CCed.',
    }),
  ),
  client_id: t.Optional(
    t.String({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: t.Optional(SubFieldOptionsSchema),
  form_field_groups: t.Optional(
    t.Array(SubFormFieldGroupSchema, {
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: t.Optional(
    t.Array(SubFormFieldRuleSchema, {
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: t.Optional(
    t.Array(SubFormFieldsPerDocumentBaseSchema, {
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: t.Optional(
    t.Boolean({
      description:
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      default: false,
    }),
  ),
  is_eid: t.Optional(
    t.Boolean({
      description:
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      default: false,
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: t.Optional(SubSigningOptionsSchema),
  signing_redirect_url: t.Optional(
    t.String({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  use_text_tags: t.Optional(
    t.Boolean({
      description:
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      default: false,
    }),
  ),
  ignore_text_tags_extraction_errors: t.Optional(
    t.Boolean({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      default: false,
    }),
  ),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const SignatureRequestSendWithTemplateRequestSchema = t.Object(
  {
    template_ids: t.Array(t.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    allow_decline: t.Optional(
      t.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: t.Optional(
      t.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: t.Optional(
      t.Array(SubCustomFieldSchema, {
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      }),
    ),
    files: t.Optional(
      t.Array(t.File(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: t.Optional(
      t.Array(t.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    is_eid: t.Optional(
      t.Boolean({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        default: false,
      }),
    ),
    message: t.Optional(
      t.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signers: t.Array(SubSignatureRequestTemplateSignerSchema, {
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
    signing_options: t.Optional(SubSigningOptionsSchema),
    signing_redirect_url: t.Optional(
      t.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: t.Optional(
      t.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: '' },
)

export const SignatureRequestUpdateRequestSchema = t.Object({
  email_address: t.Optional(
    t.String({
      format: 'email',
      description:
        'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
    }),
  ),
  signature_id: t.String({ description: 'The signature ID for the recipient.' }),
  expires_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      }),
      t.Null(),
    ]),
  ),
})

export const DataResidencySchema = t.UnionEnum(['us', 'eu', 'au', 'jp', 'uk', 'ca'], {
  description: "Region where the team's documents are stored at rest.",
  default: undefined,
})

export const SubFormFieldsPerDocumentCheckboxSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description: 'A yes/no checkbox. Use the `SubFormFieldsPerDocumentCheckbox` class.',
        default: 'checkbox',
      }),
      group: t.Optional(
        t.String({
          description: 'String referencing group defined in `form_field_groups` parameter.',
        }),
      ),
      is_checked: t.Boolean({
        description: '`true` for checking the checkbox field by default, otherwise `false`.',
      }),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentCheckboxMergeSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description:
          'A checkbox field that has default value set using pre-filled data. Use the `SubFormFieldsPerDocumentCheckboxMerge` class.',
        default: 'checkbox-merge',
      }),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentDateSignedSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description: 'A date. Use the `SubFormFieldsPerDocumentDateSigned` class.',
        default: 'date_signed',
      }),
      font_family: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Font family for the field.', default: undefined },
        ),
      ),
      font_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentDropdownSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description:
          'An input field for dropdowns. Use the `SubFormFieldsPerDocumentDropdown` class.',
        default: 'dropdown',
      }),
      options: t.Array(t.String(), {
        minItems: 1,
        description: 'Array of string values representing dropdown values.',
      }),
      content: t.Optional(
        t.String({ description: 'Selected value in `options` array. Value must exist in array.' }),
      ),
      font_family: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Font family for the field.', default: undefined },
        ),
      ),
      font_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentHyperlinkSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description: 'A hyperlink field. Use the `SubFormFieldsPerDocumentHyperlink` class.',
        default: 'hyperlink',
      }),
      content: t.String({ description: 'Link Text.' }),
      content_url: t.String({ description: 'Link URL.' }),
      font_family: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Font family for the field.', default: undefined },
        ),
      ),
      font_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentInitialsSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description:
          'An input field for initials. Use the `SubFormFieldsPerDocumentInitials` class.',
        default: 'initials',
      }),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentRadioSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description: 'An input field for radios. Use the `SubFormFieldsPerDocumentRadio` class.',
        default: 'radio',
      }),
      group: t.String({
        description: 'String referencing group defined in `form_field_groups` parameter.',
      }),
      is_checked: t.Boolean({
        description:
          '`true` for checking the radio field by default, otherwise `false`. Only one radio field per group can be `true`.',
      }),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentSignatureSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description: 'A signature input field. Use the `SubFormFieldsPerDocumentSignature` class.',
        default: 'signature',
      }),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentTextSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description: 'A text input field. Use the `SubFormFieldsPerDocumentText` class.',
        default: 'text',
      }),
      placeholder: t.Optional(t.String({ description: 'Placeholder value for text field.' })),
      auto_fill_type: t.Optional(
        t.String({
          description:
            'Auto fill type for populating fields automatically. Check out the list of [auto fill types](/api/reference/constants/#auto-fill-types) to learn more about the possible values.',
        }),
      ),
      link_id: t.Optional(
        t.String({
          description:
            'Link two or more text fields. Enter data into one linked text field, which automatically fill all other linked text fields.',
        }),
      ),
      masked: t.Optional(
        t.Boolean({
          description:
            'Masks entered data. For more information see [Masking sensitive information](https://faq.hellosign.com/hc/en-us/articles/360040742811-Masking-sensitive-information). `true` for masking the data in a text field, otherwise `false`.',
        }),
      ),
      validation_type: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.\n\n**NOTE:** When using `custom_regex` you are required to pass a second parameter `validation_custom_regex` and you can optionally provide `validation_custom_regex_format_label` for the error message the user will see in case of an invalid value.',
            default: undefined,
          },
        ),
      ),
      validation_custom_regex: t.Optional(t.String()),
      validation_custom_regex_format_label: t.Optional(t.String()),
      content: t.Optional(t.String({ description: 'Content of a `me_now` text field' })),
      font_family: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Font family for the field.', default: undefined },
        ),
      ),
      font_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentTextMergeSchema = t.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    t.Object({
      type: t.String({
        description:
          'A text field that has default text set using pre-filled data. Use the `SubFormFieldsPerDocumentTextMerge` class.',
        default: 'text-merge',
      }),
      font_family: t.Optional(
        t.UnionEnum(
          [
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
          ],
          { description: 'Font family for the field.', default: undefined },
        ),
      ),
      font_size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  { description: 'This class extends `SubFormFieldsPerDocumentBase`.' },
)

export const SubFormFieldsPerDocumentTypeEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const SubFormFieldsPerDocumentFontEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const NotifyCCRecipientEventSchema = t.UnionEnum(
  ['send', 'complete', 'view', 'decline', 'delegate'],
  {
    description: 'An event for which CC recipients can receive notifications.',
    default: undefined,
  },
)

export const SubUnclaimedDraftSignerSchema = t.Object({
  email_address: t.String({ format: 'email', description: 'The email address of the signer.' }),
  name: t.String({ description: 'The name of the signer.' }),
  order: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The order the signer is required to sign in.',
      }),
      t.Null(),
    ]),
  ),
})

export const SubUnclaimedDraftTemplateSignerSchema = t.Object({
  role: t.String({ description: 'Must match an existing role in chosen Template(s).' }),
  name: t.String({ description: 'The name of the signer filling the role of `role`.' }),
  email_address: t.String({
    format: 'email',
    description: 'The email address of the signer filling the role of `role`.',
  }),
})

export const SubTemplateRoleSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'The role name of the signer that will be displayed when the template is used to create a signature request.',
    }),
  ),
  order: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The order in which this signer role is required to sign.',
      }),
      t.Null(),
    ]),
  ),
})

export const TeamSettingLockSchema = t.UnionEnum(
  ['organization_admins', 'team_admins', 'members'],
  {
    description:
      'Who can change a locked team setting. Every property in `lock` accepts these values. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value.',
    default: undefined,
  },
)

export const TeamAddMemberRequestSchema = t.Object({
  account_id: t.Optional(
    t.String({
      description:
        '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
    }),
  ),
  email_address: t.Optional(
    t.String({
      format: 'email',
      description:
        '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
    }),
  ),
  role: t.Optional(
    t.UnionEnum(['Member', 'Developer', 'Team Manager', 'Admin'], {
      description:
        'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
      default: undefined,
    }),
  ),
})

export const TeamCreateRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of your Team.', default: 'Untitled Team' })),
  parent_team_id: t.Optional(
    t.String({
      example: '4fea99bfcf2b26bfccf6cea3e127fb8bb74d8d9c',
      description:
        'Id of an existing team to create this team under. Omit it to create a root team. Creating a subteam requires an organization admin.',
    }),
  ),
})

export const TeamRemoveMemberRequestSchema = t.Object({
  account_id: t.Optional(
    t.String({
      description:
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nAccount id to remove from your Team.',
    }),
  ),
  email_address: t.Optional(
    t.String({
      format: 'email',
      description:
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nEmail address of the Account to remove from your Team.',
    }),
  ),
  new_owner_email_address: t.Optional(
    t.String({
      format: 'email',
      description:
        'The email address of an Account on this Team to receive all documents, templates, and API apps (if applicable) from the removed Account. If not provided, and on an Enterprise plan, this data will remain with the removed Account.\n\n**NOTE:** Only available for Enterprise plans.',
    }),
  ),
  new_team_id: t.Optional(t.String({ description: 'Id of the new Team.' })),
  new_role: t.Optional(
    t.UnionEnum(['Member', 'Developer', 'Team Manager', 'Admin'], {
      description:
        'A new role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `new_team_id` is provided.',
      default: undefined,
    }),
  ),
})

export const TeamSettingsUpdateRequestSchema = t.Object(
  {
    set: t.Optional(
      t.Object(
        {
          company: t.Optional(
            t.String({ description: 'Company name associated with this account or team.' }),
          ),
          custom_signing_redirect_enabled: t.Optional(
            t.Boolean({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }),
          ),
          custom_signing_redirect_url: t.Optional(
            t.String({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }),
          ),
          custom_tagline: t.Optional(
            t.String({ description: 'Company tagline shown with the account or team branding.' }),
          ),
          date_format: t.Optional(DateFormatSchema),
          is_signature_reminders_enabled: t.Optional(
            t.Boolean({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }),
          ),
          request_email_from: t.Optional(
            t.String({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }),
          ),
          request_email_signature: t.Optional(
            t.String({ description: 'Text appended to the end of signature request emails.' }),
          ),
          required_signature_types: t.Optional(
            t.Array(RequiredSignatureTypeSchema, {
              uniqueItems: true,
              description: 'Signature creation methods a signer is allowed to use.',
            }),
          ),
          should_enable_tamper_proof: t.Optional(
            t.Boolean({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }),
          ),
          should_include_distinct_pdfs: t.Optional(
            t.Boolean({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }),
          ),
          should_offer_signer_access_code: t.Optional(
            t.Boolean({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }),
          ),
          should_offer_signer_sms_authentication: t.Optional(
            t.Boolean({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }),
          ),
          should_remove_document_id: t.Optional(
            t.Boolean({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }),
          ),
          data_residency: t.Optional(DataResidencySchema),
          allow_team_delete_document_for_everyone: t.Optional(
            t.Boolean({
              description:
                'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
            }),
          ),
          allow_team_download_csv: t.Optional(
            t.Boolean({
              description:
                'Whether the sender, in addition to admins, can download document data as a CSV.',
            }),
          ),
          lock_team_template_creation: t.Optional(
            t.Boolean({
              description:
                'When enabled, only admins can create and edit templates and template links.',
            }),
          ),
          lock_team_template_gallery: t.Optional(
            t.Boolean({
              description: 'When enabled, only admins can access and use the template gallery.',
            }),
          ),
          self_sign_message: t.Optional(
            t.String({
              description:
                'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          self_sign_title: t.Optional(
            t.String({
              description:
                'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_message: t.Optional(
            t.String({
              description:
                'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_title: t.Optional(
            t.String({
              description:
                'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          multifactor_auth_app: t.Optional(
            t.Boolean({
              description:
                'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
            }),
          ),
          multifactor_auth_sms: t.Optional(
            t.Boolean({
              description:
                'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
            }),
          ),
          qualified_esignature_enabled: t.Optional(
            t.Boolean({
              description: 'Whether qualified electronic signatures are enabled for the team.',
            }),
          ),
          sms_signature_delivery: t.Optional(
            t.Boolean({ description: 'Whether signature requests can be delivered by SMS.' }),
          ),
          nom151_enabled: t.Optional(
            t.Boolean({ description: 'Whether NOM-151 compliance is enabled for the team.' }),
          ),
          should_enable_in_person_signing: t.Optional(
            t.Boolean({ description: 'Whether in-person signing is enabled for the team.' }),
          ),
          everyone_has_signed_email: t.Optional(
            t.String({ description: 'Email address notified when everyone has signed.' }),
          ),
          timezone: t.Optional(t.String({ description: "The team's time zone identifier." })),
          notify_cc_recipients_setting: t.Optional(
            t.Array(NotifyCCRecipientEventSchema, {
              uniqueItems: true,
              description: 'Events for which CC recipients receive notifications.',
            }),
          ),
        },
        {
          additionalProperties: t.Unknown(),
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        },
      ),
    ),
    lock: t.Optional(
      t.Object(
        {
          company: t.Optional(TeamSettingLockSchema),
          custom_signing_redirect_enabled: t.Optional(TeamSettingLockSchema),
          custom_signing_redirect_url: t.Optional(TeamSettingLockSchema),
          custom_tagline: t.Optional(TeamSettingLockSchema),
          date_format: t.Optional(TeamSettingLockSchema),
          is_signature_reminders_enabled: t.Optional(TeamSettingLockSchema),
          request_email_from: t.Optional(TeamSettingLockSchema),
          request_email_signature: t.Optional(TeamSettingLockSchema),
          required_signature_types: t.Optional(TeamSettingLockSchema),
          should_enable_tamper_proof: t.Optional(TeamSettingLockSchema),
          should_include_distinct_pdfs: t.Optional(TeamSettingLockSchema),
          should_offer_signer_access_code: t.Optional(TeamSettingLockSchema),
          should_offer_signer_sms_authentication: t.Optional(TeamSettingLockSchema),
          should_remove_document_id: t.Optional(TeamSettingLockSchema),
          data_residency: t.Optional(TeamSettingLockSchema),
          allow_team_delete_document_for_everyone: t.Optional(TeamSettingLockSchema),
          allow_team_download_csv: t.Optional(TeamSettingLockSchema),
          lock_team_template_creation: t.Optional(TeamSettingLockSchema),
          lock_team_template_gallery: t.Optional(TeamSettingLockSchema),
          self_sign_message: t.Optional(TeamSettingLockSchema),
          self_sign_title: t.Optional(TeamSettingLockSchema),
          signature_request_message: t.Optional(TeamSettingLockSchema),
          signature_request_title: t.Optional(TeamSettingLockSchema),
          multifactor_auth_app: t.Optional(TeamSettingLockSchema),
          multifactor_auth_sms: t.Optional(TeamSettingLockSchema),
          qualified_esignature_enabled: t.Optional(TeamSettingLockSchema),
          sms_signature_delivery: t.Optional(TeamSettingLockSchema),
          nom151_enabled: t.Optional(TeamSettingLockSchema),
          should_enable_in_person_signing: t.Optional(TeamSettingLockSchema),
          everyone_has_signed_email: t.Optional(TeamSettingLockSchema),
          timezone: t.Optional(TeamSettingLockSchema),
          notify_cc_recipients_setting: t.Optional(TeamSettingLockSchema),
        },
        {
          additionalProperties: TeamSettingLockSchema,
          description:
            'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
        },
      ),
    ),
    unset: t.Optional(
      t.Array(
        t.UnionEnum(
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
        },
      ),
    ),
  },
  { minProperties: 1, additionalProperties: false },
)

export const TeamUpdateRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of your Team.' })),
})

export const TemplateAddUserRequestSchema = t.Object({
  account_id: t.Optional(
    t.String({
      description:
        'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
    }),
  ),
  email_address: t.Optional(
    t.String({
      format: 'email',
      description:
        'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
    }),
  ),
  skip_notification: t.Optional(
    t.Boolean({
      description:
        'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
      default: false,
    }),
  ),
})

export const TemplateCreateRequestSchema = t.Object({
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  allow_reassign: t.Optional(
    t.Boolean({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      default: false,
    }),
  ),
  attachments: t.Optional(
    t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
  ),
  cc_roles: t.Optional(
    t.Array(t.String(), {
      description:
        'The CC roles that must be assigned when using the template to send a signature request',
    }),
  ),
  client_id: t.Optional(
    t.String({
      description:
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
    }),
  ),
  field_options: t.Optional(SubFieldOptionsSchema),
  form_field_groups: t.Optional(
    t.Array(SubFormFieldGroupSchema, {
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: t.Optional(
    t.Array(SubFormFieldRuleSchema, {
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: t.Array(SubFormFieldsPerDocumentBaseSchema, {
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  }),
  merge_fields: t.Optional(
    t.Array(SubMergeFieldSchema, {
      description:
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    }),
  ),
  message: t.Optional(
    t.String({ maxLength: 5000, description: 'The default template email message.' }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signer_roles: t.Array(SubTemplateRoleSchema, {
    description:
      'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
  }),
  subject: t.Optional(t.String({ maxLength: 200, description: 'The template title (alias).' })),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  use_preexisting_fields: t.Optional(
    t.Boolean({
      description:
        'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
      default: false,
    }),
  ),
  ignore_text_tags_extraction_errors: t.Optional(
    t.Boolean({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      default: false,
    }),
  ),
})

export const TemplateCreateEmbeddedDraftRequestSchema = t.Object({
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  allow_ccs: t.Optional(
    t.Boolean({
      description:
        'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
      default: true,
    }),
  ),
  allow_reassign: t.Optional(
    t.Boolean({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      default: false,
    }),
  ),
  attachments: t.Optional(
    t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
  ),
  cc_roles: t.Optional(
    t.Array(t.String(), {
      description:
        'The CC roles that must be assigned when using the template to send a signature request',
    }),
  ),
  client_id: t.String({
    description:
      "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
  }),
  editor_options: t.Optional(SubEditorOptionsSchema),
  field_options: t.Optional(SubFieldOptionsSchema),
  force_signer_roles: t.Optional(
    t.Boolean({
      description: 'Provide users the ability to review/edit the template signer roles.',
      default: false,
    }),
  ),
  force_subject_message: t.Optional(
    t.Boolean({
      description: 'Provide users the ability to review/edit the template subject and message.',
      default: false,
    }),
  ),
  form_field_groups: t.Optional(
    t.Array(SubFormFieldGroupSchema, {
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: t.Optional(
    t.Array(SubFormFieldRuleSchema, {
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: t.Optional(
    t.Array(SubFormFieldsPerDocumentBaseSchema, {
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  merge_fields: t.Optional(
    t.Array(SubMergeFieldSchema, {
      description:
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    }),
  ),
  message: t.Optional(
    t.String({ maxLength: 5000, description: 'The default template email message.' }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  show_preview: t.Optional(
    t.Boolean({
      description:
        'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      default: false,
    }),
  ),
  show_progress_stepper: t.Optional(
    t.Boolean({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      default: true,
    }),
  ),
  signer_roles: t.Optional(
    t.Array(SubTemplateRoleSchema, {
      description:
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    }),
  ),
  skip_me_now: t.Optional(
    t.Boolean({
      description:
        'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      default: false,
    }),
  ),
  subject: t.Optional(t.String({ maxLength: 200, description: 'The template title (alias).' })),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  use_preexisting_fields: t.Optional(
    t.Boolean({
      description:
        'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
      default: false,
    }),
  ),
  ignore_text_tags_extraction_errors: t.Optional(
    t.Boolean({
      description:
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      default: false,
    }),
  ),
})

export const TemplateRemoveUserRequestSchema = t.Object({
  account_id: t.Optional(
    t.String({
      description:
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
    }),
  ),
  email_address: t.Optional(
    t.String({
      format: 'email',
      description:
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
    }),
  ),
})

export const TemplateUpdateFilesRequestSchema = t.Object({
  client_id: t.Optional(
    t.String({ description: "Client id of the app you're using to update this template." }),
  ),
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  message: t.Optional(
    t.String({ maxLength: 5000, description: 'The new default template email message.' }),
  ),
  subject: t.Optional(
    t.String({ maxLength: 100, description: 'The new default template email subject.' }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
})

export const UnclaimedDraftCreateRequestSchema = t.Object(
  {
    files: t.Optional(
      t.Array(t.File(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: t.Optional(
      t.Array(t.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    allow_decline: t.Optional(
      t.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    attachments: t.Optional(
      t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: t.Optional(
      t.Array(t.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: t.Optional(
      t.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    field_options: t.Optional(SubFieldOptionsSchema),
    form_field_groups: t.Optional(
      t.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: t.Optional(
      t.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: t.Optional(
      t.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: t.Optional(
      t.Boolean({
        description:
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        default: false,
      }),
    ),
    message: t.Optional(
      t.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    show_progress_stepper: t.Optional(
      t.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    signers: t.Optional(
      t.Array(SubUnclaimedDraftSignerSchema, {
        description: 'Add Signers to your Unclaimed Draft Signature Request.',
      }),
    ),
    signing_options: t.Optional(SubSigningOptionsSchema),
    signing_redirect_url: t.Optional(
      t.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: t.Optional(
      t.String({
        maxLength: 200,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: t.Optional(
      t.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    type: t.UnionEnum(['send_document', 'request_signature'], {
      description:
        'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
      default: undefined,
    }),
    use_preexisting_fields: t.Optional(
      t.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    use_text_tags: t.Optional(
      t.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: t.Optional(
      t.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: '' },
)

export const UnclaimedDraftCreateEmbeddedRequestSchema = t.Object(
  {
    files: t.Optional(
      t.Array(t.File(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: t.Optional(
      t.Array(t.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    allow_ccs: t.Optional(
      t.Boolean({
        description:
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
        default: true,
      }),
    ),
    allow_decline: t.Optional(
      t.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    allow_reassign: t.Optional(
      t.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        default: false,
      }),
    ),
    attachments: t.Optional(
      t.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: t.Optional(
      t.Array(t.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: t.String({
      description:
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    }),
    custom_fields: t.Optional(
      t.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    editor_options: t.Optional(SubEditorOptionsSchema),
    field_options: t.Optional(SubFieldOptionsSchema),
    force_signer_page: t.Optional(
      t.Boolean({
        description: 'Provide users the ability to review/edit the signers.',
        default: false,
      }),
    ),
    force_subject_message: t.Optional(
      t.Boolean({
        description: 'Provide users the ability to review/edit the subject and message.',
        default: false,
      }),
    ),
    form_field_groups: t.Optional(
      t.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: t.Optional(
      t.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: t.Optional(
      t.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: t.Optional(
      t.Boolean({
        description:
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        default: false,
      }),
    ),
    hold_request: t.Optional(
      t.Boolean({
        description:
          'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
        default: false,
      }),
    ),
    is_for_embedded_signing: t.Optional(
      t.Boolean({
        description:
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    message: t.Optional(
      t.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    requester_email_address: t.String({
      format: 'email',
      description:
        'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
    }),
    requesting_redirect_url: t.Optional(
      t.String({
        description:
          'The URL you want signers redirected to after they successfully request a signature.',
      }),
    ),
    show_preview: t.Optional(
      t.Boolean({
        description:
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      }),
    ),
    show_progress_stepper: t.Optional(
      t.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    signers: t.Optional(
      t.Array(SubUnclaimedDraftSignerSchema, {
        description: 'Add Signers to your Unclaimed Draft Signature Request.',
      }),
    ),
    signing_options: t.Optional(SubSigningOptionsSchema),
    signing_redirect_url: t.Optional(
      t.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    skip_me_now: t.Optional(
      t.Boolean({
        description:
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        default: false,
      }),
    ),
    subject: t.Optional(
      t.String({
        maxLength: 200,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: t.Optional(
      t.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['send_document', 'request_signature'], {
        description:
          'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
        default: 'request_signature',
      }),
    ),
    use_preexisting_fields: t.Optional(
      t.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    use_text_tags: t.Optional(
      t.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: t.Optional(
      t.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    populate_auto_fill_fields: t.Optional(
      t.Boolean({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        default: false,
      }),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: '' },
)

export const UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema = t.Object({
  allow_decline: t.Optional(
    t.Boolean({
      description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  allow_reassign: t.Optional(
    t.Boolean({
      description:
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      default: false,
    }),
  ),
  ccs: t.Optional(
    t.Array(SubCCSchema, {
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: t.String({
    description:
      'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  }),
  custom_fields: t.Optional(
    t.Array(SubCustomFieldSchema, {
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  editor_options: t.Optional(SubEditorOptionsSchema),
  field_options: t.Optional(SubFieldOptionsSchema),
  files: t.Optional(
    t.Array(t.File(), {
      description:
        'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
    }),
  ),
  file_urls: t.Optional(
    t.Array(t.String(), {
      description:
        'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
    }),
  ),
  force_signer_roles: t.Optional(
    t.Boolean({
      description: 'Provide users the ability to review/edit the template signer roles.',
      default: false,
    }),
  ),
  force_subject_message: t.Optional(
    t.Boolean({
      description: 'Provide users the ability to review/edit the template subject and message.',
      default: false,
    }),
  ),
  hold_request: t.Optional(
    t.Boolean({
      description:
        'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
      default: false,
    }),
  ),
  is_for_embedded_signing: t.Optional(
    t.Boolean({
      description:
        'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  message: t.Optional(
    t.String({
      maxLength: 5000,
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  preview_only: t.Optional(
    t.Boolean({
      description:
        "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
      default: false,
    }),
  ),
  requester_email_address: t.String({
    format: 'email',
    description:
      'The email address of the user that should be designated as the requester of this draft.',
  }),
  requesting_redirect_url: t.Optional(
    t.String({
      description:
        'The URL you want signers redirected to after they successfully request a signature.',
    }),
  ),
  show_preview: t.Optional(
    t.Boolean({
      description:
        'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      default: false,
    }),
  ),
  show_progress_stepper: t.Optional(
    t.Boolean({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      default: true,
    }),
  ),
  signers: t.Optional(
    t.Array(SubUnclaimedDraftTemplateSignerSchema, {
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
  ),
  signing_options: t.Optional(SubSigningOptionsSchema),
  signing_redirect_url: t.Optional(
    t.String({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  skip_me_now: t.Optional(
    t.Boolean({
      description:
        'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      default: false,
    }),
  ),
  subject: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The subject in the email that will be sent to the signers.',
    }),
  ),
  template_ids: t.Array(t.String(), {
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
  }),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
  title: t.Optional(
    t.String({
      maxLength: 255,
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  populate_auto_fill_fields: t.Optional(
    t.Boolean({
      description:
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      default: false,
    }),
  ),
  allow_ccs: t.Optional(
    t.Boolean({
      description:
        'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
      default: false,
    }),
  ),
})

export const UnclaimedDraftEditAndResendRequestSchema = t.Object({
  client_id: t.String({
    description:
      'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  }),
  editor_options: t.Optional(SubEditorOptionsSchema),
  is_for_embedded_signing: t.Optional(
    t.Boolean({
      description:
        'The request created from this draft will also be signable in embedded mode if set to `true`.',
    }),
  ),
  requester_email_address: t.Optional(
    t.String({
      format: 'email',
      description:
        "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
    }),
  ),
  requesting_redirect_url: t.Optional(
    t.String({
      description:
        'The URL you want signers redirected to after they successfully request a signature.',
    }),
  ),
  show_progress_stepper: t.Optional(
    t.Boolean({
      description:
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      default: true,
    }),
  ),
  signing_redirect_url: t.Optional(
    t.String({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  test_mode: t.Optional(
    t.Boolean({
      description:
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      default: false,
    }),
  ),
})

export const AccountApiKeyResponseSchema = t.Object({
  api_key_id: t.String({
    pattern: '^[0-9a-fA-F]{40}$',
    minLength: 40,
    maxLength: 40,
    description: 'The ID of the API key.',
  }),
  account_id: t.String({ description: 'The ID of the account that owns the API key.' }),
  name: t.String({ description: 'The name of the API key.' }),
  secret: t.Readonly(
    t.String({
      minLength: 64,
      maxLength: 64,
      description: 'The API key secret. Returned only when the key is created.',
      readOnly: true,
    }),
  ),
  is_primary: t.Boolean({ description: "Whether this is the account's primary API key." }),
  last_used_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Integer({
    maximum: 9007199254740991,
    description: 'When the API key was created, as a Unix timestamp.',
  }),
  updated_at: t.Integer({
    maximum: 9007199254740991,
    description: 'When the API key was last updated, as a Unix timestamp.',
  }),
})

export const WarningResponseSchema = t.Object(
  {
    warning_msg: t.String({ description: 'Warning message' }),
    warning_name: t.String({ description: 'Warning name' }),
  },
  { description: 'A list of warnings.' },
)

export const AccountApiKeyCreateResponseSchema = t.Object({
  api_key: AccountApiKeyResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const AccountApiKeySummaryResponseSchema = t.Object({
  api_key_id: t.String({
    pattern: '^[0-9a-fA-F]{40}$',
    minLength: 40,
    maxLength: 40,
    description: 'The ID of the API key.',
  }),
  account_id: t.String({ description: 'The ID of the account that owns the API key.' }),
  name: t.Union([t.String({ description: 'The name of the API key.' }), t.Null()]),
  is_primary: t.Boolean({ description: "Whether this is the account's primary API key." }),
  last_used_at: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
    }),
    t.Null(),
  ]),
  created_at: t.Integer({
    maximum: 9007199254740991,
    description: 'When the API key was created, as a Unix timestamp.',
  }),
  updated_at: t.Integer({
    maximum: 9007199254740991,
    description: 'When the API key was last updated, as a Unix timestamp.',
  }),
})

export const AccountApiKeyGetResponseSchema = t.Object({
  api_key: AccountApiKeySummaryResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const AccountApiKeyListResponseSchema = t.Object({
  api_keys: t.Array(AccountApiKeySummaryResponseSchema, {
    description: 'The API keys on the account.',
  }),
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const AccountResponseQuotasSchema = t.Object(
  {
    api_signature_requests_left: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'API signature requests remaining.' }),
        t.Null(),
      ]),
    ),
    documents_left: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Signature requests remaining.' }),
        t.Null(),
      ]),
    ),
    templates_total: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Total API templates allowed.' }),
        t.Null(),
      ]),
    ),
    templates_left: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'API templates remaining.' }),
        t.Null(),
      ]),
    ),
    sms_verifications_left: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'SMS verifications remaining.' }),
        t.Null(),
      ]),
    ),
    num_fax_pages_left: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Number of fax pages left' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Details concerning remaining monthly quotas.' },
)

export const AccountResponseUsageSchema = t.Object(
  {
    fax_pages_sent: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Number of fax pages sent' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Details concerning monthly usage' },
)

export const AccountResponseSettingsSchema = t.Object(
  {
    signer_access_codes: t.Optional(
      t.Boolean({
        description:
          'Returns `true` if _Custom access codes_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      }),
    ),
    sms_delivery: t.Optional(
      t.Boolean({
        description:
          'Returns `true` if _Text message_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      }),
    ),
    sms_authentication: t.Optional(
      t.Boolean({
        description:
          'Returns `true` if _Signer authentication_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      }),
    ),
  },
  { description: 'Subset of configured settings' },
)

export const AccountResponseSchema = t.Object({
  account_id: t.Optional(t.String({ description: 'The ID of the Account' })),
  email_address: t.Optional(
    t.String({ description: 'The email address associated with the Account.' }),
  ),
  is_locked: t.Optional(
    t.Boolean({
      description:
        'Returns `true` if the user has been locked out of their account by a team admin.',
    }),
  ),
  is_paid_hs: t.Optional(
    t.Boolean({ description: 'Returns `true` if the user has a paid Dropbox Sign account.' }),
  ),
  is_paid_hf: t.Optional(
    t.Boolean({ description: 'Returns `true` if the user has a paid HelloFax account.' }),
  ),
  quotas: t.Optional(AccountResponseQuotasSchema),
  callback_url: t.Optional(
    t.Union([
      t.String({ description: 'The URL that Dropbox Sign events will `POST` to.' }),
      t.Null(),
    ]),
  ),
  role_code: t.Optional(
    t.Union([t.String({ description: 'The membership role for the team.' }), t.Null()]),
  ),
  team_id: t.Optional(
    t.Union([t.String({ description: 'The id of the team account belongs to.' }), t.Null()]),
  ),
  locale: t.Optional(
    t.Union([
      t.String({
        description:
          'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
      }),
      t.Null(),
    ]),
  ),
  usage: t.Optional(AccountResponseUsageSchema),
  settings: t.Optional(AccountResponseSettingsSchema),
})

export const OAuthTokenResponseSchema = t.Object({
  access_token: t.Optional(t.String()),
  token_type: t.Optional(t.String()),
  refresh_token: t.Optional(t.String()),
  expires_in: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of seconds until the `access_token` expires. Uses epoch time.',
    }),
  ),
  state: t.Optional(t.Union([t.String(), t.Null()])),
})

export const AccountCreateResponseSchema = t.Object({
  account: AccountResponseSchema,
  oauth_data: t.Optional(OAuthTokenResponseSchema),
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const AccountGetResponseSchema = t.Object({
  account: AccountResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const SettingLockResponseSchema = t.Object({
  mode: TeamSettingLockSchema,
  source: t.UnionEnum(['team', 'parent_team', 'default'], { default: undefined }),
})

export const SettingResponseSchema = t.Object({
  value: t.Unknown(),
  is_inherited: t.Boolean(),
  source: t.UnionEnum(['account', 'team', 'parent_team', 'default'], { default: undefined }),
  type: t.UnionEnum(['boolean', 'integer', 'string', 'array'], { default: undefined }),
  writable: t.Boolean(),
  lock: SettingLockResponseSchema,
})

export const AccountSettingsResponseSettingsSchema = t.Object(
  {
    company: SettingResponseSchema,
    custom_signing_redirect_enabled: SettingResponseSchema,
    custom_signing_redirect_url: SettingResponseSchema,
    custom_tagline: SettingResponseSchema,
    date_format: SettingResponseSchema,
    is_signature_reminders_enabled: SettingResponseSchema,
    request_email_from: SettingResponseSchema,
    request_email_signature: SettingResponseSchema,
    required_signature_types: SettingResponseSchema,
    should_enable_tamper_proof: SettingResponseSchema,
    should_include_distinct_pdfs: SettingResponseSchema,
    should_offer_signer_access_code: SettingResponseSchema,
    should_offer_signer_sms_authentication: SettingResponseSchema,
    should_remove_document_id: SettingResponseSchema,
    is_notify_on_sign_enabled: SettingResponseSchema,
    is_notify_on_view_enabled: SettingResponseSchema,
    should_autocomplete: SettingResponseSchema,
    should_include_requested_pdfs: SettingResponseSchema,
    should_include_requested_pdfs_for_others: SettingResponseSchema,
    should_include_sent_doc_pdfs: SettingResponseSchema,
    should_include_sent_doc_pdfs_for_others: SettingResponseSchema,
    should_send_daily_summary: SettingResponseSchema,
    should_send_embedded_signature_conf_emails: SettingResponseSchema,
    should_send_ordered_sr_email: SettingResponseSchema,
    should_send_outbound_conf_emails: SettingResponseSchema,
    template_link_signature_emails_enabled: SettingResponseSchema,
  },
  { additionalProperties: false },
)

export const AccountSettingsResponseSchema = t.Object({
  account_id: t.String(),
  settings: AccountSettingsResponseSettingsSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const AccountVerifyResponseAccountSchema = t.Object({
  email_address: t.Optional(
    t.String({ description: 'The email address associated with the Account.' }),
  ),
})

export const AccountVerifyResponseSchema = t.Object({
  account: t.Optional(AccountVerifyResponseAccountSchema),
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const ApiAppResponseOAuthSchema = t.Union([
  t.Object(
    {
      callback_url: t.Optional(t.String({ description: "The app's OAuth callback URL." })),
      secret: t.Optional(
        t.Union([
          t.String({
            description: "The app's OAuth secret, or null if the app does not belong to user.",
          }),
          t.Null(),
        ]),
      ),
      scopes: t.Optional(
        t.Array(t.String(), { description: 'Array of OAuth scopes used by the app.' }),
      ),
      charges_users: t.Optional(
        t.Boolean({
          description:
            'Boolean indicating whether the app owner or the account granting permission is billed for OAuth requests.',
        }),
      ),
    },
    {
      description:
        "An object describing the app's OAuth properties, or null if OAuth is not configured for the app.",
    },
  ),
  t.Null(),
])

export const ApiAppResponseOptionsSchema = t.Union([
  t.Object(
    {
      can_insert_everywhere: t.Optional(
        t.Boolean({
          description:
            'Boolean denoting if signers can "Insert Everywhere" in one click while signing a document',
        }),
      ),
    },
    { description: 'An object with options that override account settings.' },
  ),
  t.Null(),
])

export const ApiAppResponseOwnerAccountSchema = t.Object(
  {
    account_id: t.Optional(t.String({ description: "The owner account's ID" })),
    email_address: t.Optional(t.String({ description: "The owner account's email address" })),
  },
  { description: "An object describing the app's owner" },
)

export const ApiAppResponseWhiteLabelingOptionsSchema = t.Union([
  t.Object(
    {
      header_background_color: t.Optional(t.String()),
      legal_version: t.Optional(t.String()),
      link_color: t.Optional(t.String()),
      page_background_color: t.Optional(t.String()),
      primary_button_color: t.Optional(t.String()),
      primary_button_color_hover: t.Optional(t.String()),
      primary_button_text_color: t.Optional(t.String()),
      primary_button_text_color_hover: t.Optional(t.String()),
      secondary_button_color: t.Optional(t.String()),
      secondary_button_color_hover: t.Optional(t.String()),
      secondary_button_text_color: t.Optional(t.String()),
      secondary_button_text_color_hover: t.Optional(t.String()),
      text_color1: t.Optional(t.String()),
      text_color2: t.Optional(t.String()),
    },
    { description: "An object with options to customize the app's signer page" },
  ),
  t.Null(),
])

export const ApiAppResponseSchema = t.Object(
  {
    callback_url: t.Optional(
      t.Union([t.String({ description: "The app's callback URL (for events)" }), t.Null()]),
    ),
    client_id: t.Optional(t.String({ description: "The app's client id" })),
    created_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The time that the app was created' }),
    ),
    domains: t.Optional(
      t.Array(t.String(), { description: 'The domain name(s) associated with the app' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the app' })),
    is_approved: t.Optional(
      t.Boolean({ description: 'Boolean to indicate if the app has been approved' }),
    ),
    oauth: t.Optional(ApiAppResponseOAuthSchema),
    options: t.Optional(ApiAppResponseOptionsSchema),
    owner_account: t.Optional(ApiAppResponseOwnerAccountSchema),
    white_labeling_options: t.Optional(ApiAppResponseWhiteLabelingOptionsSchema),
  },
  { description: 'Contains information about an API App.' },
)

export const ApiAppGetResponseSchema = t.Object({
  api_app: ApiAppResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const ListInfoResponseSchema = t.Object(
  {
    num_pages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of pages available.' }),
    ),
    num_results: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Total number of objects available.' }),
        t.Null(),
      ]),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of the page being returned.' }),
    ),
    page_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Objects returned per page.' }),
    ),
  },
  { description: 'Contains pagination information about the data returned.' },
)

export const ApiAppListResponseSchema = t.Object({
  api_apps: t.Array(ApiAppResponseSchema, { description: 'Contains information about API Apps.' }),
  list_info: ListInfoResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const BulkSendJobResponseSchema = t.Object(
  {
    bulk_send_job_id: t.Optional(
      t.Union([t.String({ description: 'The id of the BulkSendJob.' }), t.Null()]),
    ),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total amount of Signature Requests queued for sending.',
      }),
    ),
    is_creator: t.Optional(
      t.Boolean({
        description:
          "True if you are the owner of this BulkSendJob, false if it's been shared with you by a team member.",
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time that the BulkSendJob was created.',
      }),
    ),
  },
  {
    description:
      'Contains information about the BulkSendJob such as when it was created and how many signature requests are queued.',
  },
)

export const SignatureRequestResponseCustomFieldBaseSchema = t.Object(
  {
    type: t.String({
      description:
        "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
    }),
    name: t.String({ description: 'The name of the Custom Field.' }),
    required: t.Optional(
      t.Boolean({ description: 'A boolean value denoting if this field is required.' }),
    ),
    api_id: t.Optional(t.String({ description: 'The unique ID for this field.' })),
    editor: t.Optional(
      t.Union([
        t.String({ description: 'The name of the Role that is able to edit this field.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
  },
)

export const SignatureRequestResponseAttachmentSchema = t.Object(
  {
    id: t.String({ description: 'The unique ID for this attachment.' }),
    signer: t.String({ description: 'The Signer this attachment is assigned to.' }),
    name: t.String({ description: 'The name of this attachment.' }),
    required: t.Boolean({
      description: 'A boolean value denoting if this attachment is required.',
    }),
    instructions: t.Optional(
      t.Union([t.String({ description: 'Instructions for Signer.' }), t.Null()]),
    ),
    uploaded_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Timestamp when attachment was uploaded by Signer.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Signer attachments.' },
)

export const SignatureRequestResponseDataBaseSchema = t.Object(
  {
    api_id: t.Optional(t.String({ description: 'The unique ID for this field.' })),
    signature_id: t.Optional(
      t.String({ description: 'The ID of the signature to which this response is linked.' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the form field.' })),
    required: t.Optional(
      t.Boolean({ description: 'A boolean value denoting if this field is required.' }),
    ),
    type: t.Optional(t.String()),
  },
  {
    description:
      'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
  },
)

export const SignatureRequestResponseSignaturesSchema = t.Object(
  {
    signature_id: t.Optional(t.String({ description: 'Signature identifier.' })),
    signer_group_guid: t.Optional(
      t.Union([t.String({ description: 'Signer Group GUID' }), t.Null()]),
    ),
    signer_email_address: t.Optional(t.String({ description: 'The email address of the signer.' })),
    signer_name: t.Optional(
      t.Union([t.String({ description: 'The name of the signer.' }), t.Null()]),
    ),
    signer_role: t.Optional(
      t.Union([t.String({ description: 'The role of the signer.' }), t.Null()]),
    ),
    order: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'If signer order is assigned this is the 0-based index for this signer.',
        }),
        t.Null(),
      ]),
    ),
    status_code: t.Optional(
      t.String({
        description:
          'The current status of the signature. eg: awaiting_signature, signed, declined.',
      }),
    ),
    decline_reason: t.Optional(
      t.Union([
        t.String({ description: 'The reason provided by the signer for declining the request.' }),
        t.Null(),
      ]),
    ),
    signed_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Time that the document was signed or null.',
        }),
        t.Null(),
      ]),
    ),
    last_viewed_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The time that the document was last viewed by this signer or null.',
        }),
        t.Null(),
      ]),
    ),
    last_reminded_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The time the last reminder email was sent to the signer or null.',
        }),
        t.Null(),
      ]),
    ),
    has_pin: t.Optional(
      t.Boolean({
        description: 'Boolean to indicate whether this signature requires a PIN to access.',
      }),
    ),
    has_sms_auth: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Boolean to indicate whether this signature has SMS authentication enabled.',
        }),
        t.Null(),
      ]),
    ),
    has_sms_delivery: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Boolean to indicate whether this signature has SMS delivery enabled.',
        }),
        t.Null(),
      ]),
    ),
    sms_phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The SMS phone number used for authentication or signature request delivery.',
        }),
        t.Null(),
      ]),
    ),
    reassigned_by: t.Optional(
      t.Union([
        t.String({
          description: 'Email address of original signer who reassigned to this signer.',
        }),
        t.Null(),
      ]),
    ),
    reassignment_reason: t.Optional(
      t.Union([
        t.String({
          description: 'Reason provided by original signer who reassigned to this signer.',
        }),
        t.Null(),
      ]),
    ),
    reassigned_from: t.Optional(
      t.Union([t.String({ description: 'Previous signature identifier.' }), t.Null()]),
    ),
    error: t.Optional(
      t.Union([
        t.String({ description: 'Error message pertaining to this signer, or null.' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'An array of signature objects, 1 for each signer.' },
)

export const SignatureRequestResponseSchema = t.Object(
  {
    test_mode: t.Optional(
      t.Boolean({
        description:
          'Whether this is a test signature request. Test requests have no legal value. Defaults to `false`.',
        default: false,
      }),
    ),
    signature_request_id: t.Optional(t.String({ description: 'The id of the SignatureRequest.' })),
    requester_email_address: t.Optional(
      t.Union([
        t.String({ description: 'The email address of the initiator of the SignatureRequest.' }),
        t.Null(),
      ]),
    ),
    title: t.Optional(
      t.String({ description: 'The title the specified Account uses for the SignatureRequest.' }),
    ),
    original_title: t.Optional(t.String({ description: 'Default Label for account.' })),
    subject: t.Optional(
      t.Union([
        t.String({
          description: 'The subject in the email that was initially sent to the signers.',
        }),
        t.Null(),
      ]),
    ),
    message: t.Optional(
      t.Union([
        t.String({
          description: 'The custom message in the email that was initially sent to the signers.',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'The metadata attached to the signature request.',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time the signature request was created.',
      }),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The time when the signature request will expire unsigned signatures. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        t.Null(),
      ]),
    ),
    is_complete: t.Optional(
      t.Boolean({
        description: 'Whether or not the SignatureRequest has been fully executed by all signers.',
      }),
    ),
    is_declined: t.Optional(
      t.Boolean({
        description: 'Whether or not the SignatureRequest has been declined by a signer.',
      }),
    ),
    has_error: t.Optional(
      t.Boolean({
        description:
          'Whether or not an error occurred (either during the creation of the SignatureRequest or during one of the signings).',
      }),
    ),
    files_url: t.Optional(
      t.String({
        description: "The URL where a copy of the request's documents can be downloaded.",
      }),
    ),
    signing_url: t.Optional(
      t.Union([
        t.String({
          description:
            'The URL where a signer, after authenticating, can sign the documents. This should only be used by users with existing Dropbox Sign accounts as they will be required to log in before signing.',
        }),
        t.Null(),
      ]),
    ),
    details_url: t.Optional(
      t.String({
        description:
          'The URL where the requester and the signers can view the current status of the SignatureRequest.',
      }),
    ),
    cc_email_addresses: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of email addresses that were CCed on the SignatureRequest. They will receive a copy of the final PDF once all the signers have signed.',
      }),
    ),
    signing_redirect_url: t.Optional(
      t.Union([
        t.String({
          description: 'The URL you want the signer redirected to after they successfully sign.',
        }),
        t.Null(),
      ]),
    ),
    final_copy_uri: t.Optional(
      t.Union([
        t.String({ description: 'The path where the completed document can be downloaded' }),
        t.Null(),
      ]),
    ),
    template_ids: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Templates IDs used in this SignatureRequest (if any).',
        }),
        t.Null(),
      ]),
    ),
    custom_fields: t.Optional(
      t.Union([
        t.Array(SignatureRequestResponseCustomFieldBaseSchema, {
          description:
            'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
        }),
        t.Null(),
      ]),
    ),
    attachments: t.Optional(
      t.Union([
        t.Array(SignatureRequestResponseAttachmentSchema, { description: 'Signer attachments.' }),
        t.Null(),
      ]),
    ),
    response_data: t.Optional(
      t.Union([
        t.Array(SignatureRequestResponseDataBaseSchema, {
          description:
            'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
        }),
        t.Null(),
      ]),
    ),
    signatures: t.Optional(
      t.Array(SignatureRequestResponseSignaturesSchema, {
        description: 'An array of signature objects, 1 for each signer.',
      }),
    ),
    bulk_send_job_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the Bulk Send job which sent the signature request, if applicable.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Contains information about a signature request.' },
)

export const BulkSendJobGetResponseSignatureRequestsSchema = t.Intersect(
  [
    SignatureRequestResponseSchema,
    t.Object({
      bulk_send_job_id: t.Optional(t.String({ description: 'The id of the BulkSendJob.' })),
      metadata: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          description: 'The metadata attached to the signature request.',
        }),
      ),
    }),
  ],
  { title: 'BulkSendJobGetResponseSignatureRequests' },
)

export const BulkSendJobGetResponseSchema = t.Object({
  bulk_send_job: BulkSendJobResponseSchema,
  list_info: ListInfoResponseSchema,
  signature_requests: t.Array(BulkSendJobGetResponseSignatureRequestsSchema, {
    description: 'Contains information about the Signature Requests sent in bulk.',
  }),
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const BulkSendJobListResponseSchema = t.Object({
  bulk_send_jobs: t.Array(BulkSendJobResponseSchema, {
    description: 'Contains a list of BulkSendJobs that the API caller has access to.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const BulkSendJobSendResponseSchema = t.Object({
  bulk_send_job: BulkSendJobResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const ErrorResponseErrorSchema = t.Object(
  {
    error_msg: t.String({ description: 'Message describing an error.' }),
    error_path: t.Optional(t.String({ description: 'Path at which an error occurred.' })),
    error_name: t.String({
      description:
        'Name of the error. See the `x-error-codes` catalog in openapi file for a complete list of possible error codes with detailed information including HTTP status codes, causes, remediation steps, and retry guidance.',
    }),
  },
  { description: 'Contains information about an error that occurred.' },
)

export const DocumentFieldDetectionResponseDetectionResultSchema = t.Object({
  document_hash: t.String({
    minLength: 64,
    maxLength: 64,
    description: 'The SHA-256 hash of the analyzed document.',
  }),
  detection_mode: t.Union(
    [
      t.String({ pattern: '^annotations$', example: 'annotations' }),
      t.String({ pattern: '^text_tags$', example: 'text_tags' }),
    ],
    {
      description:
        'The field detection method used to analyze the document: `annotations` or `text_tags`.',
    },
  ),
  page_count: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'The total number of pages in the document.',
  }),
  pages_analyzed: t.String({
    example: 'all',
    description:
      'The zero-based page indexes analyzed, represented by the requested `page_range`, or `all` when every page was analyzed.',
  }),
  detected_at: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'The Unix timestamp when the field detection result was generated.',
  }),
  form_fields_per_document: t.Array(SubFormFieldsPerDocumentBaseSchema, {
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  }),
  form_field_groups: t.Array(SubFormFieldGroupSchema, {
    description:
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
  }),
  warnings: t.Array(WarningResponseSchema, {
    description: 'Non-fatal issues encountered during field detection.',
  }),
  errors: t.Array(ErrorResponseErrorSchema, {
    description:
      'Errors encountered during field detection. Successfully detected fields may still be included in the response.',
  }),
  suggestions: t.Array(t.String(), {
    description: 'Suggestions for improving the field detection results.',
  }),
})

export const DocumentFieldDetectionResponseSchema = t.Object({
  detection_result: DocumentFieldDetectionResponseDetectionResultSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const EmbeddedEditUrlResponseEmbeddedSchema = t.Object(
  {
    edit_url: t.Optional(
      t.String({ description: 'A template url that can be opened in an iFrame.' }),
    ),
    expires_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The specific time that the the `edit_url` link expires, in epoch.',
      }),
    ),
  },
  { description: 'An embedded template object.' },
)

export const EmbeddedEditUrlResponseSchema = t.Object({
  embedded: EmbeddedEditUrlResponseEmbeddedSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const EmbeddedSignUrlResponseEmbeddedSchema = t.Object(
  {
    sign_url: t.Optional(
      t.String({ description: 'A signature url that can be opened in an iFrame.' }),
    ),
    expires_at: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The specific time that the the `sign_url` link expires, in epoch.',
      }),
    ),
  },
  { description: 'An object that contains necessary information to set up embedded signing.' },
)

export const EmbeddedSignUrlResponseSchema = t.Object({
  embedded: EmbeddedSignUrlResponseEmbeddedSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const ErrorResponseSchema = t.Object({ error: ErrorResponseErrorSchema })

export const FaxResponseTransmissionSchema = t.Object({
  recipient: t.String({ description: 'Fax Transmission Recipient' }),
  status_code: t.UnionEnum(
    [
      'success',
      'transmitting',
      'error_could_not_fax',
      'error_unknown',
      'error_busy',
      'error_no_answer',
      'error_disconnected',
      'error_bad_destination',
    ],
    { description: 'Fax Transmission Status Code', default: undefined },
  ),
  sent_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Fax Transmission Sent Timestamp' }),
  ),
})

export const FaxResponseSchema = t.Object({
  fax_id: t.String({ description: 'Fax ID' }),
  title: t.String({ description: 'Fax Title' }),
  original_title: t.String({ description: 'Fax Original Title' }),
  subject: t.Optional(t.Union([t.String({ description: 'Fax Subject' }), t.Null()])),
  message: t.Optional(t.Union([t.String({ description: 'Fax Message' }), t.Null()])),
  metadata: t.Record(t.String(), t.Unknown(), { description: 'Fax Metadata' }),
  created_at: t.Integer({ maximum: 9007199254740991, description: 'Fax Created At Timestamp' }),
  sender: t.String({ description: 'Fax Sender Email' }),
  files_url: t.String({ description: 'Fax Files URL' }),
  final_copy_uri: t.Optional(
    t.Union([
      t.String({ description: 'The path where the completed document can be downloaded' }),
      t.Null(),
    ]),
  ),
  transmissions: t.Array(FaxResponseTransmissionSchema, { description: 'Fax Transmissions List' }),
  test_mode: t.Boolean({
    description:
      'Whether this is a test fax. Test faxes are not delivered to the recipient. Defaults to `false`.',
    default: false,
  }),
})

export const FaxGetResponseSchema = t.Object({
  fax: FaxResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const FaxLineResponseFaxLineSchema = t.Object({
  number: t.Optional(t.String({ description: 'Number' })),
  created_at: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Created at' })),
  updated_at: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Updated at' })),
  accounts: t.Optional(t.Array(AccountResponseSchema)),
})

export const FaxLineResponseSchema = t.Object({
  fax_line: FaxLineResponseFaxLineSchema,
  warnings: t.Optional(WarningResponseSchema),
})

export const FaxLineAreaCodeGetResponseSchema = t.Object({
  area_codes: t.Array(t.Integer({ maximum: 9007199254740991 })),
})

export const FaxLineListResponseSchema = t.Object({
  list_info: ListInfoResponseSchema,
  fax_lines: t.Array(FaxLineResponseFaxLineSchema),
  warnings: t.Optional(WarningResponseSchema),
})

export const FaxListResponseSchema = t.Object({
  faxes: t.Array(FaxResponseSchema),
  list_info: ListInfoResponseSchema,
})

export const FileResponseSchema = t.Object({
  file_url: t.String({ description: 'URL to the file.' }),
  expires_at: t.Integer({ maximum: 9007199254740991, description: 'When the link expires.' }),
})

export const FileResponseDataUriSchema = t.Object({
  data_uri: t.String({ description: 'File as base64 encoded string.' }),
})

export const ReportResponseSchema = t.Object(
  {
    success: t.Optional(
      t.String({ description: "A message indicating the requested operation's success" }),
    ),
    start_date: t.Optional(
      t.String({
        description: 'The (inclusive) start date for the report data in MM/DD/YYYY format.',
      }),
    ),
    end_date: t.Optional(
      t.String({
        description: 'The (inclusive) end date for the report data in MM/DD/YYYY format.',
      }),
    ),
    report_type: t.Optional(
      t.Array(
        t.UnionEnum(['user_activity', 'document_status', 'sms_activity', 'fax_usage'], {
          default: undefined,
        }),
        {
          description:
            'The type(s) of the report you are requesting. Allowed values are "user_activity" and "document_status". User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
        },
      ),
    ),
  },
  { description: 'Contains information about the report request.' },
)

export const ReportCreateResponseSchema = t.Object({
  report: ReportResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const SignatureRequestGetResponseSchema = t.Object({
  signature_request: SignatureRequestResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const SignatureRequestListResponseSchema = t.Object({
  signature_requests: t.Array(SignatureRequestResponseSchema, {
    description: 'Contains information about signature requests.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const SignatureRequestResponseCustomFieldCheckboxSchema = t.Intersect(
  [
    SignatureRequestResponseCustomFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
          default: 'checkbox',
        }),
      ),
      value: t.Optional(t.Boolean({ description: 'A true/false for checkbox fields' })),
    }),
  ],
  { description: 'This class extends `SignatureRequestResponseCustomFieldBase`.' },
)

export const SignatureRequestResponseCustomFieldTextSchema = t.Intersect(
  [
    SignatureRequestResponseCustomFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
          default: 'text',
        }),
      ),
      value: t.Optional(t.String({ description: 'A text string for text fields' })),
    }),
  ],
  { description: 'This class extends `SignatureRequestResponseCustomFieldBase`.' },
)

export const SignatureRequestResponseCustomFieldTypeEnumSchema = t.UnionEnum(['text', 'checkbox'], {
  default: undefined,
})

export const SignatureRequestResponseDataTypeEnumSchema = t.UnionEnum(
  [
    'text',
    'checkbox',
    'date_signed',
    'dropdown',
    'initials',
    'radio',
    'signature',
    'text-merge',
    'checkbox-merge',
  ],
  { default: undefined },
)

export const SignatureRequestResponseDataValueCheckboxSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(t.String({ description: 'A yes/no checkbox', default: 'checkbox' })),
    value: t.Optional(t.Boolean({ description: 'The value of the form field.' })),
  }),
])

export const SignatureRequestResponseDataValueCheckboxMergeSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(
      t.String({
        description: 'A checkbox field that has default value set by the api',
        default: 'checkbox-merge',
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the form field.' })),
  }),
])

export const SignatureRequestResponseDataValueDateSignedSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(t.String({ description: 'A date', default: 'date_signed' })),
    value: t.Optional(t.String({ description: 'The value of the form field.' })),
  }),
])

export const SignatureRequestResponseDataValueDropdownSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(
      t.String({ description: 'An input field for dropdowns', default: 'dropdown' }),
    ),
    value: t.Optional(t.String({ description: 'The value of the form field.' })),
  }),
])

export const SignatureRequestResponseDataValueInitialsSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(t.String({ description: 'An input field for initials', default: 'initials' })),
    value: t.Optional(t.String({ description: 'The value of the form field.' })),
    is_signed: t.Optional(
      t.Union([
        t.Boolean({ description: 'This field contains the boolean true if the field is signed.' }),
        t.Null(),
      ]),
    ),
  }),
])

export const SignatureRequestResponseDataValueRadioSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(t.String({ description: 'An input field for radios', default: 'radio' })),
    value: t.Optional(t.Boolean({ description: 'The value of the form field.' })),
  }),
])

export const SignatureRequestResponseDataValueSignatureSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(t.String({ description: 'A signature input field', default: 'signature' })),
    value: t.Optional(t.String({ description: 'The value of the form field.' })),
    is_signed: t.Optional(
      t.Union([
        t.Boolean({ description: 'This field contains the boolean true if the field is signed.' }),
        t.Null(),
      ]),
    ),
  }),
])

export const SignatureRequestResponseDataValueTextSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(t.String({ description: 'A text input field', default: 'text' })),
    value: t.Optional(t.String({ description: 'The value of the form field.' })),
  }),
])

export const SignatureRequestResponseDataValueTextMergeSchema = t.Intersect([
  SignatureRequestResponseDataBaseSchema,
  t.Object({
    type: t.Optional(
      t.String({
        description: 'A text field that has default text set by the api',
        default: 'text-merge',
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the form field.' })),
  }),
])

export const SignatureRequestSignerExperienceSchema = t.Object(
  {},
  {
    description:
      'Configuration options for modifying the settings of the signer application. Supports changing the form view behavior.',
  },
)

export const TeamResponseSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of your Team' })),
    accounts: t.Optional(t.Array(AccountResponseSchema)),
    invited_accounts: t.Optional(
      t.Array(AccountResponseSchema, {
        description:
          'A list of all Accounts that have an outstanding invitation to join your Team. Note that this response is a subset of the response parameters found in `GET /account`.',
      }),
    ),
    invited_emails: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of email addresses that have an outstanding invitation to join your Team and do not yet have a Dropbox Sign account.',
      }),
    ),
    team_id: t.Optional(t.String({ description: 'The id of a team' })),
    parent_team_id: t.Optional(
      t.Union([
        t.String({
          description: "The id of this team's parent team. `null` when the team has no parent.",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Contains information about your team and its members' },
)

export const TeamParentResponseSchema = t.Union([
  t.Object(
    {
      team_id: t.Optional(t.String({ description: 'The id of a team' })),
      name: t.Optional(t.String({ description: 'The name of a team' })),
    },
    {
      description: 'Information about the parent team if a team has one, set to `null` otherwise.',
    },
  ),
  t.Null(),
])

export const TeamInfoResponseSchema = t.Object({
  team_id: t.Optional(t.String({ description: 'The id of a team' })),
  team_parent: t.Optional(TeamParentResponseSchema),
  name: t.Optional(t.String({ description: 'The name of a team' })),
  num_members: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of members within a team' }),
  ),
  num_sub_teams: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of sub teams within a team' }),
  ),
})

export const TeamInviteResponseSchema = t.Object({
  email_address: t.Optional(
    t.String({ description: 'Email address of the user invited to this team.' }),
  ),
  team_id: t.Optional(t.String({ description: 'Id of the team.' })),
  role: t.Optional(t.String({ description: 'Role of the user invited to this team.' })),
  sent_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Timestamp when the invitation was sent.',
    }),
  ),
  redeemed_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Timestamp when the invitation was redeemed.',
    }),
  ),
  expires_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Timestamp when the invitation is expiring.',
    }),
  ),
})

export const TeamMemberResponseSchema = t.Object({
  account_id: t.Optional(t.String({ description: 'Account id of the team member.' })),
  email_address: t.Optional(t.String({ description: 'Email address of the team member.' })),
  role: t.Optional(t.String({ description: 'The specific role a member has on the team.' })),
})

export const TeamSettingsResponseSettingsSchema = t.Object(
  {
    company: SettingResponseSchema,
    custom_signing_redirect_enabled: SettingResponseSchema,
    custom_signing_redirect_url: SettingResponseSchema,
    custom_tagline: SettingResponseSchema,
    date_format: SettingResponseSchema,
    is_signature_reminders_enabled: SettingResponseSchema,
    request_email_from: SettingResponseSchema,
    request_email_signature: SettingResponseSchema,
    required_signature_types: SettingResponseSchema,
    should_enable_tamper_proof: SettingResponseSchema,
    should_include_distinct_pdfs: SettingResponseSchema,
    should_offer_signer_access_code: SettingResponseSchema,
    should_offer_signer_sms_authentication: SettingResponseSchema,
    should_remove_document_id: SettingResponseSchema,
    data_residency: SettingResponseSchema,
    allow_team_delete_document_for_everyone: SettingResponseSchema,
    allow_team_download_csv: SettingResponseSchema,
    lock_team_template_creation: SettingResponseSchema,
    lock_team_template_gallery: SettingResponseSchema,
    self_sign_message: SettingResponseSchema,
    self_sign_title: SettingResponseSchema,
    signature_request_message: SettingResponseSchema,
    signature_request_title: SettingResponseSchema,
    multifactor_auth_app: SettingResponseSchema,
    multifactor_auth_sms: SettingResponseSchema,
    qualified_esignature_enabled: SettingResponseSchema,
    sms_signature_delivery: SettingResponseSchema,
    nom151_enabled: SettingResponseSchema,
    should_enable_in_person_signing: SettingResponseSchema,
    everyone_has_signed_email: SettingResponseSchema,
    timezone: SettingResponseSchema,
    notify_cc_recipients_setting: SettingResponseSchema,
  },
  { additionalProperties: false },
)

export const SubTeamResponseSchema = t.Object({
  team_id: t.Optional(t.String({ description: 'The id of a team' })),
  name: t.Optional(t.String({ description: 'The name of a team' })),
})

export const TemplateResponseSignerRoleSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the Role.' })),
  order: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'If signer order is assigned this is the 0-based index for this role.',
    }),
  ),
})

export const TemplateResponseCCRoleSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the Role.' })),
})

export const TemplateResponseDocumentFieldGroupRuleSchema = t.Object(
  {
    requirement: t.Optional(
      t.String({
        description:
          'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
      }),
    ),
    groupLabel: t.Optional(t.String({ description: 'Name of the group' })),
  },
  {
    description:
      'The rule used to validate checkboxes in the form field group. See [checkbox field grouping](/api/reference/constants/#checkbox-field-grouping).',
  },
)

export const TemplateResponseDocumentFieldGroupSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the form field group.' })),
  rule: t.Optional(TemplateResponseDocumentFieldGroupRuleSchema),
})

export const TemplateResponseDocumentFormFieldBaseSchema = t.Object(
  {
    api_id: t.Optional(t.String({ description: 'A unique id for the form field.' })),
    name: t.Optional(t.String({ description: 'The name of the form field.' })),
    type: t.String(),
    signer: t.Optional(t.String({ description: 'The signer of the Form Field.' })),
    x: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The horizontal offset in pixels for this form field.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The vertical offset in pixels for this form field.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The width in pixels of this form field.',
      }),
    ),
    height: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The height in pixels of this form field.',
      }),
    ),
    required: t.Optional(
      t.Boolean({ description: 'Boolean showing whether or not this field is required.' }),
    ),
  },
  {
    description: 'An array of Form Field objects containing the name and type of each named field.',
  },
)

export const TemplateResponseDocumentCustomFieldBaseSchema = t.Object(
  {
    api_id: t.Optional(t.String({ description: 'The unique ID for this field.' })),
    name: t.Optional(t.String({ description: 'The name of the Custom Field.' })),
    type: t.String(),
    signer: t.Optional(
      t.Union([
        t.String({
          description:
            'The signer of the Custom Field. Can be `null` if field is a merge field (assigned to Sender).',
        }),
        t.Null(),
      ]),
    ),
    x: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The horizontal offset in pixels for this form field.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The vertical offset in pixels for this form field.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The width in pixels of this form field.',
      }),
    ),
    height: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The height in pixels of this form field.',
      }),
    ),
    required: t.Optional(
      t.Boolean({ description: 'Boolean showing whether or not this field is required.' }),
    ),
    group: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description: 'An array of Form Field objects containing the name and type of each named field.',
  },
)

export const TemplateResponseDocumentStaticFieldBaseSchema = t.Object(
  {
    api_id: t.Optional(t.String({ description: 'A unique id for the static field.' })),
    name: t.Optional(t.String({ description: 'The name of the static field.' })),
    type: t.String(),
    signer: t.Optional(
      t.String({ description: 'The signer of the Static Field.', default: 'me_now' }),
    ),
    x: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The horizontal offset in pixels for this static field.',
      }),
    ),
    y: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The vertical offset in pixels for this static field.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The width in pixels of this static field.',
      }),
    ),
    height: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The height in pixels of this static field.',
      }),
    ),
    required: t.Optional(
      t.Boolean({ description: 'Boolean showing whether or not this field is required.' }),
    ),
    group: t.Optional(
      t.Union([
        t.String({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
  },
)

export const TemplateResponseDocumentSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the associated file.' })),
  index: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Document ordering, the lowest index is displayed first and the highest last (0-based indexing).',
    }),
  ),
  field_groups: t.Optional(
    t.Array(TemplateResponseDocumentFieldGroupSchema, {
      description: 'An array of Form Field Group objects.',
    }),
  ),
  form_fields: t.Optional(
    t.Array(TemplateResponseDocumentFormFieldBaseSchema, {
      description:
        'An array of Form Field objects containing the name and type of each named field.',
    }),
  ),
  custom_fields: t.Optional(
    t.Array(TemplateResponseDocumentCustomFieldBaseSchema, {
      description:
        'An array of Form Field objects containing the name and type of each named field.',
    }),
  ),
  static_fields: t.Optional(
    t.Array(TemplateResponseDocumentStaticFieldBaseSchema, {
      description:
        'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
    }),
  ),
})

export const TemplateResponseAccountQuotaSchema = t.Object(
  {
    templates_left: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'API templates remaining.' }),
    ),
    api_signature_requests_left: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'API signature requests remaining.' }),
    ),
    documents_left: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Signature requests remaining.' }),
    ),
    sms_verifications_left: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'SMS verifications remaining.' }),
    ),
  },
  {
    description:
      'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
  },
)

export const TemplateResponseAccountSchema = t.Object({
  account_id: t.Optional(t.String({ description: 'The id of the Account.' })),
  email_address: t.Optional(
    t.String({ description: 'The email address associated with the Account.' }),
  ),
  is_locked: t.Optional(
    t.Boolean({
      description:
        'Returns `true` if the user has been locked out of their account by a team admin.',
    }),
  ),
  is_paid_hs: t.Optional(
    t.Boolean({ description: 'Returns `true` if the user has a paid Dropbox Sign account.' }),
  ),
  is_paid_hf: t.Optional(
    t.Boolean({ description: 'Returns `true` if the user has a paid HelloFax account.' }),
  ),
  quotas: t.Optional(TemplateResponseAccountQuotaSchema),
})

export const TemplateResponseSchema = t.Object(
  {
    template_id: t.Optional(t.String({ description: 'The id of the Template.' })),
    title: t.Optional(
      t.String({
        description:
          'The title of the Template. This will also be the default subject of the message sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'The default message that will be sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
      }),
    ),
    updated_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Time the template was last updated.' }),
    ),
    is_embedded: t.Optional(
      t.Union([
        t.Boolean({
          description:
            '`true` if this template was created using an embedded flow, `false` if it was created on our website. Will be `null` when you are not the creator of the Template.',
        }),
        t.Null(),
      ]),
    ),
    is_creator: t.Optional(
      t.Boolean({
        description:
          "`true` if you are the owner of this template, `false` if it's been shared with you by a team member.",
      }),
    ),
    can_edit: t.Optional(
      t.Boolean({
        description:
          "Indicates whether edit rights have been granted to you by the owner (always `true` if that's you).",
      }),
    ),
    is_locked: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the template is locked.\nIf `true`, then the template was created outside your quota and can only be used in `test_mode`.\nIf `false`, then the template is within your quota and can be used to create signature requests.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The metadata attached to the template.' }),
    ),
    signer_roles: t.Optional(
      t.Array(TemplateResponseSignerRoleSchema, {
        description:
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      }),
    ),
    cc_roles: t.Optional(
      t.Array(TemplateResponseCCRoleSchema, {
        description:
          'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
      }),
    ),
    documents: t.Optional(
      t.Array(TemplateResponseDocumentSchema, {
        description:
          'An array describing each document associated with this Template. Includes form field data for each document.',
      }),
    ),
    custom_fields: t.Optional(
      t.Union([
        t.Array(TemplateResponseDocumentCustomFieldBaseSchema, {
          description:
            'Deprecated. Use `custom_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    named_form_fields: t.Optional(
      t.Union([
        t.Array(TemplateResponseDocumentFormFieldBaseSchema, {
          description:
            'Deprecated. Use `form_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    accounts: t.Optional(
      t.Array(TemplateResponseAccountSchema, {
        description: 'An array of the Accounts that can use this Template.',
      }),
    ),
    attachments: t.Optional(
      t.Array(SignatureRequestResponseAttachmentSchema, { description: 'Signer attachments.' }),
    ),
  },
  { description: 'Contains information about the templates you and your team have created.' },
)

export const TemplateCreateEmbeddedDraftResponseTemplateSchema = t.Object(
  {
    template_id: t.Optional(t.String({ description: 'The id of the Template.' })),
    edit_url: t.Optional(t.String({ description: 'Link to edit the template.' })),
    expires_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'When the link expires.' }),
    ),
    warnings: t.Optional(
      t.Array(WarningResponseSchema, { description: 'A list of warnings.', deprecated: true }),
    ),
  },
  { description: 'Template object with parameters: `template_id`, `edit_url`, `expires_at`.' },
)

export const TemplateCreateResponseTemplateSchema = t.Object(
  { template_id: t.Optional(t.String({ description: 'The id of the Template.' })) },
  { description: 'Template object with parameters: `template_id`.' },
)

export const TemplateResponseDocumentCustomFieldCheckboxSchema = t.Intersect(
  [
    TemplateResponseDocumentCustomFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
          default: 'checkbox',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentCustomFieldBase`' },
)

export const TemplateResponseFieldAvgTextLengthSchema = t.Object(
  {
    num_lines: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of lines.' }),
    ),
    num_chars_per_line: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of characters per line.' }),
    ),
  },
  { description: 'Average text length in this field.' },
)

export const TemplateResponseDocumentCustomFieldTextSchema = t.Intersect(
  [
    TemplateResponseDocumentCustomFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
          default: 'text',
        }),
      ),
      avg_text_length: t.Optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: t.Optional(
        t.Boolean({ description: 'Whether this form field is multiline text.' }),
      ),
      originalFontSize: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: "Original font size used in this form field's text.",
        }),
      ),
      fontFamily: t.Optional(
        t.String({ description: "Font family used in this form field's text." }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentCustomFieldBase`' },
)

export const TemplateResponseDocumentFormFieldCheckboxSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'checkbox',
        }),
      ),
      group: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentFormFieldDateSignedSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'date_signed',
        }),
      ),
      group: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentFormFieldDropdownSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'dropdown',
        }),
      ),
      group: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          t.Null(),
        ]),
      ),
      options: t.Optional(
        t.Array(t.String(), { description: 'The options available for this dropdown form field.' }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentFormFieldHyperlinkSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'hyperlink',
        }),
      ),
      avg_text_length: t.Optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: t.Optional(
        t.Boolean({ description: 'Whether this form field is multiline text.' }),
      ),
      originalFontSize: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: "Original font size used in this form field's text.",
        }),
      ),
      fontFamily: t.Optional(
        t.String({ description: "Font family used in this form field's text." }),
      ),
      group: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentFormFieldInitialsSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'initials',
        }),
      ),
      group: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentFormFieldRadioSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'radio',
        }),
      ),
      group: t.Optional(
        t.String({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentFormFieldSignatureSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'signature',
        }),
      ),
      group: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentFormFieldTextSchema = t.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'text',
        }),
      ),
      avg_text_length: t.Optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: t.Optional(
        t.Boolean({ description: 'Whether this form field is multiline text.' }),
      ),
      originalFontSize: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: "Original font size used in this form field's text.",
        }),
      ),
      fontFamily: t.Optional(
        t.String({ description: "Font family used in this form field's text." }),
      ),
      validation_type: t.Optional(
        t.Union([
          t.UnionEnum(
            [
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
            ],
            {
              description:
                'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.',
              default: undefined,
            },
          ),
          t.Null(),
        ]),
      ),
      validation_custom_regex: t.Optional(
        t.Union([
          t.String({
            description:
              'When `validation_type` is set to `custom_regex`, this specifies the custom regular expression pattern that will be used to validate the text field.',
          }),
          t.Null(),
        ]),
      ),
      validation_custom_regex_format_label: t.Optional(
        t.Union([
          t.String({
            description:
              'When `validation_type` is set to `custom_regex`, this specifies the error message displayed to the signer when the text does not match the provided regex pattern.',
          }),
          t.Null(),
        ]),
      ),
      group: t.Optional(
        t.Union([
          t.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentFormFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldCheckboxSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'checkbox',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldDateSignedSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'date_signed',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldDropdownSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'dropdown',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldHyperlinkSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'hyperlink',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldInitialsSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'initials',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldRadioSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'radio',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldSignatureSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'signature',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateResponseDocumentStaticFieldTextSchema = t.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    t.Object({
      type: t.Optional(
        t.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'text',
        }),
      ),
    }),
  ],
  { description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' },
)

export const TemplateUpdateFilesResponseTemplateSchema = t.Object(
  {
    template_id: t.Optional(t.String({ description: 'The id of the Template.' })),
    warnings: t.Optional(
      t.Array(WarningResponseSchema, { description: 'A list of warnings.', deprecated: true }),
    ),
  },
  { description: 'Contains template id' },
)

export const UnclaimedDraftResponseSchema = t.Object(
  {
    signature_request_id: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the signature request that is represented by this UnclaimedDraft.',
        }),
        t.Null(),
      ]),
    ),
    claim_url: t.Optional(
      t.String({ description: 'The URL to be used to claim this UnclaimedDraft.' }),
    ),
    signing_redirect_url: t.Optional(
      t.Union([
        t.String({
          description: 'The URL you want signers redirected to after they successfully sign.',
        }),
        t.Null(),
      ]),
    ),
    requesting_redirect_url: t.Optional(
      t.Union([
        t.String({
          description:
            'The URL you want signers redirected to after they successfully request a signature (Will only be returned in the response if it is applicable to the request.).',
        }),
        t.Null(),
      ]),
    ),
    expires_at: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'When the link expires.' }),
        t.Null(),
      ]),
    ),
    test_mode: t.Optional(
      t.Boolean({
        description:
          'Whether this is a test draft. Signature requests made from test drafts have no legal value.',
      }),
    ),
  },
  { description: 'A group of documents that a user can take ownership of via the claim URL.' },
)

export const TeamGetResponseSchema = t.Object({
  team: TeamResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const TeamGetInfoResponseSchema = t.Object({
  team: TeamInfoResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const TeamInvitesResponseSchema = t.Object({
  team_invites: t.Array(TeamInviteResponseSchema, {
    description: 'Contains a list of team invites and their roles.',
  }),
  warnings: t.Optional(t.Array(WarningResponseSchema)),
})

export const TeamMembersResponseSchema = t.Object({
  team_members: t.Array(TeamMemberResponseSchema, {
    description: 'Contains a list of team members and their roles for a specific team.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema)),
})

export const TeamSettingsResponseSchema = t.Object({
  team_id: t.String(),
  settings: TeamSettingsResponseSettingsSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const TeamSubTeamsResponseSchema = t.Object({
  sub_teams: t.Array(SubTeamResponseSchema, { description: 'Contains a list with sub teams.' }),
  list_info: ListInfoResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema)),
})

export const TemplateCreateResponseSchema = t.Object({
  template: TemplateCreateResponseTemplateSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const TemplateCreateEmbeddedDraftResponseSchema = t.Object({
  template: TemplateCreateEmbeddedDraftResponseTemplateSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const TemplateGetResponseSchema = t.Object({
  template: TemplateResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const TemplateListResponseSchema = t.Object({
  templates: t.Array(TemplateResponseSchema, {
    description: 'List of templates that the API caller has access to.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const TemplateUpdateFilesResponseSchema = t.Object({
  template: TemplateUpdateFilesResponseTemplateSchema,
})

export const UnclaimedDraftCreateResponseSchema = t.Object({
  unclaimed_draft: UnclaimedDraftResponseSchema,
  warnings: t.Optional(t.Array(WarningResponseSchema, { description: 'A list of warnings.' })),
})

export const EventCallbackRequestEventMetadataSchema = t.Object(
  {
    related_signature_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Signature ID for a specific signer. Applicable to `signature_request_signed` and `signature_request_viewed` events.',
        }),
        t.Null(),
      ]),
    ),
    reported_for_account_id: t.Optional(
      t.Union([t.String({ description: 'Account ID the event was reported for.' }), t.Null()]),
    ),
    reported_for_app_id: t.Optional(
      t.Union([t.String({ description: 'App ID the event was reported for.' }), t.Null()]),
    ),
    event_message: t.Optional(
      t.Union([
        t.String({
          description: 'Message about a declined or failed (due to error) signature flow.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Specific metadata about the event.' },
)

export const EventCallbackRequestEventSchema = t.Object(
  {
    event_time: t.String({ description: 'Time the event was created (using Unix time).' }),
    event_type: t.UnionEnum(
      [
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
      ],
      { description: 'Type of callback event that was triggered.', default: undefined },
    ),
    event_hash: t.String({ description: 'Generated hash used to verify source of event data.' }),
    event_metadata: t.Optional(EventCallbackRequestEventMetadataSchema),
  },
  { description: 'Basic information about the event that occurred.' },
)

export const EventCallbackRequestSchema = t.Object(
  {
    event: EventCallbackRequestEventSchema,
    account: t.Optional(AccountResponseSchema),
    signature_request: t.Optional(SignatureRequestResponseSchema),
    template: t.Optional(TemplateResponseSchema),
  },
  { title: 'EventCallbackRequest' },
)

export const EventCallbackSignatureRequestViewedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_viewed')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Viewed Event' },
)

export const EventCallbackSignatureRequestSignedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_signed')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Signed Event' },
)

export const EventCallbackSignatureRequestSignerRemovedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_signer_removed')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Signer Removed Event' },
)

export const EventCallbackSignatureRequestDownloadableSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_downloadable')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Downloadable Event' },
)

export const EventCallbackSignatureRequestSentSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_sent')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Sent Event' },
)

export const EventCallbackSignatureRequestAllSignedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_all_signed')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request All Signed Event' },
)

export const EventCallbackSignatureRequestInvalidSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_invalid')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Invalid Event' },
)

export const EventCallbackSignatureRequestEmailBounceSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_email_bounce')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Email Bounce Event' },
)

export const EventCallbackSignatureRequestRemindSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_remind')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Remind Event' },
)

export const EventCallbackSignatureRequestIncompleteQesSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_incomplete_qes')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Incomplete QES Event' },
)

export const EventCallbackSignatureRequestDestroyedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_destroyed')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Destroyed Event' },
)

export const EventCallbackSignatureRequestCanceledSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_canceled')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Canceled Event' },
)

export const EventCallbackSignatureRequestDeclinedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_declined')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Declined Event' },
)

export const EventCallbackSignatureRequestExpiredSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_expired')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Expired Event' },
)

export const EventCallbackSignatureRequestReassignedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_reassigned')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Reassigned Event' },
)

export const EventCallbackSignatureRequestPreparedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('signature_request_prepared')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Signature Request Prepared Event' },
)

export const EventCallbackAccountConfirmedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('account_confirmed')) }),
    ]),
    account: t.Optional(AccountResponseSchema),
  },
  { title: 'Account Confirmed Event' },
)

export const EventCallbackUnknownErrorSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('unknown_error')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Unknown Error Event' },
)

export const EventCallbackFileErrorSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('file_error')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'File Error Event' },
)

export const EventCallbackTemplateCreatedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('template_created')) }),
    ]),
    template: t.Optional(TemplateResponseSchema),
  },
  { title: 'Template Created Event' },
)

export const EventCallbackTemplateErrorSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('template_error')) }),
    ]),
    template: t.Optional(TemplateResponseSchema),
  },
  { title: 'Template Error Event' },
)

export const EventCallbackSignUrlInvalidSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('sign_url_invalid')) }),
    ]),
    signature_request: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Sign URL Invalid Event' },
)

export const EventCallbackCallbackTestSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('callback_test')) }),
    ]),
  },
  { title: 'Callback Test Event' },
)

export const EventCallbackFaxReceivedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('fax_received')) }),
    ]),
    transmission: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Fax Received Event' },
)

export const EventCallbackFaxSentSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('fax_sent')) }),
    ]),
    transmission: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Fax Sent Event' },
)

export const EventCallbackFaxOnHoldSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('fax_on_hold')) }),
    ]),
    transmission: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Fax On Hold Event' },
)

export const EventCallbackFaxBusySchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('fax_busy')) }),
    ]),
    transmission: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Fax Busy Event' },
)

export const EventCallbackFaxNoAnswerSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('fax_no_answer')) }),
    ]),
    transmission: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Fax No Answer Event' },
)

export const EventCallbackFaxDisconnectedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('fax_disconnected')) }),
    ]),
    transmission: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Fax Disconnected Event' },
)

export const EventCallbackFaxBlacklistedSchema = t.Object(
  {
    event: t.Intersect([
      EventCallbackRequestEventSchema,
      t.Object({ event_type: t.Optional(t.Literal('fax_blacklisted')) }),
    ]),
    transmission: t.Optional(SignatureRequestResponseSchema),
  },
  { title: 'Fax Blacklisted Event' },
)

export const EventCallbackPayloadSchema = t.Union(
  [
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
  ],
  {
    title: 'Event Callback Payload',
    description:
      'JSON payload delivered for a webhook event. The concrete shape is selected by `event.event_type`.',
  },
)
