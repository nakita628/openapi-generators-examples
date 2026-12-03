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

export const AccountApiKeyCreateRequestSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 25,
      description: 'Name for the API key. Must be unique on the account and at most 25 characters.',
    }),
  },
  { ref: 'AccountApiKeyCreateRequest' },
)

export type AccountApiKeyCreateRequest = Static<typeof AccountApiKeyCreateRequestSchema>

export const AccountApiKeyUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 25,
          description:
            'New name for the API key. Must be unique on the account and at most 25 characters.',
        }),
        Type.Null(),
      ]),
    ),
    is_primary: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AccountApiKeyUpdateRequest' },
)

export type AccountApiKeyUpdateRequest = Static<typeof AccountApiKeyUpdateRequestSchema>

export const AccountCreateRequestSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({
        description:
          'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
      }),
    ),
    email_address: Type.String({
      format: 'email',
      description: 'The email address which will be associated with the new Account.',
    }),
    locale: Type.Optional(
      Type.String({
        description:
          'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
      }),
    ),
  },
  { ref: 'AccountCreateRequest' },
)

export type AccountCreateRequest = Static<typeof AccountCreateRequestSchema>

export const DateFormatSchema = Type.Union(
  [Type.Literal('MM/DD/YYYY'), Type.Literal('DD/MM/YYYY'), Type.Literal('YYYY/MM/DD')],
  {
    ref: 'DateFormat',
    description:
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  },
)

export type DateFormat = Static<typeof DateFormatSchema>

export const RequiredSignatureTypeSchema = Type.Union(
  [Type.Literal('draw'), Type.Literal('phone'), Type.Literal('type'), Type.Literal('upload')],
  { ref: 'RequiredSignatureType', description: 'A signature creation method a signer may use.' },
)

export type RequiredSignatureType = Static<typeof RequiredSignatureTypeSchema>

export const AccountSettingsUpdateRequestSchema = Type.Object(
  {
    set: Type.Optional(
      Type.Object(
        {
          company: Type.Optional(
            Type.String({ description: 'Company name associated with this account or team.' }),
          ),
          custom_signing_redirect_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }),
          ),
          custom_signing_redirect_url: Type.Optional(
            Type.String({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }),
          ),
          custom_tagline: Type.Optional(
            Type.String({
              description: 'Company tagline shown with the account or team branding.',
            }),
          ),
          date_format: Type.Optional(DateFormatSchema),
          is_signature_reminders_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }),
          ),
          request_email_from: Type.Optional(
            Type.String({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }),
          ),
          request_email_signature: Type.Optional(
            Type.String({ description: 'Text appended to the end of signature request emails.' }),
          ),
          required_signature_types: Type.Optional(
            Type.Array(RequiredSignatureTypeSchema, {
              uniqueItems: true,
              description: 'Signature creation methods a signer is allowed to use.',
            }),
          ),
          should_enable_tamper_proof: Type.Optional(
            Type.Boolean({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }),
          ),
          should_include_distinct_pdfs: Type.Optional(
            Type.Boolean({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }),
          ),
          should_offer_signer_access_code: Type.Optional(
            Type.Boolean({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }),
          ),
          should_offer_signer_sms_authentication: Type.Optional(
            Type.Boolean({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }),
          ),
          should_remove_document_id: Type.Optional(
            Type.Boolean({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }),
          ),
          is_notify_on_sign_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether to notify the account when someone signs a document it sent.',
            }),
          ),
          is_notify_on_view_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether to notify the account when someone opens a document it sent.',
            }),
          ),
          should_autocomplete: Type.Optional(
            Type.Boolean({
              description:
                'Whether values entered in text fields are saved and suggested for future signature requests.',
            }),
          ),
          should_include_requested_pdfs: Type.Optional(
            Type.Boolean({
              description:
                'Whether to email the account a PDF copy when a signature request it sent is completed.',
            }),
          ),
          should_include_requested_pdfs_for_others: Type.Optional(
            Type.Boolean({
              description:
                'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
            }),
          ),
          should_include_sent_doc_pdfs: Type.Optional(
            Type.Boolean({
              description: 'Whether to email the account a PDF copy when it sends a document.',
            }),
          ),
          should_include_sent_doc_pdfs_for_others: Type.Optional(
            Type.Boolean({
              description:
                'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
            }),
          ),
          should_send_daily_summary: Type.Optional(
            Type.Boolean({
              description:
                'Whether to send the account a daily email summarizing outstanding signature requests.',
            }),
          ),
          should_send_embedded_signature_conf_emails: Type.Optional(
            Type.Boolean({
              description:
                'Whether to notify the account when it signs a document on a third-party site.',
            }),
          ),
          should_send_ordered_sr_email: Type.Optional(
            Type.Boolean({
              description:
                'Whether to notify all parties when an ordered signature request starts.',
            }),
          ),
          should_send_outbound_conf_emails: Type.Optional(
            Type.Boolean({
              description: 'Whether to notify the account when it signs and sends a document.',
            }),
          ),
          template_link_signature_emails_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether to notify the account when someone signs a document sent by its team through a template link.',
            }),
          ),
        },
        {
          additionalProperties: Type.Any(),
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        },
      ),
    ),
    unset: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('company'),
          Type.Literal('custom_signing_redirect_enabled'),
          Type.Literal('custom_signing_redirect_url'),
          Type.Literal('custom_tagline'),
          Type.Literal('date_format'),
          Type.Literal('is_signature_reminders_enabled'),
          Type.Literal('request_email_from'),
          Type.Literal('request_email_signature'),
          Type.Literal('required_signature_types'),
          Type.Literal('should_enable_tamper_proof'),
          Type.Literal('should_include_distinct_pdfs'),
          Type.Literal('should_offer_signer_access_code'),
          Type.Literal('should_offer_signer_sms_authentication'),
          Type.Literal('should_remove_document_id'),
          Type.Literal('is_notify_on_sign_enabled'),
          Type.Literal('is_notify_on_view_enabled'),
          Type.Literal('should_autocomplete'),
          Type.Literal('should_include_requested_pdfs'),
          Type.Literal('should_include_requested_pdfs_for_others'),
          Type.Literal('should_include_sent_doc_pdfs'),
          Type.Literal('should_include_sent_doc_pdfs_for_others'),
          Type.Literal('should_send_daily_summary'),
          Type.Literal('should_send_embedded_signature_conf_emails'),
          Type.Literal('should_send_ordered_sr_email'),
          Type.Literal('should_send_outbound_conf_emails'),
          Type.Literal('template_link_signature_emails_enabled'),
        ]),
        {
          description:
            'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
        },
      ),
    ),
  },
  { ref: 'AccountSettingsUpdateRequest', additionalProperties: false, minProperties: 1 },
)

export type AccountSettingsUpdateRequest = Static<typeof AccountSettingsUpdateRequestSchema>

export const AccountUpdateRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Union([Type.String({ description: 'The ID of the Account' }), Type.Null()]),
    ),
    callback_url: Type.Optional(
      Type.String({ description: 'The URL that Dropbox Sign should POST events to.' }),
    ),
    locale: Type.Optional(
      Type.String({
        description:
          'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
      }),
    ),
  },
  { ref: 'AccountUpdateRequest' },
)

export type AccountUpdateRequest = Static<typeof AccountUpdateRequestSchema>

export const AccountVerifyRequestSchema = Type.Object(
  {
    email_address: Type.String({
      format: 'email',
      description: 'Email address to run the verification for.',
    }),
  },
  { ref: 'AccountVerifyRequest' },
)

export type AccountVerifyRequest = Static<typeof AccountVerifyRequestSchema>

export const SubOAuthSchema = Type.Object(
  {
    callback_url: Type.Optional(
      Type.String({
        description:
          'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('request_signature'),
          Type.Literal('basic_account_info'),
          Type.Literal('account_access'),
          Type.Literal('signature_request_access'),
          Type.Literal('template_access'),
          Type.Literal('team_access'),
          Type.Literal('api_app_access'),
          Type.Literal(''),
        ]),
        {
          description:
            'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
        },
      ),
    ),
  },
  { ref: 'SubOAuth', description: 'OAuth related parameters.' },
)

export type SubOAuth = Static<typeof SubOAuthSchema>

export const SubOptionsSchema = Type.Object(
  {
    can_insert_everywhere: Type.Optional(
      Type.Boolean({
        description: 'Determines if signers can use "Insert Everywhere" when signing a document.',
        default: false,
      }),
    ),
  },
  { ref: 'SubOptions', description: 'Additional options supported by API App.' },
)

export type SubOptions = Static<typeof SubOptionsSchema>

export const SubWhiteLabelingOptionsSchema = Type.Object(
  {
    header_background_color: Type.Optional(Type.String({ default: '#1a1a1a' })),
    legal_version: Type.Optional(
      Type.Union([Type.Literal('terms1'), Type.Literal('terms2')], { default: 'terms1' }),
    ),
    link_color: Type.Optional(Type.String({ default: '#0061FE' })),
    page_background_color: Type.Optional(Type.String({ default: '#f7f8f9' })),
    primary_button_color: Type.Optional(Type.String({ default: '#0061FE' })),
    primary_button_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
    primary_button_text_color: Type.Optional(Type.String({ default: '#ffffff' })),
    primary_button_text_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
    secondary_button_color: Type.Optional(Type.String({ default: '#ffffff' })),
    secondary_button_color_hover: Type.Optional(Type.String({ default: '#ffffff' })),
    secondary_button_text_color: Type.Optional(Type.String({ default: '#0061FE' })),
    secondary_button_text_color_hover: Type.Optional(Type.String({ default: '#0061FE' })),
    text_color1: Type.Optional(Type.String({ default: '#808080' })),
    text_color2: Type.Optional(Type.String({ default: '#ffffff' })),
    reset_to_default: Type.Optional(
      Type.Boolean({
        description:
          'Resets white labeling options to defaults. Only useful when updating an API App.',
      }),
    ),
  },
  {
    ref: 'SubWhiteLabelingOptions',
    description:
      "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
  },
)

export type SubWhiteLabelingOptions = Static<typeof SubWhiteLabelingOptionsSchema>

export const ApiAppCreateRequestSchema = Type.Object(
  {
    callback_url: Type.Optional(
      Type.String({ description: 'The URL at which the ApiApp should receive event callbacks.' }),
    ),
    custom_logo_file: Type.Optional(
      Type.String({
        description:
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      }),
    ),
    domains: Type.Array(Type.String(), {
      minItems: 1,
      maxItems: 10,
      description: 'The domain names the ApiApp will be associated with.',
    }),
    name: Type.String({ description: 'The name you want to assign to the ApiApp.' }),
    oauth: Type.Optional(SubOAuthSchema),
    options: Type.Optional(SubOptionsSchema),
    white_labeling_options: Type.Optional(SubWhiteLabelingOptionsSchema),
  },
  { ref: 'ApiAppCreateRequest' },
)

export type ApiAppCreateRequest = Static<typeof ApiAppCreateRequestSchema>

export const ApiAppUpdateRequestSchema = Type.Object(
  {
    callback_url: Type.Optional(
      Type.String({ description: 'The URL at which the API App should receive event callbacks.' }),
    ),
    custom_logo_file: Type.Optional(
      Type.String({
        description:
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      }),
    ),
    domains: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 10,
        description: 'The domain names the ApiApp will be associated with.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name you want to assign to the ApiApp.' })),
    oauth: Type.Optional(SubOAuthSchema),
    options: Type.Optional(SubOptionsSchema),
    white_labeling_options: Type.Optional(SubWhiteLabelingOptionsSchema),
  },
  { ref: 'ApiAppUpdateRequest' },
)

export type ApiAppUpdateRequest = Static<typeof ApiAppUpdateRequestSchema>

export const DocumentFieldDetectionRequestSchema = Type.Object(
  {
    file: Type.Optional(
      Type.String({
        description:
          'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
      }),
    ),
    file_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
      }),
    ),
    detection_mode: Type.Union(
      [
        Type.String({ pattern: '^annotations$', examples: ['annotations'] }),
        Type.String({ pattern: '^text_tags$', examples: ['text_tags'] }),
      ],
      {
        description:
          'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
      },
    ),
    page_range: Type.Optional(
      Type.String({
        pattern: '^(?:all|\\d+(?:-\\d+)?(?:,\\d+(?:-\\d+)?)*)$',
        description:
          'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
        examples: ['0-2,5,7-9'],
      }),
    ),
  },
  { ref: 'DocumentFieldDetectionRequest' },
)

export type DocumentFieldDetectionRequest = Static<typeof DocumentFieldDetectionRequestSchema>

export const SubEditorOptionsSchema = Type.Object(
  {
    allow_edit_signers: Type.Optional(
      Type.Boolean({
        description: 'Allows requesters to edit the list of signers',
        default: false,
      }),
    ),
    allow_edit_documents: Type.Optional(
      Type.Boolean({
        description: 'Allows requesters to edit documents, including delete and add',
        default: false,
      }),
    ),
  },
  {
    ref: 'SubEditorOptions',
    description: 'This allows the requester to specify editor options when a preparing a document',
  },
)

export type SubEditorOptions = Static<typeof SubEditorOptionsSchema>

export const SubMergeFieldSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the merge field. Must be unique.' }),
    type: Type.Union([Type.Literal('text'), Type.Literal('checkbox')], {
      description: 'The type of merge field.',
    }),
  },
  { ref: 'SubMergeField' },
)

export type SubMergeField = Static<typeof SubMergeFieldSchema>

export const EmbeddedEditUrlRequestSchema = Type.Object(
  {
    allow_edit_ccs: Type.Optional(
      Type.Boolean({
        description:
          'This allows the requester to enable/disable to add or change CC roles when editing the template.',
        default: false,
      }),
    ),
    cc_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
      }),
    ),
    editor_options: Type.Optional(SubEditorOptionsSchema),
    force_signer_roles: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the template signer roles.',
        default: false,
      }),
    ),
    force_subject_message: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the template subject and message.',
        default: false,
      }),
    ),
    merge_fields: Type.Optional(
      Type.Array(SubMergeFieldSchema, {
        description:
          'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
      }),
    ),
    preview_only: Type.Optional(
      Type.Boolean({
        description:
          "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
        default: false,
      }),
    ),
    show_preview: Type.Optional(
      Type.Boolean({
        description: 'This allows the requester to enable the editor/preview experience.',
        default: false,
      }),
    ),
    show_progress_stepper: Type.Optional(
      Type.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
  },
  { ref: 'EmbeddedEditUrlRequest' },
)

export type EmbeddedEditUrlRequest = Static<typeof EmbeddedEditUrlRequestSchema>

export const FaxLineAddUserRequestSchema = Type.Object(
  {
    number: Type.String({ description: 'The Fax Line number' }),
    account_id: Type.Optional(
      Type.String({
        description: 'Account ID',
        examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
      }),
    ),
    email_address: Type.Optional(Type.String({ format: 'email', description: 'Email address' })),
  },
  { ref: 'FaxLineAddUserRequest' },
)

export type FaxLineAddUserRequest = Static<typeof FaxLineAddUserRequestSchema>

export const FaxLineAreaCodeGetStateEnumSchema = Type.Union(
  [
    Type.Literal('AK'),
    Type.Literal('AL'),
    Type.Literal('AR'),
    Type.Literal('AZ'),
    Type.Literal('CA'),
    Type.Literal('CO'),
    Type.Literal('CT'),
    Type.Literal('DC'),
    Type.Literal('DE'),
    Type.Literal('FL'),
    Type.Literal('GA'),
    Type.Literal('HI'),
    Type.Literal('IA'),
    Type.Literal('ID'),
    Type.Literal('IL'),
    Type.Literal('IN'),
    Type.Literal('KS'),
    Type.Literal('KY'),
    Type.Literal('LA'),
    Type.Literal('MA'),
    Type.Literal('MD'),
    Type.Literal('ME'),
    Type.Literal('MI'),
    Type.Literal('MN'),
    Type.Literal('MO'),
    Type.Literal('MS'),
    Type.Literal('MT'),
    Type.Literal('NC'),
    Type.Literal('ND'),
    Type.Literal('NE'),
    Type.Literal('NH'),
    Type.Literal('NJ'),
    Type.Literal('NM'),
    Type.Literal('NV'),
    Type.Literal('NY'),
    Type.Literal('OH'),
    Type.Literal('OK'),
    Type.Literal('OR'),
    Type.Literal('PA'),
    Type.Literal('RI'),
    Type.Literal('SC'),
    Type.Literal('SD'),
    Type.Literal('TN'),
    Type.Literal('TX'),
    Type.Literal('UT'),
    Type.Literal('VA'),
    Type.Literal('VT'),
    Type.Literal('WA'),
    Type.Literal('WI'),
    Type.Literal('WV'),
    Type.Literal('WY'),
  ],
  { ref: 'FaxLineAreaCodeGetStateEnum' },
)

export type FaxLineAreaCodeGetStateEnum = Static<typeof FaxLineAreaCodeGetStateEnumSchema>

export const FaxLineAreaCodeGetProvinceEnumSchema = Type.Union(
  [
    Type.Literal('AB'),
    Type.Literal('BC'),
    Type.Literal('MB'),
    Type.Literal('NB'),
    Type.Literal('NL'),
    Type.Literal('NT'),
    Type.Literal('NS'),
    Type.Literal('NU'),
    Type.Literal('ON'),
    Type.Literal('PE'),
    Type.Literal('QC'),
    Type.Literal('SK'),
    Type.Literal('YT'),
  ],
  { ref: 'FaxLineAreaCodeGetProvinceEnum' },
)

export type FaxLineAreaCodeGetProvinceEnum = Static<typeof FaxLineAreaCodeGetProvinceEnumSchema>

export const FaxLineAreaCodeGetCountryEnumSchema = Type.Union(
  [Type.Literal('CA'), Type.Literal('US'), Type.Literal('UK')],
  { ref: 'FaxLineAreaCodeGetCountryEnum' },
)

export type FaxLineAreaCodeGetCountryEnum = Static<typeof FaxLineAreaCodeGetCountryEnumSchema>

export const FaxLineCreateRequestSchema = Type.Object(
  {
    area_code: Type.Integer({ description: 'Area code of the new Fax Line' }),
    country: Type.Union([Type.Literal('CA'), Type.Literal('US'), Type.Literal('UK')], {
      description: 'Country of the area code',
    }),
    city: Type.Optional(Type.String({ description: 'City of the area code' })),
    account_id: Type.Optional(
      Type.String({
        description: 'Account ID of the account that will be assigned this new Fax Line',
        examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
      }),
    ),
  },
  { ref: 'FaxLineCreateRequest' },
)

export type FaxLineCreateRequest = Static<typeof FaxLineCreateRequestSchema>

export const FaxLineDeleteRequestSchema = Type.Object(
  { number: Type.String({ description: 'The Fax Line number' }) },
  { ref: 'FaxLineDeleteRequest' },
)

export type FaxLineDeleteRequest = Static<typeof FaxLineDeleteRequestSchema>

export const FaxLineRemoveUserRequestSchema = Type.Object(
  {
    number: Type.String({ description: 'The Fax Line number' }),
    account_id: Type.Optional(
      Type.String({
        description: 'Account ID of the user to remove access',
        examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
      }),
    ),
    email_address: Type.Optional(
      Type.String({ format: 'email', description: 'Email address of the user to remove access' }),
    ),
  },
  { ref: 'FaxLineRemoveUserRequest' },
)

export type FaxLineRemoveUserRequest = Static<typeof FaxLineRemoveUserRequestSchema>

export const FaxSendRequestSchema = Type.Object(
  {
    recipient: Type.String({
      description: 'Recipient of the fax \nCan be a phone number in E.164 format or email address',
      examples: ['recipient@example.com'],
    }),
    sender: Type.Optional(
      Type.String({
        description: 'Fax Send From Sender (used only with fax number)',
        examples: ['sender@example.com'],
      }),
    ),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({ description: 'API Test Mode Setting', default: false }),
    ),
    cover_page_to: Type.Optional(
      Type.String({
        description: 'Fax cover page recipient information',
        examples: ['Recipient Name'],
      }),
    ),
    cover_page_from: Type.Optional(
      Type.String({ description: 'Fax cover page sender information', examples: ['Sender Name'] }),
    ),
    cover_page_message: Type.Optional(
      Type.String({
        description: 'Fax Cover Page Message',
        examples: ['Please find the attached documents.'],
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Fax Title', examples: ['Fax Title'] })),
  },
  { ref: 'FaxSendRequest' },
)

export type FaxSendRequest = Static<typeof FaxSendRequestSchema>

export const OAuthTokenGenerateRequestSchema = Type.Object(
  {
    client_id: Type.String({ description: 'The client id of the app requesting authorization.' }),
    client_secret: Type.String({ description: 'The secret token of your app.' }),
    code: Type.String({
      description: 'The code passed to your callback when the user granted access.',
    }),
    grant_type: Type.Optional(
      Type.String({
        description: 'When generating a new token use `authorization_code`.',
        default: 'authorization_code',
      }),
    ),
    state: Type.String({ description: 'Same as the state you specified earlier.' }),
  },
  { ref: 'OAuthTokenGenerateRequest' },
)

export type OAuthTokenGenerateRequest = Static<typeof OAuthTokenGenerateRequestSchema>

export const OAuthTokenRefreshRequestSchema = Type.Object(
  {
    grant_type: Type.Optional(
      Type.String({
        description: 'When refreshing an existing token use `refresh_token`.',
        default: 'refresh_token',
      }),
    ),
    refresh_token: Type.String({
      description: 'The token provided when you got the expired access token.',
    }),
    client_id: Type.Optional(
      Type.String({
        description:
          'The client ID for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          'The client secret for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
      }),
    ),
  },
  { ref: 'OAuthTokenRefreshRequest' },
)

export type OAuthTokenRefreshRequest = Static<typeof OAuthTokenRefreshRequestSchema>

export const ReportCreateRequestSchema = Type.Object(
  {
    end_date: Type.String({
      description: 'The (inclusive) end date for the report data in `MM/DD/YYYY` format.',
    }),
    report_type: Type.Array(
      Type.Union([
        Type.Literal('user_activity'),
        Type.Literal('document_status'),
        Type.Literal('sms_activity'),
        Type.Literal('fax_usage'),
      ]),
      {
        minItems: 1,
        maxItems: 2,
        description:
          'The type(s) of the report you are requesting. Allowed values are `user_activity` and `document_status`. User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
      },
    ),
    start_date: Type.String({
      description: 'The (inclusive) start date for the report data in `MM/DD/YYYY` format.',
    }),
  },
  { ref: 'ReportCreateRequest' },
)

export type ReportCreateRequest = Static<typeof ReportCreateRequestSchema>

export const SubBulkSignerListCustomFieldSchema = Type.Object(
  {
    name: Type.String({
      description: "The name of the custom field. Must be the field's `name` or `api_id`.",
    }),
    value: Type.String({ description: 'The value of the custom field.' }),
  },
  { ref: 'SubBulkSignerListCustomField' },
)

export type SubBulkSignerListCustomField = Static<typeof SubBulkSignerListCustomFieldSchema>

export const SubSignatureRequestTemplateSignerSchema = Type.Object(
  {
    role: Type.String({
      description: "Must match an existing role in chosen Template(s). It's case-sensitive.",
    }),
    name: Type.String({ description: 'The name of the signer.' }),
    email_address: Type.String({
      format: 'email',
      description: 'The email address of the signer.',
    }),
    pin: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 12,
        description:
          "The 4- to 12-character access code that will secure this signer's signature page.",
      }),
    ),
    sms_phone_number: Type.Optional(
      Type.String({
        description:
          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
      }),
    ),
    sms_phone_number_type: Type.Optional(
      Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
        description:
          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
      }),
    ),
  },
  { ref: 'SubSignatureRequestTemplateSigner' },
)

export type SubSignatureRequestTemplateSigner = Static<
  typeof SubSignatureRequestTemplateSignerSchema
>

export const SubBulkSignerListSchema = Type.Object(
  {
    custom_fields: Type.Optional(
      Type.Array(SubBulkSignerListCustomFieldSchema, {
        description: 'An array of custom field values.',
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubSignatureRequestTemplateSignerSchema, {
        description:
          'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        maxProperties: 10,
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
  },
  { ref: 'SubBulkSignerList' },
)

export type SubBulkSignerList = Static<typeof SubBulkSignerListSchema>

export const SubCCSchema = Type.Object(
  {
    role: Type.String({
      description:
        'Must match an existing CC role in chosen Template(s). Multiple CC recipients cannot share the same CC role.',
    }),
    email_address: Type.String({
      format: 'email',
      description: 'The email address of the CC recipient.',
    }),
  },
  { ref: 'SubCC' },
)

export type SubCC = Static<typeof SubCCSchema>

export const SubCustomFieldSchema = Type.Object(
  {
    editor: Type.Optional(
      Type.String({
        description:
          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
      }),
    ),
    name: Type.String({
      description:
        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
    }),
    required: Type.Optional(
      Type.Boolean({
        description:
          'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
        default: false,
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
      }),
    ),
  },
  {
    ref: 'SubCustomField',
    description:
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
  },
)

export type SubCustomField = Static<typeof SubCustomFieldSchema>

export const SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema = Type.Object(
  {
    template_ids: Type.Array(Type.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    signer_file: Type.Optional(
      Type.String({
        description:
          "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      }),
    ),
    signer_list: Type.Optional(
      Type.Array(SubBulkSignerListSchema, {
        description:
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: Type.Optional(
      Type.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: Type.String({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        maxProperties: 10,
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestBulkCreateEmbeddedWithTemplateRequest' },
)

export type SignatureRequestBulkCreateEmbeddedWithTemplateRequest = Static<
  typeof SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestBulkSendWithTemplateRequestSchema = Type.Object(
  {
    template_ids: Type.Array(Type.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    signer_file: Type.Optional(
      Type.String({
        description:
          "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      }),
    ),
    signer_list: Type.Optional(
      Type.Array(SubBulkSignerListSchema, {
        description:
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: Type.Optional(
      Type.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        maxProperties: 10,
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestBulkSendWithTemplateRequest' },
)

export type SignatureRequestBulkSendWithTemplateRequest = Static<
  typeof SignatureRequestBulkSendWithTemplateRequestSchema
>

export const SubSignatureRequestSignerSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the signer.' }),
    email_address: Type.String({
      format: 'email',
      description: 'The email address of the signer.',
    }),
    order: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The order the signer is required to sign in.' }),
        Type.Null(),
      ]),
    ),
    pin: Type.Optional(
      Type.String({
        minLength: 4,
        maxLength: 12,
        description:
          "The 4- to 12-character access code that will secure this signer's signature page.",
      }),
    ),
    sms_phone_number: Type.Optional(
      Type.String({
        description:
          "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
      }),
    ),
    sms_phone_number_type: Type.Optional(
      Type.Union([Type.Literal('authentication'), Type.Literal('delivery')], {
        description:
          'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
      }),
    ),
  },
  { ref: 'SubSignatureRequestSigner' },
)

export type SubSignatureRequestSigner = Static<typeof SubSignatureRequestSignerSchema>

export const SubSignatureRequestGroupedSignersSchema = Type.Object(
  {
    group: Type.String({ description: 'The name of the group.' }),
    order: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The order the group is required to sign in. Use this instead of Signer-level `order`.',
        }),
        Type.Null(),
      ]),
    ),
    signers: Type.Array(SubSignatureRequestSignerSchema, {
      description:
        'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
    }),
  },
  { ref: 'SubSignatureRequestGroupedSigners' },
)

export type SubSignatureRequestGroupedSigners = Static<
  typeof SubSignatureRequestGroupedSignersSchema
>

export const SubAttachmentSchema = Type.Object(
  {
    instructions: Type.Optional(
      Type.String({ description: 'The instructions for uploading the attachment.' }),
    ),
    name: Type.String({ description: 'The name of attachment.' }),
    required: Type.Optional(
      Type.Boolean({
        description: 'Determines if the attachment must be uploaded.',
        default: false,
      }),
    ),
    signer_index: Type.Integer({
      description:
        "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
    }),
  },
  { ref: 'SubAttachment' },
)

export type SubAttachment = Static<typeof SubAttachmentSchema>

export const SubFieldOptionsSchema = Type.Object(
  {
    date_format: Type.Union(
      [
        Type.Literal('MM / DD / YYYY'),
        Type.Literal('MM - DD - YYYY'),
        Type.Literal('DD / MM / YYYY'),
        Type.Literal('DD - MM - YYYY'),
        Type.Literal('YYYY / MM / DD'),
        Type.Literal('YYYY - MM - DD'),
      ],
      {
        description:
          'Allows requester to specify the date format (see list of allowed [formats](/api/reference/constants/#date-formats))\n\n**NOTE:** Only available for Premium and higher.',
      },
    ),
  },
  {
    ref: 'SubFieldOptions',
    description: 'This allows the requester to specify field options for a signature request.',
  },
)

export type SubFieldOptions = Static<typeof SubFieldOptionsSchema>

export const SubFormFieldGroupSchema = Type.Object(
  {
    group_id: Type.String({
      description:
        'ID of group. Use this to reference a specific group from the `group` value in `form_fields_per_document`.',
    }),
    group_label: Type.String({ description: 'Name of the group' }),
    requirement: Type.String({
      description:
        'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
    }),
  },
  { ref: 'SubFormFieldGroup' },
)

export type SubFormFieldGroup = Static<typeof SubFormFieldGroupSchema>

export const SubFormFieldRuleTriggerSchema = Type.Object(
  {
    id: Type.String({
      description:
        'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
    }),
    operator: Type.Union(
      [
        Type.Literal('any'),
        Type.Literal('is'),
        Type.Literal('match'),
        Type.Literal('none'),
        Type.Literal('not'),
      ],
      {
        description:
          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
      },
    ),
    value: Type.Optional(
      Type.String({
        description:
          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
      }),
    ),
  },
  { ref: 'SubFormFieldRuleTrigger' },
)

export type SubFormFieldRuleTrigger = Static<typeof SubFormFieldRuleTriggerSchema>

export const SubFormFieldRuleActionSchema = Type.Object(
  {
    field_id: Type.Optional(
      Type.String({
        description:
          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
      }),
    ),
    group_id: Type.Optional(
      Type.String({
        description:
          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
      }),
    ),
    hidden: Type.Boolean({
      description: '`true` to hide the target field when rule is satisfied, otherwise `false`.',
    }),
    type: Type.Union([
      Type.Literal('change-field-visibility'),
      Type.Literal('change-group-visibility'),
    ]),
  },
  { ref: 'SubFormFieldRuleAction' },
)

export type SubFormFieldRuleAction = Static<typeof SubFormFieldRuleActionSchema>

export const SubFormFieldRuleSchema = Type.Object(
  {
    id: Type.String({ description: 'Must be unique across all defined rules.' }),
    trigger_operator: Type.Optional(
      Type.String({
        description: 'Currently only `AND` is supported. Support for `OR` is being worked on.',
        default: 'AND',
      }),
    ),
    triggers: Type.Array(SubFormFieldRuleTriggerSchema, {
      minItems: 1,
      maxItems: 1,
      description:
        'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
    }),
    actions: Type.Array(SubFormFieldRuleActionSchema, {
      minItems: 1,
      description:
        'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
    }),
  },
  { ref: 'SubFormFieldRule' },
)

export type SubFormFieldRule = Static<typeof SubFormFieldRuleSchema>

export const SubFormFieldsPerDocumentBaseSchema = Type.Object(
  {
    document_index: Type.Integer({
      description:
        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
    }),
    api_id: Type.String({
      description:
        'An identifier for the field that is unique across all documents in the request.',
    }),
    height: Type.Integer({ description: 'Size of the field in pixels.' }),
    name: Type.Optional(Type.String({ description: 'Display name for the field.' })),
    page: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
        }),
        Type.Null(),
      ]),
    ),
    required: Type.Boolean({ description: 'Whether this field is required.' }),
    signer: Type.String({
      description:
        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
    }),
    type: Type.String(),
    width: Type.Integer({ description: 'Size of the field in pixels.' }),
    x: Type.Integer({ description: 'Location coordinates of the field in pixels.' }),
    y: Type.Integer({ description: 'Location coordinates of the field in pixels.' }),
  },
  {
    ref: 'SubFormFieldsPerDocumentBase',
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  },
)

export type SubFormFieldsPerDocumentBase = Static<typeof SubFormFieldsPerDocumentBaseSchema>

export const SubSigningOptionsSchema = Type.Object(
  {
    default_type: Type.Union(
      [Type.Literal('draw'), Type.Literal('phone'), Type.Literal('type'), Type.Literal('upload')],
      { description: 'The default type shown (limited to the listed types)' },
    ),
    draw: Type.Optional(
      Type.Boolean({ description: 'Allows drawing the signature', default: false }),
    ),
    phone: Type.Optional(
      Type.Boolean({
        description: 'Allows using a smartphone to email the signature',
        default: false,
      }),
    ),
    type: Type.Optional(
      Type.Boolean({ description: 'Allows typing the signature', default: false }),
    ),
    upload: Type.Optional(
      Type.Boolean({ description: 'Allows uploading the signature', default: false }),
    ),
    force_advanced_signature_details: Type.Optional(
      Type.Boolean({
        description: 'Turning on advanced signature details for the signature request',
        default: false,
      }),
    ),
  },
  {
    ref: 'SubSigningOptions',
    description:
      'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
  },
)

export type SubSigningOptions = Static<typeof SubSigningOptionsSchema>

export const SignatureRequestCreateEmbeddedRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubSignatureRequestSignerSchema, {
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    grouped_signers: Type.Optional(
      Type.Array(SubSignatureRequestGroupedSignersSchema, {
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: Type.Optional(
      Type.Array(Type.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: Type.String({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    field_options: Type.Optional(SubFieldOptionsSchema),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Optional(
      Type.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    use_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    populate_auto_fill_fields: Type.Optional(
      Type.Boolean({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        default: false,
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestCreateEmbeddedRequest' },
)

export type SignatureRequestCreateEmbeddedRequest = Static<
  typeof SignatureRequestCreateEmbeddedRequestSchema
>

export const SignatureRequestCreateEmbeddedWithTemplateRequestSchema = Type.Object(
  {
    template_ids: Type.Array(Type.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: Type.Optional(
      Type.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: Type.String({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      }),
    ),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    populate_auto_fill_fields: Type.Optional(
      Type.Boolean({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        default: false,
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestCreateEmbeddedWithTemplateRequest' },
)

export type SignatureRequestCreateEmbeddedWithTemplateRequest = Static<
  typeof SignatureRequestCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubSignatureRequestSignerSchema, {
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    grouped_signers: Type.Optional(
      Type.Array(SubSignatureRequestGroupedSignersSchema, {
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: Type.Optional(
      Type.Array(Type.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    field_options: Type.Optional(SubFieldOptionsSchema),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Optional(
      Type.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        default: false,
      }),
    ),
    is_eid: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    use_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestEditRequest' },
)

export type SignatureRequestEditRequest = Static<typeof SignatureRequestEditRequestSchema>

export const SignatureRequestEditEmbeddedRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubSignatureRequestSignerSchema, {
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    grouped_signers: Type.Optional(
      Type.Array(SubSignatureRequestGroupedSignersSchema, {
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: Type.Optional(
      Type.Array(Type.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: Type.String({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    field_options: Type.Optional(SubFieldOptionsSchema),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Optional(
      Type.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    use_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    populate_auto_fill_fields: Type.Optional(
      Type.Boolean({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        default: false,
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestEditEmbeddedRequest' },
)

export type SignatureRequestEditEmbeddedRequest = Static<
  typeof SignatureRequestEditEmbeddedRequestSchema
>

export const SignatureRequestEditEmbeddedWithTemplateRequestSchema = Type.Object(
  {
    template_ids: Type.Array(Type.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: Type.Optional(
      Type.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: Type.String({
      description:
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    }),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      }),
    ),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    populate_auto_fill_fields: Type.Optional(
      Type.Boolean({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        default: false,
      }),
    ),
  },
  { ref: 'SignatureRequestEditEmbeddedWithTemplateRequest' },
)

export type SignatureRequestEditEmbeddedWithTemplateRequest = Static<
  typeof SignatureRequestEditEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditWithTemplateRequestSchema = Type.Object(
  {
    template_ids: Type.Array(Type.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: Type.Optional(
      Type.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      }),
    ),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    is_eid: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
  },
  { ref: 'SignatureRequestEditWithTemplateRequest', description: '' },
)

export type SignatureRequestEditWithTemplateRequest = Static<
  typeof SignatureRequestEditWithTemplateRequestSchema
>

export const SignatureRequestRemindRequestSchema = Type.Object(
  {
    email_address: Type.String({
      format: 'email',
      description: 'The email address of the signer to send a reminder to.',
    }),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
      }),
    ),
  },
  { ref: 'SignatureRequestRemindRequest' },
)

export type SignatureRequestRemindRequest = Static<typeof SignatureRequestRemindRequestSchema>

export const SignatureRequestSendRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubSignatureRequestSignerSchema, {
        description:
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    grouped_signers: Type.Optional(
      Type.Array(SubSignatureRequestGroupedSignersSchema, {
        description:
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: Type.Optional(
      Type.Array(Type.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    field_options: Type.Optional(SubFieldOptionsSchema),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Optional(
      Type.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        default: false,
      }),
    ),
    is_eid: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    use_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestSendRequest' },
)

export type SignatureRequestSendRequest = Static<typeof SignatureRequestSendRequestSchema>

export const SignatureRequestSendWithTemplateRequestSchema = Type.Object(
  {
    template_ids: Type.Array(Type.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    }),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    ccs: Type.Optional(
      Type.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      }),
    ),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    is_eid: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signers: Type.Array(SubSignatureRequestTemplateSignerSchema, {
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestSendWithTemplateRequest', description: '' },
)

export type SignatureRequestSendWithTemplateRequest = Static<
  typeof SignatureRequestSendWithTemplateRequestSchema
>

export const SignatureRequestUpdateRequestSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
      }),
    ),
    signature_id: Type.String({ description: 'The signature ID for the recipient.' }),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestUpdateRequest' },
)

export type SignatureRequestUpdateRequest = Static<typeof SignatureRequestUpdateRequestSchema>

export const DataResidencySchema = Type.Union(
  [
    Type.Literal('us'),
    Type.Literal('eu'),
    Type.Literal('au'),
    Type.Literal('jp'),
    Type.Literal('uk'),
    Type.Literal('ca'),
  ],
  { ref: 'DataResidency', description: "Region where the team's documents are stored at rest." },
)

export type DataResidency = Static<typeof DataResidencySchema>

export const SubFormFieldsPerDocumentCheckboxSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'A yes/no checkbox. Use the `SubFormFieldsPerDocumentCheckbox` class.',
          default: 'checkbox',
        }),
      ),
      group: Type.Optional(
        Type.String({
          description: 'String referencing group defined in `form_field_groups` parameter.',
        }),
      ),
      is_checked: Type.Boolean({
        description: '`true` for checking the checkbox field by default, otherwise `false`.',
      }),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentCheckbox',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentCheckbox = Static<typeof SubFormFieldsPerDocumentCheckboxSchema>

export const SubFormFieldsPerDocumentCheckboxMergeSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'A checkbox field that has default value set using pre-filled data. Use the `SubFormFieldsPerDocumentCheckboxMerge` class.',
          default: 'checkbox-merge',
        }),
      ),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentCheckboxMerge',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentCheckboxMerge = Static<
  typeof SubFormFieldsPerDocumentCheckboxMergeSchema
>

export const SubFormFieldsPerDocumentDateSignedSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'A date. Use the `SubFormFieldsPerDocumentDateSigned` class.',
          default: 'date_signed',
        }),
      ),
      font_family: Type.Optional(
        Type.Union(
          [
            Type.Literal('helvetica'),
            Type.Literal('arial'),
            Type.Literal('courier'),
            Type.Literal('calibri'),
            Type.Literal('cambria'),
            Type.Literal('georgia'),
            Type.Literal('times'),
            Type.Literal('trebuchet'),
            Type.Literal('verdana'),
            Type.Literal('roboto'),
            Type.Literal('robotoMono'),
            Type.Literal('notoSans'),
            Type.Literal('notoSerif'),
            Type.Literal('notoCJK-JP-Regular'),
            Type.Literal('notoHebrew-Regular'),
            Type.Literal('notoSanThaiMerged'),
          ],
          { description: 'Font family for the field.' },
        ),
      ),
      font_size: Type.Optional(
        Type.Integer({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentDateSigned',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentDateSigned = Static<
  typeof SubFormFieldsPerDocumentDateSignedSchema
>

export const SubFormFieldsPerDocumentDropdownSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'An input field for dropdowns. Use the `SubFormFieldsPerDocumentDropdown` class.',
          default: 'dropdown',
        }),
      ),
      options: Type.Array(Type.String(), {
        minItems: 1,
        description: 'Array of string values representing dropdown values.',
      }),
      content: Type.Optional(
        Type.String({
          description: 'Selected value in `options` array. Value must exist in array.',
        }),
      ),
      font_family: Type.Optional(
        Type.Union(
          [
            Type.Literal('helvetica'),
            Type.Literal('arial'),
            Type.Literal('courier'),
            Type.Literal('calibri'),
            Type.Literal('cambria'),
            Type.Literal('georgia'),
            Type.Literal('times'),
            Type.Literal('trebuchet'),
            Type.Literal('verdana'),
            Type.Literal('roboto'),
            Type.Literal('robotoMono'),
            Type.Literal('notoSans'),
            Type.Literal('notoSerif'),
            Type.Literal('notoCJK-JP-Regular'),
            Type.Literal('notoHebrew-Regular'),
            Type.Literal('notoSanThaiMerged'),
          ],
          { description: 'Font family for the field.' },
        ),
      ),
      font_size: Type.Optional(
        Type.Integer({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentDropdown',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentDropdown = Static<typeof SubFormFieldsPerDocumentDropdownSchema>

export const SubFormFieldsPerDocumentHyperlinkSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'A hyperlink field. Use the `SubFormFieldsPerDocumentHyperlink` class.',
          default: 'hyperlink',
        }),
      ),
      content: Type.String({ description: 'Link Text.' }),
      content_url: Type.String({ description: 'Link URL.' }),
      font_family: Type.Optional(
        Type.Union(
          [
            Type.Literal('helvetica'),
            Type.Literal('arial'),
            Type.Literal('courier'),
            Type.Literal('calibri'),
            Type.Literal('cambria'),
            Type.Literal('georgia'),
            Type.Literal('times'),
            Type.Literal('trebuchet'),
            Type.Literal('verdana'),
            Type.Literal('roboto'),
            Type.Literal('robotoMono'),
            Type.Literal('notoSans'),
            Type.Literal('notoSerif'),
            Type.Literal('notoCJK-JP-Regular'),
            Type.Literal('notoHebrew-Regular'),
            Type.Literal('notoSanThaiMerged'),
          ],
          { description: 'Font family for the field.' },
        ),
      ),
      font_size: Type.Optional(
        Type.Integer({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentHyperlink',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentHyperlink = Static<
  typeof SubFormFieldsPerDocumentHyperlinkSchema
>

export const SubFormFieldsPerDocumentInitialsSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'An input field for initials. Use the `SubFormFieldsPerDocumentInitials` class.',
          default: 'initials',
        }),
      ),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentInitials',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentInitials = Static<typeof SubFormFieldsPerDocumentInitialsSchema>

export const SubFormFieldsPerDocumentRadioSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'An input field for radios. Use the `SubFormFieldsPerDocumentRadio` class.',
          default: 'radio',
        }),
      ),
      group: Type.String({
        description: 'String referencing group defined in `form_field_groups` parameter.',
      }),
      is_checked: Type.Boolean({
        description:
          '`true` for checking the radio field by default, otherwise `false`. Only one radio field per group can be `true`.',
      }),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentRadio',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentRadio = Static<typeof SubFormFieldsPerDocumentRadioSchema>

export const SubFormFieldsPerDocumentSignatureSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'A signature input field. Use the `SubFormFieldsPerDocumentSignature` class.',
          default: 'signature',
        }),
      ),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentSignature',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentSignature = Static<
  typeof SubFormFieldsPerDocumentSignatureSchema
>

export const SubFormFieldsPerDocumentTextSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'A text input field. Use the `SubFormFieldsPerDocumentText` class.',
          default: 'text',
        }),
      ),
      placeholder: Type.Optional(Type.String({ description: 'Placeholder value for text field.' })),
      auto_fill_type: Type.Optional(
        Type.String({
          description:
            'Auto fill type for populating fields automatically. Check out the list of [auto fill types](/api/reference/constants/#auto-fill-types) to learn more about the possible values.',
        }),
      ),
      link_id: Type.Optional(
        Type.String({
          description:
            'Link two or more text fields. Enter data into one linked text field, which automatically fill all other linked text fields.',
        }),
      ),
      masked: Type.Optional(
        Type.Boolean({
          description:
            'Masks entered data. For more information see [Masking sensitive information](https://faq.hellosign.com/hc/en-us/articles/360040742811-Masking-sensitive-information). `true` for masking the data in a text field, otherwise `false`.',
        }),
      ),
      validation_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('numbers_only'),
            Type.Literal('letters_only'),
            Type.Literal('phone_number'),
            Type.Literal('bank_routing_number'),
            Type.Literal('bank_account_number'),
            Type.Literal('email_address'),
            Type.Literal('zip_code'),
            Type.Literal('social_security_number'),
            Type.Literal('employer_identification_number'),
            Type.Literal('custom_regex'),
          ],
          {
            description:
              'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.\n\n**NOTE:** When using `custom_regex` you are required to pass a second parameter `validation_custom_regex` and you can optionally provide `validation_custom_regex_format_label` for the error message the user will see in case of an invalid value.',
          },
        ),
      ),
      validation_custom_regex: Type.Optional(Type.String()),
      validation_custom_regex_format_label: Type.Optional(Type.String()),
      content: Type.Optional(Type.String({ description: 'Content of a `me_now` text field' })),
      font_family: Type.Optional(
        Type.Union(
          [
            Type.Literal('helvetica'),
            Type.Literal('arial'),
            Type.Literal('courier'),
            Type.Literal('calibri'),
            Type.Literal('cambria'),
            Type.Literal('georgia'),
            Type.Literal('times'),
            Type.Literal('trebuchet'),
            Type.Literal('verdana'),
            Type.Literal('roboto'),
            Type.Literal('robotoMono'),
            Type.Literal('notoSans'),
            Type.Literal('notoSerif'),
            Type.Literal('notoCJK-JP-Regular'),
            Type.Literal('notoHebrew-Regular'),
            Type.Literal('notoSanThaiMerged'),
          ],
          { description: 'Font family for the field.' },
        ),
      ),
      font_size: Type.Optional(
        Type.Integer({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
      options: Type.Unknown(),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentText',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentText = Static<typeof SubFormFieldsPerDocumentTextSchema>

export const SubFormFieldsPerDocumentTextMergeSchema = Type.Intersect(
  [
    SubFormFieldsPerDocumentBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'A text field that has default text set using pre-filled data. Use the `SubFormFieldsPerDocumentTextMerge` class.',
          default: 'text-merge',
        }),
      ),
      font_family: Type.Optional(
        Type.Union(
          [
            Type.Literal('helvetica'),
            Type.Literal('arial'),
            Type.Literal('courier'),
            Type.Literal('calibri'),
            Type.Literal('cambria'),
            Type.Literal('georgia'),
            Type.Literal('times'),
            Type.Literal('trebuchet'),
            Type.Literal('verdana'),
            Type.Literal('roboto'),
            Type.Literal('robotoMono'),
            Type.Literal('notoSans'),
            Type.Literal('notoSerif'),
            Type.Literal('notoCJK-JP-Regular'),
            Type.Literal('notoHebrew-Regular'),
            Type.Literal('notoSanThaiMerged'),
          ],
          { description: 'Font family for the field.' },
        ),
      ),
      font_size: Type.Optional(
        Type.Integer({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          default: 12,
        }),
      ),
    }),
  ],
  {
    ref: 'SubFormFieldsPerDocumentTextMerge',
    description: 'This class extends `SubFormFieldsPerDocumentBase`.',
  },
)

export type SubFormFieldsPerDocumentTextMerge = Static<
  typeof SubFormFieldsPerDocumentTextMergeSchema
>

export const SubFormFieldsPerDocumentTypeEnumSchema = Type.Union(
  [
    Type.Literal('checkbox'),
    Type.Literal('checkbox-merge'),
    Type.Literal('date_signed'),
    Type.Literal('dropdown'),
    Type.Literal('hyperlink'),
    Type.Literal('initials'),
    Type.Literal('signature'),
    Type.Literal('radio'),
    Type.Literal('text'),
    Type.Literal('text-merge'),
  ],
  { ref: 'SubFormFieldsPerDocumentTypeEnum' },
)

export type SubFormFieldsPerDocumentTypeEnum = Static<typeof SubFormFieldsPerDocumentTypeEnumSchema>

export const SubFormFieldsPerDocumentFontEnumSchema = Type.Union(
  [
    Type.Literal('helvetica'),
    Type.Literal('arial'),
    Type.Literal('courier'),
    Type.Literal('calibri'),
    Type.Literal('cambria'),
    Type.Literal('georgia'),
    Type.Literal('times'),
    Type.Literal('trebuchet'),
    Type.Literal('verdana'),
    Type.Literal('roboto'),
    Type.Literal('robotoMono'),
    Type.Literal('notoSans'),
    Type.Literal('notoSerif'),
    Type.Literal('notoCJK-JP-Regular'),
    Type.Literal('notoHebrew-Regular'),
    Type.Literal('notoSanThaiMerged'),
  ],
  { ref: 'SubFormFieldsPerDocumentFontEnum' },
)

export type SubFormFieldsPerDocumentFontEnum = Static<typeof SubFormFieldsPerDocumentFontEnumSchema>

export const NotifyCCRecipientEventSchema = Type.Union(
  [
    Type.Literal('send'),
    Type.Literal('complete'),
    Type.Literal('view'),
    Type.Literal('decline'),
    Type.Literal('delegate'),
  ],
  {
    ref: 'NotifyCCRecipientEvent',
    description: 'An event for which CC recipients can receive notifications.',
  },
)

export type NotifyCCRecipientEvent = Static<typeof NotifyCCRecipientEventSchema>

export const SubUnclaimedDraftSignerSchema = Type.Object(
  {
    email_address: Type.String({
      format: 'email',
      description: 'The email address of the signer.',
    }),
    name: Type.String({ description: 'The name of the signer.' }),
    order: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The order the signer is required to sign in.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SubUnclaimedDraftSigner' },
)

export type SubUnclaimedDraftSigner = Static<typeof SubUnclaimedDraftSignerSchema>

export const SubUnclaimedDraftTemplateSignerSchema = Type.Object(
  {
    role: Type.String({ description: 'Must match an existing role in chosen Template(s).' }),
    name: Type.String({ description: 'The name of the signer filling the role of `role`.' }),
    email_address: Type.String({
      format: 'email',
      description: 'The email address of the signer filling the role of `role`.',
    }),
  },
  { ref: 'SubUnclaimedDraftTemplateSigner' },
)

export type SubUnclaimedDraftTemplateSigner = Static<typeof SubUnclaimedDraftTemplateSignerSchema>

export const SubTemplateRoleSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The role name of the signer that will be displayed when the template is used to create a signature request.',
      }),
    ),
    order: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The order in which this signer role is required to sign.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SubTemplateRole' },
)

export type SubTemplateRole = Static<typeof SubTemplateRoleSchema>

export const TeamSettingLockSchema = Type.Union(
  [Type.Literal('organization_admins'), Type.Literal('team_admins'), Type.Literal('members')],
  {
    ref: 'TeamSettingLock',
    description:
      'Who can change a locked team setting. Every property in `lock` accepts these values. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value.',
  },
)

export type TeamSettingLock = Static<typeof TeamSettingLockSchema>

export const TeamAddMemberRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description:
          '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
      }),
    ),
    email_address: Type.Optional(
      Type.String({
        format: 'email',
        description:
          '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('Member'),
          Type.Literal('Developer'),
          Type.Literal('Team Manager'),
          Type.Literal('Admin'),
        ],
        {
          description:
            'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
        },
      ),
    ),
  },
  { ref: 'TeamAddMemberRequest' },
)

export type TeamAddMemberRequest = Static<typeof TeamAddMemberRequestSchema>

export const TeamCreateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of your Team.', default: 'Untitled Team' }),
    ),
    parent_team_id: Type.Optional(
      Type.String({
        description:
          'Id of an existing team to create this team under. Omit it to create a root team. Creating a subteam requires an organization admin.',
        examples: ['4fea99bfcf2b26bfccf6cea3e127fb8bb74d8d9c'],
      }),
    ),
  },
  { ref: 'TeamCreateRequest' },
)

export type TeamCreateRequest = Static<typeof TeamCreateRequestSchema>

export const TeamRemoveMemberRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description:
          '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nAccount id to remove from your Team.',
      }),
    ),
    email_address: Type.Optional(
      Type.String({
        format: 'email',
        description:
          '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nEmail address of the Account to remove from your Team.',
      }),
    ),
    new_owner_email_address: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The email address of an Account on this Team to receive all documents, templates, and API apps (if applicable) from the removed Account. If not provided, and on an Enterprise plan, this data will remain with the removed Account.\n\n**NOTE:** Only available for Enterprise plans.',
      }),
    ),
    new_team_id: Type.Optional(Type.String({ description: 'Id of the new Team.' })),
    new_role: Type.Optional(
      Type.Union(
        [
          Type.Literal('Member'),
          Type.Literal('Developer'),
          Type.Literal('Team Manager'),
          Type.Literal('Admin'),
        ],
        {
          description:
            'A new role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `new_team_id` is provided.',
        },
      ),
    ),
  },
  { ref: 'TeamRemoveMemberRequest' },
)

export type TeamRemoveMemberRequest = Static<typeof TeamRemoveMemberRequestSchema>

export const TeamSettingsUpdateRequestSchema = Type.Object(
  {
    set: Type.Optional(
      Type.Object(
        {
          company: Type.Optional(
            Type.String({ description: 'Company name associated with this account or team.' }),
          ),
          custom_signing_redirect_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }),
          ),
          custom_signing_redirect_url: Type.Optional(
            Type.String({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }),
          ),
          custom_tagline: Type.Optional(
            Type.String({
              description: 'Company tagline shown with the account or team branding.',
            }),
          ),
          date_format: Type.Optional(DateFormatSchema),
          is_signature_reminders_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }),
          ),
          request_email_from: Type.Optional(
            Type.String({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }),
          ),
          request_email_signature: Type.Optional(
            Type.String({ description: 'Text appended to the end of signature request emails.' }),
          ),
          required_signature_types: Type.Optional(
            Type.Array(RequiredSignatureTypeSchema, {
              uniqueItems: true,
              description: 'Signature creation methods a signer is allowed to use.',
            }),
          ),
          should_enable_tamper_proof: Type.Optional(
            Type.Boolean({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }),
          ),
          should_include_distinct_pdfs: Type.Optional(
            Type.Boolean({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }),
          ),
          should_offer_signer_access_code: Type.Optional(
            Type.Boolean({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }),
          ),
          should_offer_signer_sms_authentication: Type.Optional(
            Type.Boolean({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }),
          ),
          should_remove_document_id: Type.Optional(
            Type.Boolean({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }),
          ),
          data_residency: Type.Optional(DataResidencySchema),
          allow_team_delete_document_for_everyone: Type.Optional(
            Type.Boolean({
              description:
                'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
            }),
          ),
          allow_team_download_csv: Type.Optional(
            Type.Boolean({
              description:
                'Whether the sender, in addition to admins, can download document data as a CSV.',
            }),
          ),
          lock_team_template_creation: Type.Optional(
            Type.Boolean({
              description:
                'When enabled, only admins can create and edit templates and template links.',
            }),
          ),
          lock_team_template_gallery: Type.Optional(
            Type.Boolean({
              description: 'When enabled, only admins can access and use the template gallery.',
            }),
          ),
          self_sign_message: Type.Optional(
            Type.String({
              description:
                'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          self_sign_title: Type.Optional(
            Type.String({
              description:
                'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_message: Type.Optional(
            Type.String({
              description:
                'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_title: Type.Optional(
            Type.String({
              description:
                'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          multifactor_auth_app: Type.Optional(
            Type.Boolean({
              description:
                'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
            }),
          ),
          multifactor_auth_sms: Type.Optional(
            Type.Boolean({
              description:
                'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
            }),
          ),
          qualified_esignature_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether qualified electronic signatures are enabled for the team.',
            }),
          ),
          sms_signature_delivery: Type.Optional(
            Type.Boolean({ description: 'Whether signature requests can be delivered by SMS.' }),
          ),
          nom151_enabled: Type.Optional(
            Type.Boolean({ description: 'Whether NOM-151 compliance is enabled for the team.' }),
          ),
          should_enable_in_person_signing: Type.Optional(
            Type.Boolean({ description: 'Whether in-person signing is enabled for the team.' }),
          ),
          everyone_has_signed_email: Type.Optional(
            Type.String({ description: 'Email address notified when everyone has signed.' }),
          ),
          timezone: Type.Optional(Type.String({ description: "The team's time zone identifier." })),
          notify_cc_recipients_setting: Type.Optional(
            Type.Array(NotifyCCRecipientEventSchema, {
              uniqueItems: true,
              description: 'Events for which CC recipients receive notifications.',
            }),
          ),
        },
        {
          additionalProperties: Type.Any(),
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        },
      ),
    ),
    lock: Type.Optional(
      Type.Object(
        {
          company: Type.Optional(TeamSettingLockSchema),
          custom_signing_redirect_enabled: Type.Optional(TeamSettingLockSchema),
          custom_signing_redirect_url: Type.Optional(TeamSettingLockSchema),
          custom_tagline: Type.Optional(TeamSettingLockSchema),
          date_format: Type.Optional(TeamSettingLockSchema),
          is_signature_reminders_enabled: Type.Optional(TeamSettingLockSchema),
          request_email_from: Type.Optional(TeamSettingLockSchema),
          request_email_signature: Type.Optional(TeamSettingLockSchema),
          required_signature_types: Type.Optional(TeamSettingLockSchema),
          should_enable_tamper_proof: Type.Optional(TeamSettingLockSchema),
          should_include_distinct_pdfs: Type.Optional(TeamSettingLockSchema),
          should_offer_signer_access_code: Type.Optional(TeamSettingLockSchema),
          should_offer_signer_sms_authentication: Type.Optional(TeamSettingLockSchema),
          should_remove_document_id: Type.Optional(TeamSettingLockSchema),
          data_residency: Type.Optional(TeamSettingLockSchema),
          allow_team_delete_document_for_everyone: Type.Optional(TeamSettingLockSchema),
          allow_team_download_csv: Type.Optional(TeamSettingLockSchema),
          lock_team_template_creation: Type.Optional(TeamSettingLockSchema),
          lock_team_template_gallery: Type.Optional(TeamSettingLockSchema),
          self_sign_message: Type.Optional(TeamSettingLockSchema),
          self_sign_title: Type.Optional(TeamSettingLockSchema),
          signature_request_message: Type.Optional(TeamSettingLockSchema),
          signature_request_title: Type.Optional(TeamSettingLockSchema),
          multifactor_auth_app: Type.Optional(TeamSettingLockSchema),
          multifactor_auth_sms: Type.Optional(TeamSettingLockSchema),
          qualified_esignature_enabled: Type.Optional(TeamSettingLockSchema),
          sms_signature_delivery: Type.Optional(TeamSettingLockSchema),
          nom151_enabled: Type.Optional(TeamSettingLockSchema),
          should_enable_in_person_signing: Type.Optional(TeamSettingLockSchema),
          everyone_has_signed_email: Type.Optional(TeamSettingLockSchema),
          timezone: Type.Optional(TeamSettingLockSchema),
          notify_cc_recipients_setting: Type.Optional(TeamSettingLockSchema),
        },
        {
          additionalProperties: TeamSettingLockSchema,
          description:
            'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
        },
      ),
    ),
    unset: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('company'),
          Type.Literal('custom_signing_redirect_enabled'),
          Type.Literal('custom_signing_redirect_url'),
          Type.Literal('custom_tagline'),
          Type.Literal('date_format'),
          Type.Literal('is_signature_reminders_enabled'),
          Type.Literal('request_email_from'),
          Type.Literal('request_email_signature'),
          Type.Literal('required_signature_types'),
          Type.Literal('should_enable_tamper_proof'),
          Type.Literal('should_include_distinct_pdfs'),
          Type.Literal('should_offer_signer_access_code'),
          Type.Literal('should_offer_signer_sms_authentication'),
          Type.Literal('should_remove_document_id'),
          Type.Literal('data_residency'),
          Type.Literal('allow_team_delete_document_for_everyone'),
          Type.Literal('allow_team_download_csv'),
          Type.Literal('lock_team_template_creation'),
          Type.Literal('lock_team_template_gallery'),
          Type.Literal('self_sign_message'),
          Type.Literal('self_sign_title'),
          Type.Literal('signature_request_message'),
          Type.Literal('signature_request_title'),
          Type.Literal('multifactor_auth_app'),
          Type.Literal('multifactor_auth_sms'),
          Type.Literal('qualified_esignature_enabled'),
          Type.Literal('sms_signature_delivery'),
          Type.Literal('nom151_enabled'),
          Type.Literal('should_enable_in_person_signing'),
          Type.Literal('everyone_has_signed_email'),
          Type.Literal('timezone'),
          Type.Literal('notify_cc_recipients_setting'),
        ]),
        {
          description:
            'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
        },
      ),
    ),
  },
  { ref: 'TeamSettingsUpdateRequest', additionalProperties: false, minProperties: 1 },
)

export type TeamSettingsUpdateRequest = Static<typeof TeamSettingsUpdateRequestSchema>

export const TeamUpdateRequestSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of your Team.' })) },
  { ref: 'TeamUpdateRequest' },
)

export type TeamUpdateRequest = Static<typeof TeamUpdateRequestSchema>

export const TemplateAddUserRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description:
          'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
      }),
    ),
    email_address: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
      }),
    ),
    skip_notification: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
        default: false,
      }),
    ),
  },
  { ref: 'TemplateAddUserRequest' },
)

export type TemplateAddUserRequest = Static<typeof TemplateAddUserRequestSchema>

export const TemplateCreateRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The CC roles that must be assigned when using the template to send a signature request',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
      }),
    ),
    field_options: Type.Optional(SubFieldOptionsSchema),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Array(SubFormFieldsPerDocumentBaseSchema, {
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
    merge_fields: Type.Optional(
      Type.Array(SubMergeFieldSchema, {
        description:
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
      }),
    ),
    message: Type.Optional(
      Type.String({ maxLength: 5000, description: 'The default template email message.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    signer_roles: Type.Array(SubTemplateRoleSchema, {
      description:
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    }),
    subject: Type.Optional(
      Type.String({ maxLength: 200, description: 'The template title (alias).' }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title you want to assign to the SignatureRequest.' }),
    ),
    use_preexisting_fields: Type.Optional(
      Type.Boolean({
        description:
          'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
  },
  { ref: 'TemplateCreateRequest' },
)

export type TemplateCreateRequest = Static<typeof TemplateCreateRequestSchema>

export const TemplateCreateEmbeddedDraftRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    allow_ccs: Type.Optional(
      Type.Boolean({
        description:
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
        default: true,
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The CC roles that must be assigned when using the template to send a signature request',
      }),
    ),
    client_id: Type.String({
      description:
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
    }),
    editor_options: Type.Optional(SubEditorOptionsSchema),
    field_options: Type.Optional(SubFieldOptionsSchema),
    force_signer_roles: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the template signer roles.',
        default: false,
      }),
    ),
    force_subject_message: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the template subject and message.',
        default: false,
      }),
    ),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Optional(
      Type.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    merge_fields: Type.Optional(
      Type.Array(SubMergeFieldSchema, {
        description:
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
      }),
    ),
    message: Type.Optional(
      Type.String({ maxLength: 5000, description: 'The default template email message.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    show_preview: Type.Optional(
      Type.Boolean({
        description:
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
        default: false,
      }),
    ),
    show_progress_stepper: Type.Optional(
      Type.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    signer_roles: Type.Optional(
      Type.Array(SubTemplateRoleSchema, {
        description:
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      }),
    ),
    skip_me_now: Type.Optional(
      Type.Boolean({
        description:
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        default: false,
      }),
    ),
    subject: Type.Optional(
      Type.String({ maxLength: 200, description: 'The template title (alias).' }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title you want to assign to the SignatureRequest.' }),
    ),
    use_preexisting_fields: Type.Optional(
      Type.Boolean({
        description:
          'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
  },
  { ref: 'TemplateCreateEmbeddedDraftRequest' },
)

export type TemplateCreateEmbeddedDraftRequest = Static<
  typeof TemplateCreateEmbeddedDraftRequestSchema
>

export const TemplateRemoveUserRequestSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description:
          'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
      }),
    ),
    email_address: Type.Optional(
      Type.String({
        format: 'email',
        description:
          'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
      }),
    ),
  },
  { ref: 'TemplateRemoveUserRequest' },
)

export type TemplateRemoveUserRequest = Static<typeof TemplateRemoveUserRequestSchema>

export const TemplateUpdateFilesRequestSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({ description: "Client id of the app you're using to update this template." }),
    ),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    message: Type.Optional(
      Type.String({ maxLength: 5000, description: 'The new default template email message.' }),
    ),
    subject: Type.Optional(
      Type.String({ maxLength: 100, description: 'The new default template email subject.' }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
  },
  { ref: 'TemplateUpdateFilesRequest' },
)

export type TemplateUpdateFilesRequest = Static<typeof TemplateUpdateFilesRequestSchema>

export const UnclaimedDraftCreateRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: Type.Optional(
      Type.Array(Type.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    field_options: Type.Optional(SubFieldOptionsSchema),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Optional(
      Type.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    show_progress_stepper: Type.Optional(
      Type.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubUnclaimedDraftSignerSchema, {
        description: 'Add Signers to your Unclaimed Draft Signature Request.',
      }),
    ),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    type: Type.Union([Type.Literal('send_document'), Type.Literal('request_signature')], {
      description:
        'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
    }),
    use_preexisting_fields: Type.Optional(
      Type.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    use_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UnclaimedDraftCreateRequest', description: '' },
)

export type UnclaimedDraftCreateRequest = Static<typeof UnclaimedDraftCreateRequestSchema>

export const UnclaimedDraftCreateEmbeddedRequestSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      }),
    ),
    allow_ccs: Type.Optional(
      Type.Boolean({
        description:
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
        default: true,
      }),
    ),
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        default: false,
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SubAttachmentSchema, { description: 'A list describing the attachments' }),
    ),
    cc_email_addresses: Type.Optional(
      Type.Array(Type.String({ format: 'email' }), {
        description: 'The email addresses that should be CCed.',
      }),
    ),
    client_id: Type.String({
      description:
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    }),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      }),
    ),
    editor_options: Type.Optional(SubEditorOptionsSchema),
    field_options: Type.Optional(SubFieldOptionsSchema),
    force_signer_page: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the signers.',
        default: false,
      }),
    ),
    force_subject_message: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the subject and message.',
        default: false,
      }),
    ),
    form_field_groups: Type.Optional(
      Type.Array(SubFormFieldGroupSchema, {
        description:
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      }),
    ),
    form_field_rules: Type.Optional(
      Type.Array(SubFormFieldRuleSchema, {
        description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
      }),
    ),
    form_fields_per_document: Type.Optional(
      Type.Array(SubFormFieldsPerDocumentBaseSchema, {
        description:
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      }),
    ),
    hide_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        default: false,
      }),
    ),
    hold_request: Type.Optional(
      Type.Boolean({
        description:
          'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
        default: false,
      }),
    ),
    is_for_embedded_signing: Type.Optional(
      Type.Boolean({
        description:
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    requester_email_address: Type.String({
      format: 'email',
      description:
        'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
    }),
    requesting_redirect_url: Type.Optional(
      Type.String({
        description:
          'The URL you want signers redirected to after they successfully request a signature.',
      }),
    ),
    show_preview: Type.Optional(
      Type.Boolean({
        description:
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      }),
    ),
    show_progress_stepper: Type.Optional(
      Type.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubUnclaimedDraftSignerSchema, {
        description: 'Add Signers to your Unclaimed Draft Signature Request.',
      }),
    ),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    skip_me_now: Type.Optional(
      Type.Boolean({
        description:
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        default: false,
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('send_document'), Type.Literal('request_signature')], {
        description:
          'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
        default: 'request_signature',
      }),
    ),
    use_preexisting_fields: Type.Optional(
      Type.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    use_text_tags: Type.Optional(
      Type.Boolean({
        description:
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        default: false,
      }),
    ),
    ignore_text_tags_extraction_errors: Type.Optional(
      Type.Boolean({
        description:
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        default: false,
      }),
    ),
    populate_auto_fill_fields: Type.Optional(
      Type.Boolean({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        default: false,
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UnclaimedDraftCreateEmbeddedRequest', description: '' },
)

export type UnclaimedDraftCreateEmbeddedRequest = Static<
  typeof UnclaimedDraftCreateEmbeddedRequestSchema
>

export const UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema = Type.Object(
  {
    allow_decline: Type.Optional(
      Type.Boolean({
        description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    allow_reassign: Type.Optional(
      Type.Boolean({
        description:
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        default: false,
      }),
    ),
    ccs: Type.Optional(
      Type.Array(SubCCSchema, {
        description: 'Add CC email recipients. Required when a CC role exists for the Template.',
      }),
    ),
    client_id: Type.String({
      description:
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    }),
    custom_fields: Type.Optional(
      Type.Array(SubCustomFieldSchema, {
        description:
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      }),
    ),
    editor_options: Type.Optional(SubEditorOptionsSchema),
    field_options: Type.Optional(SubFieldOptionsSchema),
    files: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
      }),
    ),
    file_urls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
      }),
    ),
    force_signer_roles: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the template signer roles.',
        default: false,
      }),
    ),
    force_subject_message: Type.Optional(
      Type.Boolean({
        description: 'Provide users the ability to review/edit the template subject and message.',
        default: false,
      }),
    ),
    hold_request: Type.Optional(
      Type.Boolean({
        description:
          'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
        default: false,
      }),
    ),
    is_for_embedded_signing: Type.Optional(
      Type.Boolean({
        description:
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    message: Type.Optional(
      Type.String({
        maxLength: 5000,
        description: 'The custom message in the email that will be sent to the signers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      }),
    ),
    preview_only: Type.Optional(
      Type.Boolean({
        description:
          "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
        default: false,
      }),
    ),
    requester_email_address: Type.String({
      format: 'email',
      description:
        'The email address of the user that should be designated as the requester of this draft.',
    }),
    requesting_redirect_url: Type.Optional(
      Type.String({
        description:
          'The URL you want signers redirected to after they successfully request a signature.',
      }),
    ),
    show_preview: Type.Optional(
      Type.Boolean({
        description:
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
        default: false,
      }),
    ),
    show_progress_stepper: Type.Optional(
      Type.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    signers: Type.Optional(
      Type.Array(SubUnclaimedDraftTemplateSignerSchema, {
        description: 'Add Signers to your Templated-based Signature Request.',
      }),
    ),
    signing_options: Type.Optional(SubSigningOptionsSchema),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    skip_me_now: Type.Optional(
      Type.Boolean({
        description:
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        default: false,
      }),
    ),
    subject: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The subject in the email that will be sent to the signers.',
      }),
    ),
    template_ids: Type.Array(Type.String(), {
      description:
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
    }),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
    title: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The title you want to assign to the SignatureRequest.',
      }),
    ),
    populate_auto_fill_fields: Type.Optional(
      Type.Boolean({
        description:
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        default: false,
      }),
    ),
    allow_ccs: Type.Optional(
      Type.Boolean({
        description:
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
        default: false,
      }),
    ),
  },
  { ref: 'UnclaimedDraftCreateEmbeddedWithTemplateRequest' },
)

export type UnclaimedDraftCreateEmbeddedWithTemplateRequest = Static<
  typeof UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema
>

export const UnclaimedDraftEditAndResendRequestSchema = Type.Object(
  {
    client_id: Type.String({
      description:
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    }),
    editor_options: Type.Optional(SubEditorOptionsSchema),
    is_for_embedded_signing: Type.Optional(
      Type.Boolean({
        description:
          'The request created from this draft will also be signable in embedded mode if set to `true`.',
      }),
    ),
    requester_email_address: Type.Optional(
      Type.String({
        format: 'email',
        description:
          "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
      }),
    ),
    requesting_redirect_url: Type.Optional(
      Type.String({
        description:
          'The URL you want signers redirected to after they successfully request a signature.',
      }),
    ),
    show_progress_stepper: Type.Optional(
      Type.Boolean({
        description:
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        default: true,
      }),
    ),
    signing_redirect_url: Type.Optional(
      Type.String({
        description: 'The URL you want signers redirected to after they successfully sign.',
      }),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        default: false,
      }),
    ),
  },
  { ref: 'UnclaimedDraftEditAndResendRequest' },
)

export type UnclaimedDraftEditAndResendRequest = Static<
  typeof UnclaimedDraftEditAndResendRequestSchema
>

export const AccountApiKeyResponseSchema = Type.Object(
  {
    api_key_id: Type.String({
      pattern: '^[0-9a-fA-F]{40}$',
      minLength: 40,
      maxLength: 40,
      description: 'The ID of the API key.',
    }),
    account_id: Type.String({ description: 'The ID of the account that owns the API key.' }),
    name: Type.String({ description: 'The name of the API key.' }),
    secret: Type.String({
      minLength: 64,
      maxLength: 64,
      description: 'The API key secret. Returned only when the key is created.',
      readOnly: true,
    }),
    is_primary: Type.Boolean({ description: "Whether this is the account's primary API key." }),
    last_used_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Integer({ description: 'When the API key was created, as a Unix timestamp.' }),
    updated_at: Type.Integer({
      description: 'When the API key was last updated, as a Unix timestamp.',
    }),
  },
  { ref: 'AccountApiKeyResponse' },
)

export type AccountApiKeyResponse = Static<typeof AccountApiKeyResponseSchema>

export const WarningResponseSchema = Type.Object(
  {
    warning_msg: Type.String({ description: 'Warning message' }),
    warning_name: Type.String({ description: 'Warning name' }),
  },
  { ref: 'WarningResponse', description: 'A list of warnings.' },
)

export type WarningResponse = Static<typeof WarningResponseSchema>

export const AccountApiKeyCreateResponseSchema = Type.Object(
  {
    api_key: AccountApiKeyResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'AccountApiKeyCreateResponse' },
)

export type AccountApiKeyCreateResponse = Static<typeof AccountApiKeyCreateResponseSchema>

export const AccountApiKeySummaryResponseSchema = Type.Object(
  {
    api_key_id: Type.String({
      pattern: '^[0-9a-fA-F]{40}$',
      minLength: 40,
      maxLength: 40,
      description: 'The ID of the API key.',
    }),
    account_id: Type.String({ description: 'The ID of the account that owns the API key.' }),
    name: Type.Union([Type.String({ description: 'The name of the API key.' }), Type.Null()]),
    is_primary: Type.Boolean({ description: "Whether this is the account's primary API key." }),
    last_used_at: Type.Union([
      Type.Integer({
        description:
          'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
      }),
      Type.Null(),
    ]),
    created_at: Type.Integer({ description: 'When the API key was created, as a Unix timestamp.' }),
    updated_at: Type.Integer({
      description: 'When the API key was last updated, as a Unix timestamp.',
    }),
  },
  { ref: 'AccountApiKeySummaryResponse' },
)

export type AccountApiKeySummaryResponse = Static<typeof AccountApiKeySummaryResponseSchema>

export const AccountApiKeyGetResponseSchema = Type.Object(
  {
    api_key: AccountApiKeySummaryResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'AccountApiKeyGetResponse' },
)

export type AccountApiKeyGetResponse = Static<typeof AccountApiKeyGetResponseSchema>

export const AccountApiKeyListResponseSchema = Type.Object(
  {
    api_keys: Type.Array(AccountApiKeySummaryResponseSchema, {
      description: 'The API keys on the account.',
    }),
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'AccountApiKeyListResponse' },
)

export type AccountApiKeyListResponse = Static<typeof AccountApiKeyListResponseSchema>

export const AccountResponseQuotasSchema = Type.Object(
  {
    api_signature_requests_left: Type.Optional(
      Type.Union([Type.Integer({ description: 'API signature requests remaining.' }), Type.Null()]),
    ),
    documents_left: Type.Optional(
      Type.Union([Type.Integer({ description: 'Signature requests remaining.' }), Type.Null()]),
    ),
    templates_total: Type.Optional(
      Type.Union([Type.Integer({ description: 'Total API templates allowed.' }), Type.Null()]),
    ),
    templates_left: Type.Optional(
      Type.Union([Type.Integer({ description: 'API templates remaining.' }), Type.Null()]),
    ),
    sms_verifications_left: Type.Optional(
      Type.Union([Type.Integer({ description: 'SMS verifications remaining.' }), Type.Null()]),
    ),
    num_fax_pages_left: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of fax pages left' }), Type.Null()]),
    ),
  },
  { ref: 'AccountResponseQuotas', description: 'Details concerning remaining monthly quotas.' },
)

export type AccountResponseQuotas = Static<typeof AccountResponseQuotasSchema>

export const AccountResponseUsageSchema = Type.Object(
  {
    fax_pages_sent: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of fax pages sent' }), Type.Null()]),
    ),
  },
  { ref: 'AccountResponseUsage', description: 'Details concerning monthly usage' },
)

export type AccountResponseUsage = Static<typeof AccountResponseUsageSchema>

export const AccountResponseSettingsSchema = Type.Object(
  {
    signer_access_codes: Type.Optional(
      Type.Boolean({
        description:
          'Returns `true` if _Custom access codes_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      }),
    ),
    sms_delivery: Type.Optional(
      Type.Boolean({
        description:
          'Returns `true` if _Text message_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      }),
    ),
    sms_authentication: Type.Optional(
      Type.Boolean({
        description:
          'Returns `true` if _Signer authentication_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
      }),
    ),
  },
  { ref: 'AccountResponseSettings', description: 'Subset of configured settings' },
)

export type AccountResponseSettings = Static<typeof AccountResponseSettingsSchema>

export const AccountResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ description: 'The ID of the Account' })),
    email_address: Type.Optional(
      Type.String({ description: 'The email address associated with the Account.' }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description:
          'Returns `true` if the user has been locked out of their account by a team admin.',
      }),
    ),
    is_paid_hs: Type.Optional(
      Type.Boolean({ description: 'Returns `true` if the user has a paid Dropbox Sign account.' }),
    ),
    is_paid_hf: Type.Optional(
      Type.Boolean({ description: 'Returns `true` if the user has a paid HelloFax account.' }),
    ),
    quotas: Type.Optional(AccountResponseQuotasSchema),
    callback_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'The URL that Dropbox Sign events will `POST` to.' }),
        Type.Null(),
      ]),
    ),
    role_code: Type.Optional(
      Type.Union([Type.String({ description: 'The membership role for the team.' }), Type.Null()]),
    ),
    team_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The id of the team account belongs to.' }),
        Type.Null(),
      ]),
    ),
    locale: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
        }),
        Type.Null(),
      ]),
    ),
    usage: Type.Optional(AccountResponseUsageSchema),
    settings: Type.Optional(AccountResponseSettingsSchema),
  },
  { ref: 'AccountResponse' },
)

export type AccountResponse = Static<typeof AccountResponseSchema>

export const OAuthTokenResponseSchema = Type.Object(
  {
    access_token: Type.Optional(Type.String()),
    token_type: Type.Optional(Type.String()),
    refresh_token: Type.Optional(Type.String()),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'Number of seconds until the `access_token` expires. Uses epoch time.',
      }),
    ),
    state: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'OAuthTokenResponse' },
)

export type OAuthTokenResponse = Static<typeof OAuthTokenResponseSchema>

export const AccountCreateResponseSchema = Type.Object(
  {
    account: AccountResponseSchema,
    oauth_data: Type.Optional(OAuthTokenResponseSchema),
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'AccountCreateResponse' },
)

export type AccountCreateResponse = Static<typeof AccountCreateResponseSchema>

export const AccountGetResponseSchema = Type.Object(
  {
    account: AccountResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'AccountGetResponse' },
)

export type AccountGetResponse = Static<typeof AccountGetResponseSchema>

export const SettingLockResponseSchema = Type.Object(
  {
    mode: TeamSettingLockSchema,
    source: Type.Union([
      Type.Literal('team'),
      Type.Literal('parent_team'),
      Type.Literal('default'),
    ]),
  },
  { ref: 'SettingLockResponse' },
)

export type SettingLockResponse = Static<typeof SettingLockResponseSchema>

export const SettingResponseSchema = Type.Object(
  {
    value: Type.Union([
      Type.Any({
        description: 'Current value of the setting. Null when the setting has no value.',
      }),
      Type.Null(),
    ]),
    is_inherited: Type.Boolean(),
    source: Type.Union([
      Type.Literal('account'),
      Type.Literal('team'),
      Type.Literal('parent_team'),
      Type.Literal('default'),
    ]),
    type: Type.Union([
      Type.Literal('boolean'),
      Type.Literal('integer'),
      Type.Literal('string'),
      Type.Literal('array'),
    ]),
    writable: Type.Boolean(),
    lock: SettingLockResponseSchema,
  },
  { ref: 'SettingResponse' },
)

export type SettingResponse = Static<typeof SettingResponseSchema>

export const AccountSettingsResponseSettingsSchema = Type.Object(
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
  { ref: 'AccountSettingsResponseSettings', additionalProperties: false },
)

export type AccountSettingsResponseSettings = Static<typeof AccountSettingsResponseSettingsSchema>

export const AccountSettingsResponseSchema = Type.Object(
  {
    account_id: Type.String(),
    settings: AccountSettingsResponseSettingsSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'AccountSettingsResponse' },
)

export type AccountSettingsResponse = Static<typeof AccountSettingsResponseSchema>

export const AccountVerifyResponseAccountSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.String({ description: 'The email address associated with the Account.' }),
    ),
  },
  { ref: 'AccountVerifyResponseAccount' },
)

export type AccountVerifyResponseAccount = Static<typeof AccountVerifyResponseAccountSchema>

export const AccountVerifyResponseSchema = Type.Object(
  {
    account: Type.Optional(AccountVerifyResponseAccountSchema),
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'AccountVerifyResponse' },
)

export type AccountVerifyResponse = Static<typeof AccountVerifyResponseSchema>

export const ApiAppResponseOAuthSchema = Type.Union([
  Type.Object(
    {
      callback_url: Type.Optional(Type.String({ description: "The app's OAuth callback URL." })),
      secret: Type.Optional(
        Type.Union([
          Type.String({
            description: "The app's OAuth secret, or null if the app does not belong to user.",
          }),
          Type.Null(),
        ]),
      ),
      scopes: Type.Optional(
        Type.Array(Type.String(), { description: 'Array of OAuth scopes used by the app.' }),
      ),
      charges_users: Type.Optional(
        Type.Boolean({
          description:
            'Boolean indicating whether the app owner or the account granting permission is billed for OAuth requests.',
        }),
      ),
    },
    {
      ref: 'ApiAppResponseOAuth',
      description:
        "An object describing the app's OAuth properties, or null if OAuth is not configured for the app.",
    },
  ),
  Type.Null(),
])

export type ApiAppResponseOAuth = Static<typeof ApiAppResponseOAuthSchema>

export const ApiAppResponseOptionsSchema = Type.Union([
  Type.Object(
    {
      can_insert_everywhere: Type.Optional(
        Type.Boolean({
          description:
            'Boolean denoting if signers can "Insert Everywhere" in one click while signing a document',
        }),
      ),
    },
    {
      ref: 'ApiAppResponseOptions',
      description: 'An object with options that override account settings.',
    },
  ),
  Type.Null(),
])

export type ApiAppResponseOptions = Static<typeof ApiAppResponseOptionsSchema>

export const ApiAppResponseOwnerAccountSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ description: "The owner account's ID" })),
    email_address: Type.Optional(Type.String({ description: "The owner account's email address" })),
  },
  { ref: 'ApiAppResponseOwnerAccount', description: "An object describing the app's owner" },
)

export type ApiAppResponseOwnerAccount = Static<typeof ApiAppResponseOwnerAccountSchema>

export const ApiAppResponseWhiteLabelingOptionsSchema = Type.Union([
  Type.Object(
    {
      header_background_color: Type.Optional(Type.String()),
      legal_version: Type.Optional(Type.String()),
      link_color: Type.Optional(Type.String()),
      page_background_color: Type.Optional(Type.String()),
      primary_button_color: Type.Optional(Type.String()),
      primary_button_color_hover: Type.Optional(Type.String()),
      primary_button_text_color: Type.Optional(Type.String()),
      primary_button_text_color_hover: Type.Optional(Type.String()),
      secondary_button_color: Type.Optional(Type.String()),
      secondary_button_color_hover: Type.Optional(Type.String()),
      secondary_button_text_color: Type.Optional(Type.String()),
      secondary_button_text_color_hover: Type.Optional(Type.String()),
      text_color1: Type.Optional(Type.String()),
      text_color2: Type.Optional(Type.String()),
    },
    {
      ref: 'ApiAppResponseWhiteLabelingOptions',
      description: "An object with options to customize the app's signer page",
    },
  ),
  Type.Null(),
])

export type ApiAppResponseWhiteLabelingOptions = Static<
  typeof ApiAppResponseWhiteLabelingOptionsSchema
>

export const ApiAppResponseSchema = Type.Object(
  {
    callback_url: Type.Optional(
      Type.Union([
        Type.String({ description: "The app's callback URL (for events)" }),
        Type.Null(),
      ]),
    ),
    client_id: Type.Optional(Type.String({ description: "The app's client id" })),
    created_at: Type.Optional(Type.Integer({ description: 'The time that the app was created' })),
    domains: Type.Optional(
      Type.Array(Type.String(), { description: 'The domain name(s) associated with the app' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the app' })),
    is_approved: Type.Optional(
      Type.Boolean({ description: 'Boolean to indicate if the app has been approved' }),
    ),
    oauth: Type.Optional(ApiAppResponseOAuthSchema),
    options: Type.Optional(ApiAppResponseOptionsSchema),
    owner_account: Type.Optional(ApiAppResponseOwnerAccountSchema),
    white_labeling_options: Type.Optional(ApiAppResponseWhiteLabelingOptionsSchema),
  },
  { ref: 'ApiAppResponse', description: 'Contains information about an API App.' },
)

export type ApiAppResponse = Static<typeof ApiAppResponseSchema>

export const ApiAppGetResponseSchema = Type.Object(
  {
    api_app: ApiAppResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'ApiAppGetResponse' },
)

export type ApiAppGetResponse = Static<typeof ApiAppGetResponseSchema>

export const ListInfoResponseSchema = Type.Object(
  {
    num_pages: Type.Optional(Type.Integer({ description: 'Total number of pages available.' })),
    num_results: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Total number of objects available.' }),
        Type.Null(),
      ]),
    ),
    page: Type.Optional(Type.Integer({ description: 'Number of the page being returned.' })),
    page_size: Type.Optional(Type.Integer({ description: 'Objects returned per page.' })),
  },
  {
    ref: 'ListInfoResponse',
    description: 'Contains pagination information about the data returned.',
  },
)

export type ListInfoResponse = Static<typeof ListInfoResponseSchema>

export const ApiAppListResponseSchema = Type.Object(
  {
    api_apps: Type.Array(ApiAppResponseSchema, {
      description: 'Contains information about API Apps.',
    }),
    list_info: ListInfoResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'ApiAppListResponse' },
)

export type ApiAppListResponse = Static<typeof ApiAppListResponseSchema>

export const BulkSendJobResponseSchema = Type.Object(
  {
    bulk_send_job_id: Type.Optional(
      Type.Union([Type.String({ description: 'The id of the BulkSendJob.' }), Type.Null()]),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total amount of Signature Requests queued for sending.' }),
    ),
    is_creator: Type.Optional(
      Type.Boolean({
        description:
          "True if you are the owner of this BulkSendJob, false if it's been shared with you by a team member.",
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Time that the BulkSendJob was created.' }),
    ),
  },
  {
    ref: 'BulkSendJobResponse',
    description:
      'Contains information about the BulkSendJob such as when it was created and how many signature requests are queued.',
  },
)

export type BulkSendJobResponse = Static<typeof BulkSendJobResponseSchema>

export const SignatureRequestResponseCustomFieldBaseSchema = Type.Object(
  {
    type: Type.String({
      description:
        "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
    }),
    name: Type.String({ description: 'The name of the Custom Field.' }),
    required: Type.Optional(
      Type.Boolean({ description: 'A boolean value denoting if this field is required.' }),
    ),
    api_id: Type.Optional(Type.String({ description: 'The unique ID for this field.' })),
    editor: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the Role that is able to edit this field.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SignatureRequestResponseCustomFieldBase',
    description:
      'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
  },
)

export type SignatureRequestResponseCustomFieldBase = Static<
  typeof SignatureRequestResponseCustomFieldBaseSchema
>

export const SignatureRequestResponseAttachmentSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique ID for this attachment.' }),
    signer: Type.String({ description: 'The Signer this attachment is assigned to.' }),
    name: Type.String({ description: 'The name of this attachment.' }),
    required: Type.Boolean({
      description: 'A boolean value denoting if this attachment is required.',
    }),
    instructions: Type.Optional(
      Type.Union([Type.String({ description: 'Instructions for Signer.' }), Type.Null()]),
    ),
    uploaded_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Timestamp when attachment was uploaded by Signer.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SignatureRequestResponseAttachment', description: 'Signer attachments.' },
)

export type SignatureRequestResponseAttachment = Static<
  typeof SignatureRequestResponseAttachmentSchema
>

export const SignatureRequestResponseDataBaseSchema = Type.Object(
  {
    api_id: Type.Optional(Type.String({ description: 'The unique ID for this field.' })),
    signature_id: Type.Optional(
      Type.String({ description: 'The ID of the signature to which this response is linked.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the form field.' })),
    required: Type.Optional(
      Type.Boolean({ description: 'A boolean value denoting if this field is required.' }),
    ),
    type: Type.Optional(Type.String()),
  },
  {
    ref: 'SignatureRequestResponseDataBase',
    description:
      'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
  },
)

export type SignatureRequestResponseDataBase = Static<typeof SignatureRequestResponseDataBaseSchema>

export const SignatureRequestResponseSignaturesSchema = Type.Object(
  {
    signature_id: Type.Optional(Type.String({ description: 'Signature identifier.' })),
    signer_group_guid: Type.Optional(
      Type.Union([Type.String({ description: 'Signer Group GUID' }), Type.Null()]),
    ),
    signer_email_address: Type.Optional(
      Type.String({ description: 'The email address of the signer.' }),
    ),
    signer_name: Type.Optional(
      Type.Union([Type.String({ description: 'The name of the signer.' }), Type.Null()]),
    ),
    signer_role: Type.Optional(
      Type.Union([Type.String({ description: 'The role of the signer.' }), Type.Null()]),
    ),
    order: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'If signer order is assigned this is the 0-based index for this signer.',
        }),
        Type.Null(),
      ]),
    ),
    status_code: Type.Optional(
      Type.String({
        description:
          'The current status of the signature. eg: awaiting_signature, signed, declined.',
      }),
    ),
    decline_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reason provided by the signer for declining the request.',
        }),
        Type.Null(),
      ]),
    ),
    signed_at: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Time that the document was signed or null.' }),
        Type.Null(),
      ]),
    ),
    last_viewed_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The time that the document was last viewed by this signer or null.',
        }),
        Type.Null(),
      ]),
    ),
    last_reminded_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The time the last reminder email was sent to the signer or null.',
        }),
        Type.Null(),
      ]),
    ),
    has_pin: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate whether this signature requires a PIN to access.',
      }),
    ),
    has_sms_auth: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Boolean to indicate whether this signature has SMS authentication enabled.',
        }),
        Type.Null(),
      ]),
    ),
    has_sms_delivery: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Boolean to indicate whether this signature has SMS delivery enabled.',
        }),
        Type.Null(),
      ]),
    ),
    sms_phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The SMS phone number used for authentication or signature request delivery.',
        }),
        Type.Null(),
      ]),
    ),
    reassigned_by: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Email address of original signer who reassigned to this signer.',
        }),
        Type.Null(),
      ]),
    ),
    reassignment_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Reason provided by original signer who reassigned to this signer.',
        }),
        Type.Null(),
      ]),
    ),
    reassigned_from: Type.Optional(
      Type.Union([Type.String({ description: 'Previous signature identifier.' }), Type.Null()]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message pertaining to this signer, or null.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SignatureRequestResponseSignatures',
    description: 'An array of signature objects, 1 for each signer.',
  },
)

export type SignatureRequestResponseSignatures = Static<
  typeof SignatureRequestResponseSignaturesSchema
>

export const SignatureRequestResponseSchema = Type.Object(
  {
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test signature request. Test requests have no legal value. Defaults to `false`.',
        default: false,
      }),
    ),
    signature_request_id: Type.Optional(
      Type.String({ description: 'The id of the SignatureRequest.' }),
    ),
    requester_email_address: Type.Optional(
      Type.Union([
        Type.String({ description: 'The email address of the initiator of the SignatureRequest.' }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title the specified Account uses for the SignatureRequest.',
      }),
    ),
    original_title: Type.Optional(Type.String({ description: 'Default Label for account.' })),
    subject: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The subject in the email that was initially sent to the signers.',
        }),
        Type.Null(),
      ]),
    ),
    message: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The custom message in the email that was initially sent to the signers.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'The metadata attached to the signature request.',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Time the signature request was created.' }),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time when the signature request will expire unsigned signatures. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        }),
        Type.Null(),
      ]),
    ),
    is_complete: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the SignatureRequest has been fully executed by all signers.',
      }),
    ),
    is_declined: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the SignatureRequest has been declined by a signer.',
      }),
    ),
    has_error: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not an error occurred (either during the creation of the SignatureRequest or during one of the signings).',
      }),
    ),
    files_url: Type.Optional(
      Type.String({
        description: "The URL where a copy of the request's documents can be downloaded.",
      }),
    ),
    signing_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL where a signer, after authenticating, can sign the documents. This should only be used by users with existing Dropbox Sign accounts as they will be required to log in before signing.',
        }),
        Type.Null(),
      ]),
    ),
    details_url: Type.Optional(
      Type.String({
        description:
          'The URL where the requester and the signers can view the current status of the SignatureRequest.',
      }),
    ),
    cc_email_addresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of email addresses that were CCed on the SignatureRequest. They will receive a copy of the final PDF once all the signers have signed.',
      }),
    ),
    signing_redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL you want the signer redirected to after they successfully sign.',
        }),
        Type.Null(),
      ]),
    ),
    final_copy_uri: Type.Optional(
      Type.Union([
        Type.String({ description: 'The path where the completed document can be downloaded' }),
        Type.Null(),
      ]),
    ),
    template_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Templates IDs used in this SignatureRequest (if any).',
        }),
        Type.Null(),
      ]),
    ),
    custom_fields: Type.Optional(
      Type.Union([
        Type.Array(SignatureRequestResponseCustomFieldBaseSchema, {
          description:
            'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
        }),
        Type.Null(),
      ]),
    ),
    attachments: Type.Optional(
      Type.Union([
        Type.Array(SignatureRequestResponseAttachmentSchema, {
          description: 'Signer attachments.',
        }),
        Type.Null(),
      ]),
    ),
    response_data: Type.Optional(
      Type.Union([
        Type.Array(SignatureRequestResponseDataBaseSchema, {
          description:
            'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
        }),
        Type.Null(),
      ]),
    ),
    signatures: Type.Optional(
      Type.Array(SignatureRequestResponseSignaturesSchema, {
        description: 'An array of signature objects, 1 for each signer.',
      }),
    ),
    bulk_send_job_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the Bulk Send job which sent the signature request, if applicable.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SignatureRequestResponse',
    description: 'Contains information about a signature request.',
  },
)

export type SignatureRequestResponse = Static<typeof SignatureRequestResponseSchema>

export const BulkSendJobGetResponseSignatureRequestsSchema = Type.Intersect(
  [
    SignatureRequestResponseSchema,
    Type.Object({
      bulk_send_job_id: Type.Optional(Type.String({ description: 'The id of the BulkSendJob.' })),
      metadata: Type.Optional(
        Type.Record(Type.String(), Type.Any(), {
          description: 'The metadata attached to the signature request.',
        }),
      ),
    }),
  ],
  { ref: 'BulkSendJobGetResponseSignatureRequests' },
)

export type BulkSendJobGetResponseSignatureRequests = Static<
  typeof BulkSendJobGetResponseSignatureRequestsSchema
>

export const BulkSendJobGetResponseSchema = Type.Object(
  {
    bulk_send_job: BulkSendJobResponseSchema,
    list_info: ListInfoResponseSchema,
    signature_requests: Type.Array(BulkSendJobGetResponseSignatureRequestsSchema, {
      description: 'Contains information about the Signature Requests sent in bulk.',
    }),
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'BulkSendJobGetResponse' },
)

export type BulkSendJobGetResponse = Static<typeof BulkSendJobGetResponseSchema>

export const BulkSendJobListResponseSchema = Type.Object(
  {
    bulk_send_jobs: Type.Array(BulkSendJobResponseSchema, {
      description: 'Contains a list of BulkSendJobs that the API caller has access to.',
    }),
    list_info: ListInfoResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'BulkSendJobListResponse' },
)

export type BulkSendJobListResponse = Static<typeof BulkSendJobListResponseSchema>

export const BulkSendJobSendResponseSchema = Type.Object(
  {
    bulk_send_job: BulkSendJobResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'BulkSendJobSendResponse' },
)

export type BulkSendJobSendResponse = Static<typeof BulkSendJobSendResponseSchema>

export const ErrorResponseErrorSchema = Type.Object(
  {
    error_msg: Type.String({ description: 'Message describing an error.' }),
    error_path: Type.Optional(Type.String({ description: 'Path at which an error occurred.' })),
    error_name: Type.String({
      description:
        'Name of the error. See the `x-error-codes` catalog in openapi file for a complete list of possible error codes with detailed information including HTTP status codes, causes, remediation steps, and retry guidance.',
    }),
  },
  { ref: 'ErrorResponseError', description: 'Contains information about an error that occurred.' },
)

export type ErrorResponseError = Static<typeof ErrorResponseErrorSchema>

export const DocumentFieldDetectionResponseDetectionResultSchema = Type.Object(
  {
    document_hash: Type.String({
      minLength: 64,
      maxLength: 64,
      description: 'The SHA-256 hash of the analyzed document.',
    }),
    detection_mode: Type.Union(
      [
        Type.String({ pattern: '^annotations$', examples: ['annotations'] }),
        Type.String({ pattern: '^text_tags$', examples: ['text_tags'] }),
      ],
      {
        description:
          'The field detection method used to analyze the document: `annotations` or `text_tags`.',
      },
    ),
    page_count: Type.Integer({
      minimum: 0,
      description: 'The total number of pages in the document.',
    }),
    pages_analyzed: Type.String({
      description:
        'The zero-based page indexes analyzed, represented by the requested `page_range`, or `all` when every page was analyzed.',
      examples: ['all'],
    }),
    detected_at: Type.Integer({
      description: 'The Unix timestamp when the field detection result was generated.',
    }),
    form_fields_per_document: Type.Array(SubFormFieldsPerDocumentBaseSchema, {
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
    form_field_groups: Type.Array(SubFormFieldGroupSchema, {
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
    warnings: Type.Array(WarningResponseSchema, {
      description: 'Non-fatal issues encountered during field detection.',
    }),
    errors: Type.Array(ErrorResponseErrorSchema, {
      description:
        'Errors encountered during field detection. Successfully detected fields may still be included in the response.',
    }),
    suggestions: Type.Array(Type.String(), {
      description: 'Suggestions for improving the field detection results.',
    }),
  },
  { ref: 'DocumentFieldDetectionResponseDetectionResult' },
)

export type DocumentFieldDetectionResponseDetectionResult = Static<
  typeof DocumentFieldDetectionResponseDetectionResultSchema
>

export const DocumentFieldDetectionResponseSchema = Type.Object(
  {
    detection_result: DocumentFieldDetectionResponseDetectionResultSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'DocumentFieldDetectionResponse' },
)

export type DocumentFieldDetectionResponse = Static<typeof DocumentFieldDetectionResponseSchema>

export const EmbeddedEditUrlResponseEmbeddedSchema = Type.Object(
  {
    edit_url: Type.Optional(
      Type.String({ description: 'A template url that can be opened in an iFrame.' }),
    ),
    expires_at: Type.Optional(
      Type.Integer({
        description: 'The specific time that the the `edit_url` link expires, in epoch.',
      }),
    ),
  },
  { ref: 'EmbeddedEditUrlResponseEmbedded', description: 'An embedded template object.' },
)

export type EmbeddedEditUrlResponseEmbedded = Static<typeof EmbeddedEditUrlResponseEmbeddedSchema>

export const EmbeddedEditUrlResponseSchema = Type.Object(
  {
    embedded: EmbeddedEditUrlResponseEmbeddedSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'EmbeddedEditUrlResponse' },
)

export type EmbeddedEditUrlResponse = Static<typeof EmbeddedEditUrlResponseSchema>

export const EmbeddedSignUrlResponseEmbeddedSchema = Type.Object(
  {
    sign_url: Type.Optional(
      Type.String({ description: 'A signature url that can be opened in an iFrame.' }),
    ),
    expires_at: Type.Optional(
      Type.Integer({
        description: 'The specific time that the the `sign_url` link expires, in epoch.',
      }),
    ),
  },
  {
    ref: 'EmbeddedSignUrlResponseEmbedded',
    description: 'An object that contains necessary information to set up embedded signing.',
  },
)

export type EmbeddedSignUrlResponseEmbedded = Static<typeof EmbeddedSignUrlResponseEmbeddedSchema>

export const EmbeddedSignUrlResponseSchema = Type.Object(
  {
    embedded: EmbeddedSignUrlResponseEmbeddedSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'EmbeddedSignUrlResponse' },
)

export type EmbeddedSignUrlResponse = Static<typeof EmbeddedSignUrlResponseSchema>

export const ErrorResponseSchema = Type.Object(
  { error: ErrorResponseErrorSchema },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const FaxResponseTransmissionSchema = Type.Object(
  {
    recipient: Type.String({ description: 'Fax Transmission Recipient' }),
    status_code: Type.Union(
      [
        Type.Literal('success'),
        Type.Literal('transmitting'),
        Type.Literal('error_could_not_fax'),
        Type.Literal('error_unknown'),
        Type.Literal('error_busy'),
        Type.Literal('error_no_answer'),
        Type.Literal('error_disconnected'),
        Type.Literal('error_bad_destination'),
      ],
      { description: 'Fax Transmission Status Code' },
    ),
    sent_at: Type.Optional(Type.Integer({ description: 'Fax Transmission Sent Timestamp' })),
  },
  { ref: 'FaxResponseTransmission' },
)

export type FaxResponseTransmission = Static<typeof FaxResponseTransmissionSchema>

export const FaxResponseSchema = Type.Object(
  {
    fax_id: Type.String({ description: 'Fax ID' }),
    title: Type.String({ description: 'Fax Title' }),
    original_title: Type.String({ description: 'Fax Original Title' }),
    subject: Type.Optional(Type.Union([Type.String({ description: 'Fax Subject' }), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String({ description: 'Fax Message' }), Type.Null()])),
    metadata: Type.Record(Type.String(), Type.Any(), { description: 'Fax Metadata' }),
    created_at: Type.Integer({ description: 'Fax Created At Timestamp' }),
    sender: Type.String({ description: 'Fax Sender Email' }),
    files_url: Type.String({ description: 'Fax Files URL' }),
    final_copy_uri: Type.Optional(
      Type.Union([
        Type.String({ description: 'The path where the completed document can be downloaded' }),
        Type.Null(),
      ]),
    ),
    transmissions: Type.Array(FaxResponseTransmissionSchema, {
      description: 'Fax Transmissions List',
    }),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test fax. Test faxes are not delivered to the recipient. Defaults to `false`.',
        default: false,
      }),
    ),
  },
  { ref: 'FaxResponse' },
)

export type FaxResponse = Static<typeof FaxResponseSchema>

export const FaxGetResponseSchema = Type.Object(
  {
    fax: FaxResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'FaxGetResponse' },
)

export type FaxGetResponse = Static<typeof FaxGetResponseSchema>

export const FaxLineResponseFaxLineSchema = Type.Object(
  {
    number: Type.Optional(Type.String({ description: 'Number' })),
    created_at: Type.Optional(Type.Integer({ description: 'Created at' })),
    updated_at: Type.Optional(Type.Integer({ description: 'Updated at' })),
    accounts: Type.Optional(Type.Array(AccountResponseSchema)),
  },
  { ref: 'FaxLineResponseFaxLine' },
)

export type FaxLineResponseFaxLine = Static<typeof FaxLineResponseFaxLineSchema>

export const FaxLineResponseSchema = Type.Object(
  { fax_line: FaxLineResponseFaxLineSchema, warnings: Type.Optional(WarningResponseSchema) },
  { ref: 'FaxLineResponse' },
)

export type FaxLineResponse = Static<typeof FaxLineResponseSchema>

export const FaxLineAreaCodeGetResponseSchema = Type.Object(
  { area_codes: Type.Array(Type.Integer()) },
  { ref: 'FaxLineAreaCodeGetResponse' },
)

export type FaxLineAreaCodeGetResponse = Static<typeof FaxLineAreaCodeGetResponseSchema>

export const FaxLineListResponseSchema = Type.Object(
  {
    list_info: ListInfoResponseSchema,
    fax_lines: Type.Array(FaxLineResponseFaxLineSchema),
    warnings: Type.Optional(WarningResponseSchema),
  },
  { ref: 'FaxLineListResponse' },
)

export type FaxLineListResponse = Static<typeof FaxLineListResponseSchema>

export const FaxListResponseSchema = Type.Object(
  { faxes: Type.Array(FaxResponseSchema), list_info: ListInfoResponseSchema },
  { ref: 'FaxListResponse' },
)

export type FaxListResponse = Static<typeof FaxListResponseSchema>

export const FileResponseSchema = Type.Object(
  {
    file_url: Type.String({ description: 'URL to the file.' }),
    expires_at: Type.Integer({ description: 'When the link expires.' }),
  },
  { ref: 'FileResponse' },
)

export type FileResponse = Static<typeof FileResponseSchema>

export const FileResponseDataUriSchema = Type.Object(
  { data_uri: Type.String({ description: 'File as base64 encoded string.' }) },
  { ref: 'FileResponseDataUri' },
)

export type FileResponseDataUri = Static<typeof FileResponseDataUriSchema>

export const ReportResponseSchema = Type.Object(
  {
    success: Type.Optional(
      Type.String({ description: "A message indicating the requested operation's success" }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'The (inclusive) start date for the report data in MM/DD/YYYY format.',
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'The (inclusive) end date for the report data in MM/DD/YYYY format.',
      }),
    ),
    report_type: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('user_activity'),
          Type.Literal('document_status'),
          Type.Literal('sms_activity'),
          Type.Literal('fax_usage'),
        ]),
        {
          description:
            'The type(s) of the report you are requesting. Allowed values are "user_activity" and "document_status". User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
        },
      ),
    ),
  },
  { ref: 'ReportResponse', description: 'Contains information about the report request.' },
)

export type ReportResponse = Static<typeof ReportResponseSchema>

export const ReportCreateResponseSchema = Type.Object(
  {
    report: ReportResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'ReportCreateResponse' },
)

export type ReportCreateResponse = Static<typeof ReportCreateResponseSchema>

export const SignatureRequestGetResponseSchema = Type.Object(
  {
    signature_request: SignatureRequestResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'SignatureRequestGetResponse' },
)

export type SignatureRequestGetResponse = Static<typeof SignatureRequestGetResponseSchema>

export const SignatureRequestListResponseSchema = Type.Object(
  {
    signature_requests: Type.Array(SignatureRequestResponseSchema, {
      description: 'Contains information about signature requests.',
    }),
    list_info: ListInfoResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'SignatureRequestListResponse' },
)

export type SignatureRequestListResponse = Static<typeof SignatureRequestListResponseSchema>

export const SignatureRequestResponseCustomFieldCheckboxSchema = Type.Intersect(
  [
    SignatureRequestResponseCustomFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
          default: 'checkbox',
        }),
      ),
      value: Type.Optional(Type.Boolean({ description: 'A true/false for checkbox fields' })),
    }),
  ],
  {
    ref: 'SignatureRequestResponseCustomFieldCheckbox',
    description: 'This class extends `SignatureRequestResponseCustomFieldBase`.',
  },
)

export type SignatureRequestResponseCustomFieldCheckbox = Static<
  typeof SignatureRequestResponseCustomFieldCheckboxSchema
>

export const SignatureRequestResponseCustomFieldTextSchema = Type.Intersect(
  [
    SignatureRequestResponseCustomFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
          default: 'text',
        }),
      ),
      value: Type.Optional(Type.String({ description: 'A text string for text fields' })),
    }),
  ],
  {
    ref: 'SignatureRequestResponseCustomFieldText',
    description: 'This class extends `SignatureRequestResponseCustomFieldBase`.',
  },
)

export type SignatureRequestResponseCustomFieldText = Static<
  typeof SignatureRequestResponseCustomFieldTextSchema
>

export const SignatureRequestResponseCustomFieldTypeEnumSchema = Type.Union(
  [Type.Literal('text'), Type.Literal('checkbox')],
  { ref: 'SignatureRequestResponseCustomFieldTypeEnum' },
)

export type SignatureRequestResponseCustomFieldTypeEnum = Static<
  typeof SignatureRequestResponseCustomFieldTypeEnumSchema
>

export const SignatureRequestResponseDataTypeEnumSchema = Type.Union(
  [
    Type.Literal('text'),
    Type.Literal('checkbox'),
    Type.Literal('date_signed'),
    Type.Literal('dropdown'),
    Type.Literal('initials'),
    Type.Literal('radio'),
    Type.Literal('signature'),
    Type.Literal('text-merge'),
    Type.Literal('checkbox-merge'),
  ],
  { ref: 'SignatureRequestResponseDataTypeEnum' },
)

export type SignatureRequestResponseDataTypeEnum = Static<
  typeof SignatureRequestResponseDataTypeEnumSchema
>

export const SignatureRequestResponseDataValueCheckboxSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(Type.String({ description: 'A yes/no checkbox', default: 'checkbox' })),
      value: Type.Optional(Type.Boolean({ description: 'The value of the form field.' })),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueCheckbox' },
)

export type SignatureRequestResponseDataValueCheckbox = Static<
  typeof SignatureRequestResponseDataValueCheckboxSchema
>

export const SignatureRequestResponseDataValueCheckboxMergeSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'A checkbox field that has default value set by the api',
          default: 'checkbox-merge',
        }),
      ),
      value: Type.Optional(Type.String({ description: 'The value of the form field.' })),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueCheckboxMerge' },
)

export type SignatureRequestResponseDataValueCheckboxMerge = Static<
  typeof SignatureRequestResponseDataValueCheckboxMergeSchema
>

export const SignatureRequestResponseDataValueDateSignedSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(Type.String({ description: 'A date', default: 'date_signed' })),
      value: Type.Optional(Type.String({ description: 'The value of the form field.' })),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueDateSigned' },
)

export type SignatureRequestResponseDataValueDateSigned = Static<
  typeof SignatureRequestResponseDataValueDateSignedSchema
>

export const SignatureRequestResponseDataValueDropdownSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({ description: 'An input field for dropdowns', default: 'dropdown' }),
      ),
      value: Type.Optional(Type.String({ description: 'The value of the form field.' })),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueDropdown' },
)

export type SignatureRequestResponseDataValueDropdown = Static<
  typeof SignatureRequestResponseDataValueDropdownSchema
>

export const SignatureRequestResponseDataValueInitialsSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({ description: 'An input field for initials', default: 'initials' }),
      ),
      value: Type.Optional(Type.String({ description: 'The value of the form field.' })),
      is_signed: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'This field contains the boolean true if the field is signed.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueInitials' },
)

export type SignatureRequestResponseDataValueInitials = Static<
  typeof SignatureRequestResponseDataValueInitialsSchema
>

export const SignatureRequestResponseDataValueRadioSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({ description: 'An input field for radios', default: 'radio' }),
      ),
      value: Type.Optional(Type.Boolean({ description: 'The value of the form field.' })),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueRadio' },
)

export type SignatureRequestResponseDataValueRadio = Static<
  typeof SignatureRequestResponseDataValueRadioSchema
>

export const SignatureRequestResponseDataValueSignatureSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({ description: 'A signature input field', default: 'signature' }),
      ),
      value: Type.Optional(Type.String({ description: 'The value of the form field.' })),
      is_signed: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'This field contains the boolean true if the field is signed.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueSignature' },
)

export type SignatureRequestResponseDataValueSignature = Static<
  typeof SignatureRequestResponseDataValueSignatureSchema
>

export const SignatureRequestResponseDataValueTextSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(Type.String({ description: 'A text input field', default: 'text' })),
      value: Type.Optional(Type.String({ description: 'The value of the form field.' })),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueText' },
)

export type SignatureRequestResponseDataValueText = Static<
  typeof SignatureRequestResponseDataValueTextSchema
>

export const SignatureRequestResponseDataValueTextMergeSchema = Type.Intersect(
  [
    SignatureRequestResponseDataBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'A text field that has default text set by the api',
          default: 'text-merge',
        }),
      ),
      value: Type.Optional(Type.String({ description: 'The value of the form field.' })),
    }),
  ],
  { ref: 'SignatureRequestResponseDataValueTextMerge' },
)

export type SignatureRequestResponseDataValueTextMerge = Static<
  typeof SignatureRequestResponseDataValueTextMergeSchema
>

export const SignatureRequestSignerExperienceSchema = Type.Object(
  {},
  {
    ref: 'SignatureRequestSignerExperience',
    required: ['form_view'],
    description:
      'Configuration options for modifying the settings of the signer application. Supports changing the form view behavior.',
  },
)

export type SignatureRequestSignerExperience = Static<typeof SignatureRequestSignerExperienceSchema>

export const TeamResponseSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of your Team' })),
    accounts: Type.Optional(Type.Array(AccountResponseSchema)),
    invited_accounts: Type.Optional(
      Type.Array(AccountResponseSchema, {
        description:
          'A list of all Accounts that have an outstanding invitation to join your Team. Note that this response is a subset of the response parameters found in `GET /account`.',
      }),
    ),
    invited_emails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of email addresses that have an outstanding invitation to join your Team and do not yet have a Dropbox Sign account.',
      }),
    ),
    team_id: Type.Optional(Type.String({ description: 'The id of a team' })),
    parent_team_id: Type.Optional(
      Type.Union([
        Type.String({
          description: "The id of this team's parent team. `null` when the team has no parent.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TeamResponse', description: 'Contains information about your team and its members' },
)

export type TeamResponse = Static<typeof TeamResponseSchema>

export const TeamParentResponseSchema = Type.Union([
  Type.Object(
    {
      team_id: Type.Optional(Type.String({ description: 'The id of a team' })),
      name: Type.Optional(Type.String({ description: 'The name of a team' })),
    },
    {
      ref: 'TeamParentResponse',
      description: 'Information about the parent team if a team has one, set to `null` otherwise.',
    },
  ),
  Type.Null(),
])

export type TeamParentResponse = Static<typeof TeamParentResponseSchema>

export const TeamInfoResponseSchema = Type.Object(
  {
    team_id: Type.Optional(Type.String({ description: 'The id of a team' })),
    team_parent: Type.Optional(TeamParentResponseSchema),
    name: Type.Optional(Type.String({ description: 'The name of a team' })),
    num_members: Type.Optional(Type.Integer({ description: 'Number of members within a team' })),
    num_sub_teams: Type.Optional(
      Type.Integer({ description: 'Number of sub teams within a team' }),
    ),
  },
  { ref: 'TeamInfoResponse' },
)

export type TeamInfoResponse = Static<typeof TeamInfoResponseSchema>

export const TeamInviteResponseSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.String({ description: 'Email address of the user invited to this team.' }),
    ),
    team_id: Type.Optional(Type.String({ description: 'Id of the team.' })),
    role: Type.Optional(Type.String({ description: 'Role of the user invited to this team.' })),
    sent_at: Type.Optional(
      Type.Integer({ description: 'Timestamp when the invitation was sent.' }),
    ),
    redeemed_at: Type.Optional(
      Type.Integer({ description: 'Timestamp when the invitation was redeemed.' }),
    ),
    expires_at: Type.Optional(
      Type.Integer({ description: 'Timestamp when the invitation is expiring.' }),
    ),
  },
  { ref: 'TeamInviteResponse' },
)

export type TeamInviteResponse = Static<typeof TeamInviteResponseSchema>

export const TeamMemberResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ description: 'Account id of the team member.' })),
    email_address: Type.Optional(Type.String({ description: 'Email address of the team member.' })),
    role: Type.Optional(
      Type.String({ description: 'The specific role a member has on the team.' }),
    ),
  },
  { ref: 'TeamMemberResponse' },
)

export type TeamMemberResponse = Static<typeof TeamMemberResponseSchema>

export const TeamSettingsResponseSettingsSchema = Type.Object(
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
  { ref: 'TeamSettingsResponseSettings', additionalProperties: false },
)

export type TeamSettingsResponseSettings = Static<typeof TeamSettingsResponseSettingsSchema>

export const SubTeamResponseSchema = Type.Object(
  {
    team_id: Type.Optional(Type.String({ description: 'The id of a team' })),
    name: Type.Optional(Type.String({ description: 'The name of a team' })),
  },
  { ref: 'SubTeamResponse' },
)

export type SubTeamResponse = Static<typeof SubTeamResponseSchema>

export const TemplateResponseSignerRoleSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the Role.' })),
    order: Type.Optional(
      Type.Integer({
        description: 'If signer order is assigned this is the 0-based index for this role.',
      }),
    ),
  },
  { ref: 'TemplateResponseSignerRole' },
)

export type TemplateResponseSignerRole = Static<typeof TemplateResponseSignerRoleSchema>

export const TemplateResponseCCRoleSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the Role.' })) },
  { ref: 'TemplateResponseCCRole' },
)

export type TemplateResponseCCRole = Static<typeof TemplateResponseCCRoleSchema>

export const TemplateResponseDocumentFieldGroupRuleSchema = Type.Object(
  {
    requirement: Type.Optional(
      Type.String({
        description:
          'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
      }),
    ),
    groupLabel: Type.Optional(Type.String({ description: 'Name of the group' })),
  },
  {
    ref: 'TemplateResponseDocumentFieldGroupRule',
    description:
      'The rule used to validate checkboxes in the form field group. See [checkbox field grouping](/api/reference/constants/#checkbox-field-grouping).',
  },
)

export type TemplateResponseDocumentFieldGroupRule = Static<
  typeof TemplateResponseDocumentFieldGroupRuleSchema
>

export const TemplateResponseDocumentFieldGroupSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the form field group.' })),
    rule: Type.Optional(TemplateResponseDocumentFieldGroupRuleSchema),
  },
  { ref: 'TemplateResponseDocumentFieldGroup' },
)

export type TemplateResponseDocumentFieldGroup = Static<
  typeof TemplateResponseDocumentFieldGroupSchema
>

export const TemplateResponseDocumentFormFieldBaseSchema = Type.Object(
  {
    api_id: Type.Optional(Type.String({ description: 'A unique id for the form field.' })),
    name: Type.Optional(Type.String({ description: 'The name of the form field.' })),
    type: Type.String(),
    signer: Type.Optional(Type.String({ description: 'The signer of the Form Field.' })),
    x: Type.Optional(
      Type.Integer({ description: 'The horizontal offset in pixels for this form field.' }),
    ),
    y: Type.Optional(
      Type.Integer({ description: 'The vertical offset in pixels for this form field.' }),
    ),
    width: Type.Optional(Type.Integer({ description: 'The width in pixels of this form field.' })),
    height: Type.Optional(
      Type.Integer({ description: 'The height in pixels of this form field.' }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Boolean showing whether or not this field is required.' }),
    ),
  },
  {
    ref: 'TemplateResponseDocumentFormFieldBase',
    description: 'An array of Form Field objects containing the name and type of each named field.',
  },
)

export type TemplateResponseDocumentFormFieldBase = Static<
  typeof TemplateResponseDocumentFormFieldBaseSchema
>

export const TemplateResponseDocumentCustomFieldBaseSchema = Type.Object(
  {
    api_id: Type.Optional(Type.String({ description: 'The unique ID for this field.' })),
    name: Type.Optional(Type.String({ description: 'The name of the Custom Field.' })),
    type: Type.String(),
    signer: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The signer of the Custom Field. Can be `null` if field is a merge field (assigned to Sender).',
        }),
        Type.Null(),
      ]),
    ),
    x: Type.Optional(
      Type.Integer({ description: 'The horizontal offset in pixels for this form field.' }),
    ),
    y: Type.Optional(
      Type.Integer({ description: 'The vertical offset in pixels for this form field.' }),
    ),
    width: Type.Optional(Type.Integer({ description: 'The width in pixels of this form field.' })),
    height: Type.Optional(
      Type.Integer({ description: 'The height in pixels of this form field.' }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Boolean showing whether or not this field is required.' }),
    ),
    group: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'TemplateResponseDocumentCustomFieldBase',
    description: 'An array of Form Field objects containing the name and type of each named field.',
  },
)

export type TemplateResponseDocumentCustomFieldBase = Static<
  typeof TemplateResponseDocumentCustomFieldBaseSchema
>

export const TemplateResponseDocumentStaticFieldBaseSchema = Type.Object(
  {
    api_id: Type.Optional(Type.String({ description: 'A unique id for the static field.' })),
    name: Type.Optional(Type.String({ description: 'The name of the static field.' })),
    type: Type.String(),
    signer: Type.Optional(
      Type.String({ description: 'The signer of the Static Field.', default: 'me_now' }),
    ),
    x: Type.Optional(
      Type.Integer({ description: 'The horizontal offset in pixels for this static field.' }),
    ),
    y: Type.Optional(
      Type.Integer({ description: 'The vertical offset in pixels for this static field.' }),
    ),
    width: Type.Optional(
      Type.Integer({ description: 'The width in pixels of this static field.' }),
    ),
    height: Type.Optional(
      Type.Integer({ description: 'The height in pixels of this static field.' }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Boolean showing whether or not this field is required.' }),
    ),
    group: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'TemplateResponseDocumentStaticFieldBase',
    description:
      'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
  },
)

export type TemplateResponseDocumentStaticFieldBase = Static<
  typeof TemplateResponseDocumentStaticFieldBaseSchema
>

export const TemplateResponseDocumentSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the associated file.' })),
    index: Type.Optional(
      Type.Integer({
        description:
          'Document ordering, the lowest index is displayed first and the highest last (0-based indexing).',
      }),
    ),
    field_groups: Type.Optional(
      Type.Array(TemplateResponseDocumentFieldGroupSchema, {
        description: 'An array of Form Field Group objects.',
      }),
    ),
    form_fields: Type.Optional(
      Type.Array(TemplateResponseDocumentFormFieldBaseSchema, {
        description:
          'An array of Form Field objects containing the name and type of each named field.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Array(TemplateResponseDocumentCustomFieldBaseSchema, {
        description:
          'An array of Form Field objects containing the name and type of each named field.',
      }),
    ),
    static_fields: Type.Optional(
      Type.Array(TemplateResponseDocumentStaticFieldBaseSchema, {
        description:
          'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
      }),
    ),
  },
  { ref: 'TemplateResponseDocument' },
)

export type TemplateResponseDocument = Static<typeof TemplateResponseDocumentSchema>

export const TemplateResponseAccountQuotaSchema = Type.Object(
  {
    templates_left: Type.Optional(Type.Integer({ description: 'API templates remaining.' })),
    api_signature_requests_left: Type.Optional(
      Type.Integer({ description: 'API signature requests remaining.' }),
    ),
    documents_left: Type.Optional(Type.Integer({ description: 'Signature requests remaining.' })),
    sms_verifications_left: Type.Optional(
      Type.Integer({ description: 'SMS verifications remaining.' }),
    ),
  },
  {
    ref: 'TemplateResponseAccountQuota',
    description:
      'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
  },
)

export type TemplateResponseAccountQuota = Static<typeof TemplateResponseAccountQuotaSchema>

export const TemplateResponseAccountSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ description: 'The id of the Account.' })),
    email_address: Type.Optional(
      Type.String({ description: 'The email address associated with the Account.' }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description:
          'Returns `true` if the user has been locked out of their account by a team admin.',
      }),
    ),
    is_paid_hs: Type.Optional(
      Type.Boolean({ description: 'Returns `true` if the user has a paid Dropbox Sign account.' }),
    ),
    is_paid_hf: Type.Optional(
      Type.Boolean({ description: 'Returns `true` if the user has a paid HelloFax account.' }),
    ),
    quotas: Type.Optional(TemplateResponseAccountQuotaSchema),
  },
  { ref: 'TemplateResponseAccount' },
)

export type TemplateResponseAccount = Static<typeof TemplateResponseAccountSchema>

export const TemplateResponseSchema = Type.Object(
  {
    template_id: Type.Optional(Type.String({ description: 'The id of the Template.' })),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the Template. This will also be the default subject of the message sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'The default message that will be sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
      }),
    ),
    updated_at: Type.Optional(Type.Integer({ description: 'Time the template was last updated.' })),
    is_embedded: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '`true` if this template was created using an embedded flow, `false` if it was created on our website. Will be `null` when you are not the creator of the Template.',
        }),
        Type.Null(),
      ]),
    ),
    is_creator: Type.Optional(
      Type.Boolean({
        description:
          "`true` if you are the owner of this template, `false` if it's been shared with you by a team member.",
      }),
    ),
    can_edit: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether edit rights have been granted to you by the owner (always `true` if that's you).",
      }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the template is locked.\nIf `true`, then the template was created outside your quota and can only be used in `test_mode`.\nIf `false`, then the template is within your quota and can be used to create signature requests.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'The metadata attached to the template.',
      }),
    ),
    signer_roles: Type.Optional(
      Type.Array(TemplateResponseSignerRoleSchema, {
        description:
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      }),
    ),
    cc_roles: Type.Optional(
      Type.Array(TemplateResponseCCRoleSchema, {
        description:
          'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
      }),
    ),
    documents: Type.Optional(
      Type.Array(TemplateResponseDocumentSchema, {
        description:
          'An array describing each document associated with this Template. Includes form field data for each document.',
      }),
    ),
    custom_fields: Type.Optional(
      Type.Union([
        Type.Array(TemplateResponseDocumentCustomFieldBaseSchema, {
          description:
            'Deprecated. Use `custom_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    named_form_fields: Type.Optional(
      Type.Union([
        Type.Array(TemplateResponseDocumentFormFieldBaseSchema, {
          description:
            'Deprecated. Use `form_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    accounts: Type.Optional(
      Type.Array(TemplateResponseAccountSchema, {
        description: 'An array of the Accounts that can use this Template.',
      }),
    ),
    attachments: Type.Optional(
      Type.Array(SignatureRequestResponseAttachmentSchema, { description: 'Signer attachments.' }),
    ),
  },
  {
    ref: 'TemplateResponse',
    description: 'Contains information about the templates you and your team have created.',
  },
)

export type TemplateResponse = Static<typeof TemplateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseTemplateSchema = Type.Object(
  {
    template_id: Type.Optional(Type.String({ description: 'The id of the Template.' })),
    edit_url: Type.Optional(Type.String({ description: 'Link to edit the template.' })),
    expires_at: Type.Optional(Type.Integer({ description: 'When the link expires.' })),
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.', deprecated: true }),
    ),
  },
  {
    ref: 'TemplateCreateEmbeddedDraftResponseTemplate',
    description: 'Template object with parameters: `template_id`, `edit_url`, `expires_at`.',
  },
)

export type TemplateCreateEmbeddedDraftResponseTemplate = Static<
  typeof TemplateCreateEmbeddedDraftResponseTemplateSchema
>

export const TemplateCreateResponseTemplateSchema = Type.Object(
  { template_id: Type.Optional(Type.String({ description: 'The id of the Template.' })) },
  {
    ref: 'TemplateCreateResponseTemplate',
    description: 'Template object with parameters: `template_id`.',
  },
)

export type TemplateCreateResponseTemplate = Static<typeof TemplateCreateResponseTemplateSchema>

export const TemplateResponseDocumentCustomFieldCheckboxSchema = Type.Intersect(
  [
    TemplateResponseDocumentCustomFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
          default: 'checkbox',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentCustomFieldCheckbox',
    description: 'This class extends `TemplateResponseDocumentCustomFieldBase`',
  },
)

export type TemplateResponseDocumentCustomFieldCheckbox = Static<
  typeof TemplateResponseDocumentCustomFieldCheckboxSchema
>

export const TemplateResponseFieldAvgTextLengthSchema = Type.Object(
  {
    num_lines: Type.Optional(Type.Integer({ description: 'Number of lines.' })),
    num_chars_per_line: Type.Optional(
      Type.Integer({ description: 'Number of characters per line.' }),
    ),
  },
  { ref: 'TemplateResponseFieldAvgTextLength', description: 'Average text length in this field.' },
)

export type TemplateResponseFieldAvgTextLength = Static<
  typeof TemplateResponseFieldAvgTextLengthSchema
>

export const TemplateResponseDocumentCustomFieldTextSchema = Type.Intersect(
  [
    TemplateResponseDocumentCustomFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
          default: 'text',
        }),
      ),
      avg_text_length: Type.Optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: Type.Optional(
        Type.Boolean({ description: 'Whether this form field is multiline text.' }),
      ),
      originalFontSize: Type.Optional(
        Type.Integer({ description: "Original font size used in this form field's text." }),
      ),
      fontFamily: Type.Optional(
        Type.String({ description: "Font family used in this form field's text." }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentCustomFieldText',
    description: 'This class extends `TemplateResponseDocumentCustomFieldBase`',
  },
)

export type TemplateResponseDocumentCustomFieldText = Static<
  typeof TemplateResponseDocumentCustomFieldTextSchema
>

export const TemplateResponseDocumentFormFieldCheckboxSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'checkbox',
        }),
      ),
      group: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldCheckbox',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldCheckbox = Static<
  typeof TemplateResponseDocumentFormFieldCheckboxSchema
>

export const TemplateResponseDocumentFormFieldDateSignedSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'date_signed',
        }),
      ),
      group: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldDateSigned',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldDateSigned = Static<
  typeof TemplateResponseDocumentFormFieldDateSignedSchema
>

export const TemplateResponseDocumentFormFieldDropdownSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'dropdown',
        }),
      ),
      group: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          Type.Null(),
        ]),
      ),
      options: Type.Optional(
        Type.Array(Type.String(), {
          description: 'The options available for this dropdown form field.',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldDropdown',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldDropdown = Static<
  typeof TemplateResponseDocumentFormFieldDropdownSchema
>

export const TemplateResponseDocumentFormFieldHyperlinkSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'hyperlink',
        }),
      ),
      avg_text_length: Type.Optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: Type.Optional(
        Type.Boolean({ description: 'Whether this form field is multiline text.' }),
      ),
      originalFontSize: Type.Optional(
        Type.Integer({ description: "Original font size used in this form field's text." }),
      ),
      fontFamily: Type.Optional(
        Type.String({ description: "Font family used in this form field's text." }),
      ),
      group: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldHyperlink',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldHyperlink = Static<
  typeof TemplateResponseDocumentFormFieldHyperlinkSchema
>

export const TemplateResponseDocumentFormFieldInitialsSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'initials',
        }),
      ),
      group: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldInitials',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldInitials = Static<
  typeof TemplateResponseDocumentFormFieldInitialsSchema
>

export const TemplateResponseDocumentFormFieldRadioSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'radio',
        }),
      ),
      group: Type.Optional(
        Type.String({
          description:
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldRadio',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldRadio = Static<
  typeof TemplateResponseDocumentFormFieldRadioSchema
>

export const TemplateResponseDocumentFormFieldSignatureSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'signature',
        }),
      ),
      group: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldSignature',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldSignature = Static<
  typeof TemplateResponseDocumentFormFieldSignatureSchema
>

export const TemplateResponseDocumentFormFieldTextSchema = Type.Intersect(
  [
    TemplateResponseDocumentFormFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
          default: 'text',
        }),
      ),
      avg_text_length: Type.Optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: Type.Optional(
        Type.Boolean({ description: 'Whether this form field is multiline text.' }),
      ),
      originalFontSize: Type.Optional(
        Type.Integer({ description: "Original font size used in this form field's text." }),
      ),
      fontFamily: Type.Optional(
        Type.String({ description: "Font family used in this form field's text." }),
      ),
      validation_type: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('numbers_only'),
              Type.Literal('letters_only'),
              Type.Literal('phone_number'),
              Type.Literal('bank_routing_number'),
              Type.Literal('bank_account_number'),
              Type.Literal('email_address'),
              Type.Literal('zip_code'),
              Type.Literal('social_security_number'),
              Type.Literal('employer_identification_number'),
              Type.Literal('custom_regex'),
            ],
            {
              description:
                'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.',
            },
          ),
          Type.Null(),
        ]),
      ),
      validation_custom_regex: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'When `validation_type` is set to `custom_regex`, this specifies the custom regular expression pattern that will be used to validate the text field.',
          }),
          Type.Null(),
        ]),
      ),
      validation_custom_regex_format_label: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'When `validation_type` is set to `custom_regex`, this specifies the error message displayed to the signer when the text does not match the provided regex pattern.',
          }),
          Type.Null(),
        ]),
      ),
      group: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentFormFieldText',
    description: 'This class extends `TemplateResponseDocumentFormFieldBase`',
  },
)

export type TemplateResponseDocumentFormFieldText = Static<
  typeof TemplateResponseDocumentFormFieldTextSchema
>

export const TemplateResponseDocumentStaticFieldCheckboxSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'checkbox',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldCheckbox',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldCheckbox = Static<
  typeof TemplateResponseDocumentStaticFieldCheckboxSchema
>

export const TemplateResponseDocumentStaticFieldDateSignedSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'date_signed',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldDateSigned',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldDateSigned = Static<
  typeof TemplateResponseDocumentStaticFieldDateSignedSchema
>

export const TemplateResponseDocumentStaticFieldDropdownSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'dropdown',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldDropdown',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldDropdown = Static<
  typeof TemplateResponseDocumentStaticFieldDropdownSchema
>

export const TemplateResponseDocumentStaticFieldHyperlinkSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'hyperlink',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldHyperlink',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldHyperlink = Static<
  typeof TemplateResponseDocumentStaticFieldHyperlinkSchema
>

export const TemplateResponseDocumentStaticFieldInitialsSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'initials',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldInitials',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldInitials = Static<
  typeof TemplateResponseDocumentStaticFieldInitialsSchema
>

export const TemplateResponseDocumentStaticFieldRadioSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'radio',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldRadio',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldRadio = Static<
  typeof TemplateResponseDocumentStaticFieldRadioSchema
>

export const TemplateResponseDocumentStaticFieldSignatureSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'signature',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldSignature',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldSignature = Static<
  typeof TemplateResponseDocumentStaticFieldSignatureSchema
>

export const TemplateResponseDocumentStaticFieldTextSchema = Type.Intersect(
  [
    TemplateResponseDocumentStaticFieldBaseSchema,
    Type.Object({
      type: Type.Optional(
        Type.String({
          description:
            'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
          default: 'text',
        }),
      ),
    }),
  ],
  {
    ref: 'TemplateResponseDocumentStaticFieldText',
    description: 'This class extends `TemplateResponseDocumentStaticFieldBase`',
  },
)

export type TemplateResponseDocumentStaticFieldText = Static<
  typeof TemplateResponseDocumentStaticFieldTextSchema
>

export const TemplateUpdateFilesResponseTemplateSchema = Type.Object(
  {
    template_id: Type.Optional(Type.String({ description: 'The id of the Template.' })),
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.', deprecated: true }),
    ),
  },
  { ref: 'TemplateUpdateFilesResponseTemplate', description: 'Contains template id' },
)

export type TemplateUpdateFilesResponseTemplate = Static<
  typeof TemplateUpdateFilesResponseTemplateSchema
>

export const UnclaimedDraftResponseSchema = Type.Object(
  {
    signature_request_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the signature request that is represented by this UnclaimedDraft.',
        }),
        Type.Null(),
      ]),
    ),
    claim_url: Type.Optional(
      Type.String({ description: 'The URL to be used to claim this UnclaimedDraft.' }),
    ),
    signing_redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL you want signers redirected to after they successfully sign.',
        }),
        Type.Null(),
      ]),
    ),
    requesting_redirect_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL you want signers redirected to after they successfully request a signature (Will only be returned in the response if it is applicable to the request.).',
        }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([Type.Integer({ description: 'When the link expires.' }), Type.Null()]),
    ),
    test_mode: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is a test draft. Signature requests made from test drafts have no legal value.',
      }),
    ),
  },
  {
    ref: 'UnclaimedDraftResponse',
    description: 'A group of documents that a user can take ownership of via the claim URL.',
  },
)

export type UnclaimedDraftResponse = Static<typeof UnclaimedDraftResponseSchema>

export const TeamGetResponseSchema = Type.Object(
  {
    team: TeamResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'TeamGetResponse' },
)

export type TeamGetResponse = Static<typeof TeamGetResponseSchema>

export const TeamGetInfoResponseSchema = Type.Object(
  {
    team: TeamInfoResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'TeamGetInfoResponse' },
)

export type TeamGetInfoResponse = Static<typeof TeamGetInfoResponseSchema>

export const TeamInvitesResponseSchema = Type.Object(
  {
    team_invites: Type.Array(TeamInviteResponseSchema, {
      description: 'Contains a list of team invites and their roles.',
    }),
    warnings: Type.Optional(Type.Array(WarningResponseSchema)),
  },
  { ref: 'TeamInvitesResponse' },
)

export type TeamInvitesResponse = Static<typeof TeamInvitesResponseSchema>

export const TeamMembersResponseSchema = Type.Object(
  {
    team_members: Type.Array(TeamMemberResponseSchema, {
      description: 'Contains a list of team members and their roles for a specific team.',
    }),
    list_info: ListInfoResponseSchema,
    warnings: Type.Optional(Type.Array(WarningResponseSchema)),
  },
  { ref: 'TeamMembersResponse' },
)

export type TeamMembersResponse = Static<typeof TeamMembersResponseSchema>

export const TeamSettingsResponseSchema = Type.Object(
  {
    team_id: Type.String(),
    settings: TeamSettingsResponseSettingsSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'TeamSettingsResponse' },
)

export type TeamSettingsResponse = Static<typeof TeamSettingsResponseSchema>

export const TeamSubTeamsResponseSchema = Type.Object(
  {
    sub_teams: Type.Array(SubTeamResponseSchema, {
      description: 'Contains a list with sub teams.',
    }),
    list_info: ListInfoResponseSchema,
    warnings: Type.Optional(Type.Array(WarningResponseSchema)),
  },
  { ref: 'TeamSubTeamsResponse' },
)

export type TeamSubTeamsResponse = Static<typeof TeamSubTeamsResponseSchema>

export const TemplateCreateResponseSchema = Type.Object(
  {
    template: TemplateCreateResponseTemplateSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'TemplateCreateResponse' },
)

export type TemplateCreateResponse = Static<typeof TemplateCreateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseSchema = Type.Object(
  {
    template: TemplateCreateEmbeddedDraftResponseTemplateSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'TemplateCreateEmbeddedDraftResponse' },
)

export type TemplateCreateEmbeddedDraftResponse = Static<
  typeof TemplateCreateEmbeddedDraftResponseSchema
>

export const TemplateGetResponseSchema = Type.Object(
  {
    template: TemplateResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'TemplateGetResponse' },
)

export type TemplateGetResponse = Static<typeof TemplateGetResponseSchema>

export const TemplateListResponseSchema = Type.Object(
  {
    templates: Type.Array(TemplateResponseSchema, {
      description: 'List of templates that the API caller has access to.',
    }),
    list_info: ListInfoResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'TemplateListResponse' },
)

export type TemplateListResponse = Static<typeof TemplateListResponseSchema>

export const TemplateUpdateFilesResponseSchema = Type.Object(
  { template: TemplateUpdateFilesResponseTemplateSchema },
  { ref: 'TemplateUpdateFilesResponse' },
)

export type TemplateUpdateFilesResponse = Static<typeof TemplateUpdateFilesResponseSchema>

export const UnclaimedDraftCreateResponseSchema = Type.Object(
  {
    unclaimed_draft: UnclaimedDraftResponseSchema,
    warnings: Type.Optional(
      Type.Array(WarningResponseSchema, { description: 'A list of warnings.' }),
    ),
  },
  { ref: 'UnclaimedDraftCreateResponse' },
)

export type UnclaimedDraftCreateResponse = Static<typeof UnclaimedDraftCreateResponseSchema>

export const EventCallbackRequestEventMetadataSchema = Type.Object(
  {
    related_signature_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Signature ID for a specific signer. Applicable to `signature_request_signed` and `signature_request_viewed` events.',
        }),
        Type.Null(),
      ]),
    ),
    reported_for_account_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Account ID the event was reported for.' }),
        Type.Null(),
      ]),
    ),
    reported_for_app_id: Type.Optional(
      Type.Union([Type.String({ description: 'App ID the event was reported for.' }), Type.Null()]),
    ),
    event_message: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Message about a declined or failed (due to error) signature flow.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EventCallbackRequestEventMetadata', description: 'Specific metadata about the event.' },
)

export type EventCallbackRequestEventMetadata = Static<
  typeof EventCallbackRequestEventMetadataSchema
>

export const EventCallbackRequestEventSchema = Type.Object(
  {
    event_time: Type.String({ description: 'Time the event was created (using Unix time).' }),
    event_type: Type.Union(
      [
        Type.Literal('account_confirmed'),
        Type.Literal('unknown_error'),
        Type.Literal('file_error'),
        Type.Literal('sign_url_invalid'),
        Type.Literal('signature_request_viewed'),
        Type.Literal('signature_request_signed'),
        Type.Literal('signature_request_sent'),
        Type.Literal('signature_request_all_signed'),
        Type.Literal('signature_request_email_bounce'),
        Type.Literal('signature_request_remind'),
        Type.Literal('signature_request_incomplete_qes'),
        Type.Literal('signature_request_destroyed'),
        Type.Literal('signature_request_canceled'),
        Type.Literal('signature_request_downloadable'),
        Type.Literal('signature_request_declined'),
        Type.Literal('signature_request_reassigned'),
        Type.Literal('signature_request_invalid'),
        Type.Literal('signature_request_prepared'),
        Type.Literal('signature_request_expired'),
        Type.Literal('template_created'),
        Type.Literal('template_error'),
        Type.Literal('callback_test'),
        Type.Literal('signature_request_signer_removed'),
        Type.Literal('fax_received'),
        Type.Literal('fax_sent'),
        Type.Literal('fax_on_hold'),
        Type.Literal('fax_busy'),
        Type.Literal('fax_no_answer'),
        Type.Literal('fax_disconnected'),
        Type.Literal('fax_blacklisted'),
      ],
      { description: 'Type of callback event that was triggered.' },
    ),
    event_hash: Type.String({ description: 'Generated hash used to verify source of event data.' }),
    event_metadata: Type.Optional(EventCallbackRequestEventMetadataSchema),
  },
  {
    ref: 'EventCallbackRequestEvent',
    description: 'Basic information about the event that occurred.',
  },
)

export type EventCallbackRequestEvent = Static<typeof EventCallbackRequestEventSchema>

export const EventCallbackRequestSchema = Type.Object(
  {
    event: EventCallbackRequestEventSchema,
    account: Type.Optional(AccountResponseSchema),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
    template: Type.Optional(TemplateResponseSchema),
  },
  { ref: 'EventCallbackRequest' },
)

export type EventCallbackRequest = Static<typeof EventCallbackRequestSchema>

export const EventCallbackSignatureRequestViewedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_viewed')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestViewed' },
)

export type EventCallbackSignatureRequestViewed = Static<
  typeof EventCallbackSignatureRequestViewedSchema
>

export const EventCallbackSignatureRequestSignedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_signed')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestSigned' },
)

export type EventCallbackSignatureRequestSigned = Static<
  typeof EventCallbackSignatureRequestSignedSchema
>

export const EventCallbackSignatureRequestSignerRemovedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_signer_removed')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestSignerRemoved' },
)

export type EventCallbackSignatureRequestSignerRemoved = Static<
  typeof EventCallbackSignatureRequestSignerRemovedSchema
>

export const EventCallbackSignatureRequestDownloadableSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_downloadable')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestDownloadable' },
)

export type EventCallbackSignatureRequestDownloadable = Static<
  typeof EventCallbackSignatureRequestDownloadableSchema
>

export const EventCallbackSignatureRequestSentSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_sent')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestSent' },
)

export type EventCallbackSignatureRequestSent = Static<
  typeof EventCallbackSignatureRequestSentSchema
>

export const EventCallbackSignatureRequestAllSignedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_all_signed')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestAllSigned' },
)

export type EventCallbackSignatureRequestAllSigned = Static<
  typeof EventCallbackSignatureRequestAllSignedSchema
>

export const EventCallbackSignatureRequestInvalidSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_invalid')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestInvalid' },
)

export type EventCallbackSignatureRequestInvalid = Static<
  typeof EventCallbackSignatureRequestInvalidSchema
>

export const EventCallbackSignatureRequestEmailBounceSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_email_bounce')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestEmailBounce' },
)

export type EventCallbackSignatureRequestEmailBounce = Static<
  typeof EventCallbackSignatureRequestEmailBounceSchema
>

export const EventCallbackSignatureRequestRemindSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_remind')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestRemind' },
)

export type EventCallbackSignatureRequestRemind = Static<
  typeof EventCallbackSignatureRequestRemindSchema
>

export const EventCallbackSignatureRequestIncompleteQesSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_incomplete_qes')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestIncompleteQes' },
)

export type EventCallbackSignatureRequestIncompleteQes = Static<
  typeof EventCallbackSignatureRequestIncompleteQesSchema
>

export const EventCallbackSignatureRequestDestroyedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_destroyed')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestDestroyed' },
)

export type EventCallbackSignatureRequestDestroyed = Static<
  typeof EventCallbackSignatureRequestDestroyedSchema
>

export const EventCallbackSignatureRequestCanceledSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_canceled')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestCanceled' },
)

export type EventCallbackSignatureRequestCanceled = Static<
  typeof EventCallbackSignatureRequestCanceledSchema
>

export const EventCallbackSignatureRequestDeclinedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_declined')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestDeclined' },
)

export type EventCallbackSignatureRequestDeclined = Static<
  typeof EventCallbackSignatureRequestDeclinedSchema
>

export const EventCallbackSignatureRequestExpiredSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_expired')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestExpired' },
)

export type EventCallbackSignatureRequestExpired = Static<
  typeof EventCallbackSignatureRequestExpiredSchema
>

export const EventCallbackSignatureRequestReassignedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_reassigned')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestReassigned' },
)

export type EventCallbackSignatureRequestReassigned = Static<
  typeof EventCallbackSignatureRequestReassignedSchema
>

export const EventCallbackSignatureRequestPreparedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('signature_request_prepared')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignatureRequestPrepared' },
)

export type EventCallbackSignatureRequestPrepared = Static<
  typeof EventCallbackSignatureRequestPreparedSchema
>

export const EventCallbackAccountConfirmedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('account_confirmed')) }),
    ]),
    account: Type.Optional(AccountResponseSchema),
  },
  { ref: 'EventCallbackAccountConfirmed' },
)

export type EventCallbackAccountConfirmed = Static<typeof EventCallbackAccountConfirmedSchema>

export const EventCallbackUnknownErrorSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('unknown_error')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackUnknownError' },
)

export type EventCallbackUnknownError = Static<typeof EventCallbackUnknownErrorSchema>

export const EventCallbackFileErrorSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('file_error')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFileError' },
)

export type EventCallbackFileError = Static<typeof EventCallbackFileErrorSchema>

export const EventCallbackTemplateCreatedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('template_created')) }),
    ]),
    template: Type.Optional(TemplateResponseSchema),
  },
  { ref: 'EventCallbackTemplateCreated' },
)

export type EventCallbackTemplateCreated = Static<typeof EventCallbackTemplateCreatedSchema>

export const EventCallbackTemplateErrorSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('template_error')) }),
    ]),
    template: Type.Optional(TemplateResponseSchema),
  },
  { ref: 'EventCallbackTemplateError' },
)

export type EventCallbackTemplateError = Static<typeof EventCallbackTemplateErrorSchema>

export const EventCallbackSignUrlInvalidSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('sign_url_invalid')) }),
    ]),
    signature_request: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackSignUrlInvalid' },
)

export type EventCallbackSignUrlInvalid = Static<typeof EventCallbackSignUrlInvalidSchema>

export const EventCallbackCallbackTestSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('callback_test')) }),
    ]),
  },
  { ref: 'EventCallbackCallbackTest' },
)

export type EventCallbackCallbackTest = Static<typeof EventCallbackCallbackTestSchema>

export const EventCallbackFaxReceivedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('fax_received')) }),
    ]),
    transmission: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFaxReceived' },
)

export type EventCallbackFaxReceived = Static<typeof EventCallbackFaxReceivedSchema>

export const EventCallbackFaxSentSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('fax_sent')) }),
    ]),
    transmission: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFaxSent' },
)

export type EventCallbackFaxSent = Static<typeof EventCallbackFaxSentSchema>

export const EventCallbackFaxOnHoldSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('fax_on_hold')) }),
    ]),
    transmission: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFaxOnHold' },
)

export type EventCallbackFaxOnHold = Static<typeof EventCallbackFaxOnHoldSchema>

export const EventCallbackFaxBusySchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('fax_busy')) }),
    ]),
    transmission: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFaxBusy' },
)

export type EventCallbackFaxBusy = Static<typeof EventCallbackFaxBusySchema>

export const EventCallbackFaxNoAnswerSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('fax_no_answer')) }),
    ]),
    transmission: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFaxNoAnswer' },
)

export type EventCallbackFaxNoAnswer = Static<typeof EventCallbackFaxNoAnswerSchema>

export const EventCallbackFaxDisconnectedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('fax_disconnected')) }),
    ]),
    transmission: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFaxDisconnected' },
)

export type EventCallbackFaxDisconnected = Static<typeof EventCallbackFaxDisconnectedSchema>

export const EventCallbackFaxBlacklistedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventCallbackRequestEventSchema,
      Type.Object({ event_type: Type.Optional(Type.Literal('fax_blacklisted')) }),
    ]),
    transmission: Type.Optional(SignatureRequestResponseSchema),
  },
  { ref: 'EventCallbackFaxBlacklisted' },
)

export type EventCallbackFaxBlacklisted = Static<typeof EventCallbackFaxBlacklistedSchema>

export const EventCallbackPayloadSchema = Type.Union(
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
    ref: 'EventCallbackPayload',
    description:
      'JSON payload delivered for a webhook event. The concrete shape is selected by `event.event_type`.',
  },
)

export type EventCallbackPayload = Static<typeof EventCallbackPayloadSchema>

export const IdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 1, maxLength: 255 })),
)

export const XRateLimitLimitHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [100] })),
)
export const XRateLimitRemainingHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [99] })),
)
export const XRatelimitResetHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [1430170900] })),
)
export const IdempotentReplayedHeaderSchema = resolver(toStandardSchemaV1(Type.Boolean()))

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
      schema: resolver(toStandardSchemaV1(EventCallbackRequestSchema)),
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
      schema: resolver(toStandardSchemaV1(EventCallbackRequestSchema)),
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
  content: {
    'text/plain': {
      schema: resolver(
        toStandardSchemaV1(Type.Optional(Type.String({ default: 'Hello API Event Received' }))),
      ),
    },
  },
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
