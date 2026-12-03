import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountApiKeyCreateRequestSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(25)),
    v.description('Name for the API key. Must be unique on the account and at most 25 characters.'),
  ),
})

export type AccountApiKeyCreateRequest = v.InferOutput<typeof AccountApiKeyCreateRequestSchema>

export const AccountApiKeyUpdateRequestSchema = v.partial(
  v.object({
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
      v.description(
        'New name for the API key. Must be unique on the account and at most 25 characters.',
      ),
    ),
    is_primary: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
      ),
    ),
  }),
)

export type AccountApiKeyUpdateRequest = v.InferOutput<typeof AccountApiKeyUpdateRequestSchema>

export const AccountCreateRequestSchema = v.object({
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
      ),
    ),
  ),
  client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
      ),
    ),
  ),
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address which will be associated with the new Account.'),
  ),
  locale: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
      ),
    ),
  ),
})

export type AccountCreateRequest = v.InferOutput<typeof AccountCreateRequestSchema>

export const DateFormatSchema = v.pipe(
  v.picklist(['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY/MM/DD']),
  v.description(
    'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  ),
)

export type DateFormat = v.InferOutput<typeof DateFormatSchema>

export const RequiredSignatureTypeSchema = v.pipe(
  v.picklist(['draw', 'phone', 'type', 'upload']),
  v.description('A signature creation method a signer may use.'),
)

export type RequiredSignatureType = v.InferOutput<typeof RequiredSignatureTypeSchema>

export const AccountSettingsUpdateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      set: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              company: v.pipe(
                v.string(),
                v.description('Company name associated with this account or team.'),
              ),
              custom_signing_redirect_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                ),
              ),
              custom_signing_redirect_url: v.pipe(
                v.string(),
                v.description(
                  'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                ),
              ),
              custom_tagline: v.pipe(
                v.string(),
                v.description('Company tagline shown with the account or team branding.'),
              ),
              date_format: v.pipe(
                DateFormatSchema,
                v.description(
                  'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                ),
              ),
              is_signature_reminders_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                ),
              ),
              request_email_from: v.pipe(
                v.string(),
                v.description(
                  "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                ),
              ),
              request_email_signature: v.pipe(
                v.string(),
                v.description('Text appended to the end of signature request emails.'),
              ),
              required_signature_types: v.pipe(
                v.pipe(
                  v.array(RequiredSignatureTypeSchema),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('Signature creation methods a signer is allowed to use.'),
              ),
              should_enable_tamper_proof: v.pipe(
                v.boolean(),
                v.description('Whether a tamper-proof seal is applied to sent signature requests.'),
              ),
              should_include_distinct_pdfs: v.pipe(
                v.boolean(),
                v.description(
                  'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                ),
              ),
              should_offer_signer_access_code: v.pipe(
                v.boolean(),
                v.description(
                  'Whether senders can require a custom access code before a signer can open a document.',
                ),
              ),
              should_offer_signer_sms_authentication: v.pipe(
                v.boolean(),
                v.description(
                  'Whether senders can require a text-message verification code before a signer can open a document.',
                ),
              ),
              should_remove_document_id: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the document ID is removed from all pages of sent documents.',
                ),
              ),
              is_notify_on_sign_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to notify the account when someone signs a document it sent.',
                ),
              ),
              is_notify_on_view_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to notify the account when someone opens a document it sent.',
                ),
              ),
              should_autocomplete: v.pipe(
                v.boolean(),
                v.description(
                  'Whether values entered in text fields are saved and suggested for future signature requests.',
                ),
              ),
              should_include_requested_pdfs: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to email the account a PDF copy when a signature request it sent is completed.',
                ),
              ),
              should_include_requested_pdfs_for_others: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
                ),
              ),
              should_include_sent_doc_pdfs: v.pipe(
                v.boolean(),
                v.description('Whether to email the account a PDF copy when it sends a document.'),
              ),
              should_include_sent_doc_pdfs_for_others: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
                ),
              ),
              should_send_daily_summary: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to send the account a daily email summarizing outstanding signature requests.',
                ),
              ),
              should_send_embedded_signature_conf_emails: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to notify the account when it signs a document on a third-party site.',
                ),
              ),
              should_send_ordered_sr_email: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to notify all parties when an ordered signature request starts.',
                ),
              ),
              should_send_outbound_conf_emails: v.pipe(
                v.boolean(),
                v.description('Whether to notify the account when it signs and sends a document.'),
              ),
              template_link_signature_emails_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether to notify the account when someone signs a document sent by its team through a template link.',
                ),
              ),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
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
                ].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
        v.description(
          'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        ),
      ),
      unset: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
        ),
      ),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type AccountSettingsUpdateRequest = v.InferOutput<typeof AccountSettingsUpdateRequestSchema>

export const AccountUpdateRequestSchema = v.partial(
  v.object({
    account_id: v.pipe(v.nullable(v.string()), v.description('The ID of the Account')),
    callback_url: v.pipe(
      v.string(),
      v.description('The URL that Dropbox Sign should POST events to.'),
    ),
    locale: v.pipe(
      v.string(),
      v.description(
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
      ),
    ),
  }),
)

export type AccountUpdateRequest = v.InferOutput<typeof AccountUpdateRequestSchema>

export const AccountVerifyRequestSchema = v.object({
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('Email address to run the verification for.'),
  ),
})

export type AccountVerifyRequest = v.InferOutput<typeof AccountVerifyRequestSchema>

export const SubOAuthSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.string(),
        v.description(
          'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
        ),
      ),
      scopes: v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
        ),
      ),
    }),
  ),
  v.description('OAuth related parameters.'),
)

export type SubOAuth = v.InferOutput<typeof SubOAuthSchema>

export const SubOptionsSchema = v.pipe(
  v.object({
    can_insert_everywhere: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Determines if signers can use "Insert Everywhere" when signing a document.'),
    ),
  }),
  v.description('Additional options supported by API App.'),
)

export type SubOptions = v.InferOutput<typeof SubOptionsSchema>

export const SubWhiteLabelingOptionsSchema = v.pipe(
  v.object({
    header_background_color: v.optional(v.string(), '#1a1a1a'),
    legal_version: v.optional(v.picklist(['terms1', 'terms2']), 'terms1'),
    link_color: v.optional(v.string(), '#0061FE'),
    page_background_color: v.optional(v.string(), '#f7f8f9'),
    primary_button_color: v.optional(v.string(), '#0061FE'),
    primary_button_color_hover: v.optional(v.string(), '#0061FE'),
    primary_button_text_color: v.optional(v.string(), '#ffffff'),
    primary_button_text_color_hover: v.optional(v.string(), '#ffffff'),
    secondary_button_color: v.optional(v.string(), '#ffffff'),
    secondary_button_color_hover: v.optional(v.string(), '#ffffff'),
    secondary_button_text_color: v.optional(v.string(), '#0061FE'),
    secondary_button_text_color_hover: v.optional(v.string(), '#0061FE'),
    text_color1: v.optional(v.string(), '#808080'),
    text_color2: v.optional(v.string(), '#ffffff'),
    reset_to_default: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Resets white labeling options to defaults. Only useful when updating an API App.',
        ),
      ),
    ),
  }),
  v.description(
    "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
  ),
)

export type SubWhiteLabelingOptions = v.InferOutput<typeof SubWhiteLabelingOptionsSchema>

export const ApiAppCreateRequestSchema = v.object({
  callback_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL at which the ApiApp should receive event callbacks.'),
    ),
  ),
  custom_logo_file: v.optional(
    v.pipe(
      v.file(),
      v.description(
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      ),
    ),
  ),
  domains: v.pipe(
    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
    v.description('The domain names the ApiApp will be associated with.'),
  ),
  name: v.pipe(v.string(), v.description('The name you want to assign to the ApiApp.')),
  oauth: v.optional(SubOAuthSchema),
  options: v.optional(SubOptionsSchema),
  white_labeling_options: v.optional(SubWhiteLabelingOptionsSchema),
})

export type ApiAppCreateRequest = v.InferOutput<typeof ApiAppCreateRequestSchema>

export const ApiAppUpdateRequestSchema = v.partial(
  v.object({
    callback_url: v.pipe(
      v.string(),
      v.description('The URL at which the API App should receive event callbacks.'),
    ),
    custom_logo_file: v.pipe(
      v.file(),
      v.description(
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      ),
    ),
    domains: v.pipe(
      v.pipe(v.array(v.string()), v.maxLength(10)),
      v.description('The domain names the ApiApp will be associated with.'),
    ),
    name: v.pipe(v.string(), v.description('The name you want to assign to the ApiApp.')),
    oauth: SubOAuthSchema,
    options: SubOptionsSchema,
    white_labeling_options: SubWhiteLabelingOptionsSchema,
  }),
)

export type ApiAppUpdateRequest = v.InferOutput<typeof ApiAppUpdateRequestSchema>

export const DocumentFieldDetectionRequestSchema = v.object({
  file: v.optional(
    v.pipe(
      v.file(),
      v.description(
        'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
      ),
    ),
  ),
  file_url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
      ),
    ),
  ),
  detection_mode: v.pipe(
    v.union([
      v.pipe(
        v.pipe(v.string(), v.regex(/^annotations$/)),
        v.metadata({ examples: ['annotations'] }),
      ),
      v.pipe(v.pipe(v.string(), v.regex(/^text_tags$/)), v.metadata({ examples: ['text_tags'] })),
    ]),
    v.description(
      'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
    ),
  ),
  page_range: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^(?:all|\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)$/)),
      v.description(
        'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
      ),
      v.metadata({ examples: ['0-2,5,7-9'] }),
    ),
  ),
})

export type DocumentFieldDetectionRequest = v.InferOutput<
  typeof DocumentFieldDetectionRequestSchema
>

export const SubEditorOptionsSchema = v.pipe(
  v.object({
    allow_edit_signers: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows requesters to edit the list of signers'),
    ),
    allow_edit_documents: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows requesters to edit documents, including delete and add'),
    ),
  }),
  v.description('This allows the requester to specify editor options when a preparing a document'),
)

export type SubEditorOptions = v.InferOutput<typeof SubEditorOptionsSchema>

export const SubMergeFieldSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the merge field. Must be unique.')),
  type: v.pipe(v.picklist(['text', 'checkbox']), v.description('The type of merge field.')),
})

export type SubMergeField = v.InferOutput<typeof SubMergeFieldSchema>

export const EmbeddedEditUrlRequestSchema = v.object({
  allow_edit_ccs: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'This allows the requester to enable/disable to add or change CC roles when editing the template.',
    ),
  ),
  cc_roles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
      ),
    ),
  ),
  editor_options: v.optional(SubEditorOptionsSchema),
  force_signer_roles: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Provide users the ability to review/edit the template signer roles.'),
  ),
  force_subject_message: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Provide users the ability to review/edit the template subject and message.'),
  ),
  merge_fields: v.optional(
    v.pipe(
      v.array(SubMergeFieldSchema),
      v.description(
        'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
      ),
    ),
  ),
  preview_only: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
    ),
  ),
  show_preview: v.pipe(
    v.optional(v.boolean(), false),
    v.description('This allows the requester to enable the editor/preview experience.'),
  ),
  show_progress_stepper: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
    ),
  ),
})

export type EmbeddedEditUrlRequest = v.InferOutput<typeof EmbeddedEditUrlRequestSchema>

export const FaxLineAddUserRequestSchema = v.object({
  number: v.pipe(v.string(), v.description('The Fax Line number')),
  account_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Account ID'),
      v.metadata({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] }),
    ),
  ),
  email_address: v.optional(v.pipe(v.pipe(v.string(), v.email()), v.description('Email address'))),
})

export type FaxLineAddUserRequest = v.InferOutput<typeof FaxLineAddUserRequestSchema>

export const FaxLineAreaCodeGetStateEnumSchema = v.picklist([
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

export type FaxLineAreaCodeGetStateEnum = v.InferOutput<typeof FaxLineAreaCodeGetStateEnumSchema>

export const FaxLineAreaCodeGetProvinceEnumSchema = v.picklist([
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

export type FaxLineAreaCodeGetProvinceEnum = v.InferOutput<
  typeof FaxLineAreaCodeGetProvinceEnumSchema
>

export const FaxLineAreaCodeGetCountryEnumSchema = v.picklist(['CA', 'US', 'UK'])

export type FaxLineAreaCodeGetCountryEnum = v.InferOutput<
  typeof FaxLineAreaCodeGetCountryEnumSchema
>

export const FaxLineCreateRequestSchema = v.object({
  area_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Area code of the new Fax Line'),
  ),
  country: v.pipe(v.picklist(['CA', 'US', 'UK']), v.description('Country of the area code')),
  city: v.optional(v.pipe(v.string(), v.description('City of the area code'))),
  account_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Account ID of the account that will be assigned this new Fax Line'),
      v.metadata({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] }),
    ),
  ),
})

export type FaxLineCreateRequest = v.InferOutput<typeof FaxLineCreateRequestSchema>

export const FaxLineDeleteRequestSchema = v.object({
  number: v.pipe(v.string(), v.description('The Fax Line number')),
})

export type FaxLineDeleteRequest = v.InferOutput<typeof FaxLineDeleteRequestSchema>

export const FaxLineRemoveUserRequestSchema = v.object({
  number: v.pipe(v.string(), v.description('The Fax Line number')),
  account_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Account ID of the user to remove access'),
      v.metadata({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] }),
    ),
  ),
  email_address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('Email address of the user to remove access'),
    ),
  ),
})

export type FaxLineRemoveUserRequest = v.InferOutput<typeof FaxLineRemoveUserRequestSchema>

export const FaxSendRequestSchema = v.object({
  recipient: v.pipe(
    v.string(),
    v.description('Recipient of the fax \nCan be a phone number in E.164 format or email address'),
    v.metadata({ examples: ['recipient@example.com'] }),
  ),
  sender: v.optional(
    v.pipe(
      v.string(),
      v.description('Fax Send From Sender (used only with fax number)'),
      v.metadata({ examples: ['sender@example.com'] }),
    ),
  ),
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  test_mode: v.pipe(v.optional(v.boolean(), false), v.description('API Test Mode Setting')),
  cover_page_to: v.optional(
    v.pipe(
      v.string(),
      v.description('Fax cover page recipient information'),
      v.metadata({ examples: ['Recipient Name'] }),
    ),
  ),
  cover_page_from: v.optional(
    v.pipe(
      v.string(),
      v.description('Fax cover page sender information'),
      v.metadata({ examples: ['Sender Name'] }),
    ),
  ),
  cover_page_message: v.optional(
    v.pipe(
      v.string(),
      v.description('Fax Cover Page Message'),
      v.metadata({ examples: ['Please find the attached documents.'] }),
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.description('Fax Title'), v.metadata({ examples: ['Fax Title'] })),
  ),
})

export type FaxSendRequest = v.InferOutput<typeof FaxSendRequestSchema>

export const OAuthTokenGenerateRequestSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description('The client id of the app requesting authorization.'),
  ),
  client_secret: v.pipe(v.string(), v.description('The secret token of your app.')),
  code: v.pipe(
    v.string(),
    v.description('The code passed to your callback when the user granted access.'),
  ),
  grant_type: v.pipe(
    v.optional(v.string(), 'authorization_code'),
    v.description('When generating a new token use `authorization_code`.'),
  ),
  state: v.pipe(v.string(), v.description('Same as the state you specified earlier.')),
})

export type OAuthTokenGenerateRequest = v.InferOutput<typeof OAuthTokenGenerateRequestSchema>

export const OAuthTokenRefreshRequestSchema = v.object({
  grant_type: v.pipe(
    v.optional(v.string(), 'refresh_token'),
    v.description('When refreshing an existing token use `refresh_token`.'),
  ),
  refresh_token: v.pipe(
    v.string(),
    v.description('The token provided when you got the expired access token.'),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client ID for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
      ),
    ),
  ),
  client_secret: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client secret for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
      ),
    ),
  ),
})

export type OAuthTokenRefreshRequest = v.InferOutput<typeof OAuthTokenRefreshRequestSchema>

export const ReportCreateRequestSchema = v.object({
  end_date: v.pipe(
    v.string(),
    v.description('The (inclusive) end date for the report data in `MM/DD/YYYY` format.'),
  ),
  report_type: v.pipe(
    v.pipe(
      v.array(v.picklist(['user_activity', 'document_status', 'sms_activity', 'fax_usage'])),
      v.minLength(1),
      v.maxLength(2),
    ),
    v.description(
      'The type(s) of the report you are requesting. Allowed values are `user_activity` and `document_status`. User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
    ),
  ),
  start_date: v.pipe(
    v.string(),
    v.description('The (inclusive) start date for the report data in `MM/DD/YYYY` format.'),
  ),
})

export type ReportCreateRequest = v.InferOutput<typeof ReportCreateRequestSchema>

export const SubBulkSignerListCustomFieldSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description("The name of the custom field. Must be the field's `name` or `api_id`."),
  ),
  value: v.pipe(v.string(), v.description('The value of the custom field.')),
})

export type SubBulkSignerListCustomField = v.InferOutput<typeof SubBulkSignerListCustomFieldSchema>

export const SubSignatureRequestTemplateSignerSchema = v.object({
  role: v.pipe(
    v.string(),
    v.description("Must match an existing role in chosen Template(s). It's case-sensitive."),
  ),
  name: v.pipe(v.string(), v.description('The name of the signer.')),
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address of the signer.'),
  ),
  pin: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
      v.description(
        "The 4- to 12-character access code that will secure this signer's signature page.",
      ),
    ),
  ),
  sms_phone_number: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
      ),
    ),
  ),
  sms_phone_number_type: v.optional(
    v.pipe(
      v.picklist(['authentication', 'delivery']),
      v.description(
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
      ),
    ),
  ),
})

export type SubSignatureRequestTemplateSigner = v.InferOutput<
  typeof SubSignatureRequestTemplateSignerSchema
>

export const SubBulkSignerListSchema = v.partial(
  v.object({
    custom_fields: v.pipe(
      v.array(SubBulkSignerListCustomFieldSchema),
      v.description('An array of custom field values.'),
    ),
    signers: v.pipe(
      v.array(SubSignatureRequestTemplateSignerSchema),
      v.description(
        'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  }),
)

export type SubBulkSignerList = v.InferOutput<typeof SubBulkSignerListSchema>

export const SubCCSchema = v.object({
  role: v.pipe(
    v.string(),
    v.description(
      'Must match an existing CC role in chosen Template(s). Multiple CC recipients cannot share the same CC role.',
    ),
  ),
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address of the CC recipient.'),
  ),
})

export type SubCC = v.InferOutput<typeof SubCCSchema>

export const SubCustomFieldSchema = v.pipe(
  v.object({
    editor: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
      ),
    ),
    required: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
      ),
    ),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
        ),
      ),
    ),
  }),
  v.description(
    'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
  ),
)

export type SubCustomField = v.InferOutput<typeof SubCustomFieldSchema>

export const SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema = v.object({
  template_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    ),
  ),
  signer_file: v.optional(
    v.pipe(
      v.file(),
      v.description(
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      ),
    ),
  ),
  signer_list: v.optional(
    v.pipe(
      v.array(SubBulkSignerListSchema),
      v.description(
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
      ),
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  ccs: v.optional(
    v.pipe(
      v.array(SubCCSchema),
      v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description(
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signing_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL you want signers redirected to after they successfully sign.'),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestBulkCreateEmbeddedWithTemplateRequest = v.InferOutput<
  typeof SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestBulkSendWithTemplateRequestSchema = v.object({
  template_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    ),
  ),
  signer_file: v.optional(
    v.pipe(
      v.file(),
      v.description(
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      ),
    ),
  ),
  signer_list: v.optional(
    v.pipe(
      v.array(SubBulkSignerListSchema),
      v.description(
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
      ),
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  ccs: v.optional(
    v.pipe(
      v.array(SubCCSchema),
      v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      ),
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signing_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL you want signers redirected to after they successfully sign.'),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestBulkSendWithTemplateRequest = v.InferOutput<
  typeof SignatureRequestBulkSendWithTemplateRequestSchema
>

export const SubSignatureRequestSignerSchema = v.object({
  name: v.pipe(v.string(), v.description('The name of the signer.')),
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address of the signer.'),
  ),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The order the signer is required to sign in.'),
    ),
  ),
  pin: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
      v.description(
        "The 4- to 12-character access code that will secure this signer's signature page.",
      ),
    ),
  ),
  sms_phone_number: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
      ),
    ),
  ),
  sms_phone_number_type: v.optional(
    v.pipe(
      v.picklist(['authentication', 'delivery']),
      v.description(
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
      ),
    ),
  ),
})

export type SubSignatureRequestSigner = v.InferOutput<typeof SubSignatureRequestSignerSchema>

export const SubSignatureRequestGroupedSignersSchema = v.object({
  group: v.pipe(v.string(), v.description('The name of the group.')),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The order the group is required to sign in. Use this instead of Signer-level `order`.',
      ),
    ),
  ),
  signers: v.pipe(
    v.array(SubSignatureRequestSignerSchema),
    v.description(
      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
    ),
  ),
})

export type SubSignatureRequestGroupedSigners = v.InferOutput<
  typeof SubSignatureRequestGroupedSignersSchema
>

export const SubAttachmentSchema = v.object({
  instructions: v.optional(
    v.pipe(v.string(), v.description('The instructions for uploading the attachment.')),
  ),
  name: v.pipe(v.string(), v.description('The name of attachment.')),
  required: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Determines if the attachment must be uploaded.'),
  ),
  signer_index: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
    ),
  ),
})

export type SubAttachment = v.InferOutput<typeof SubAttachmentSchema>

export const SubFieldOptionsSchema = v.pipe(
  v.object({
    date_format: v.pipe(
      v.picklist([
        'MM / DD / YYYY',
        'MM - DD - YYYY',
        'DD / MM / YYYY',
        'DD - MM - YYYY',
        'YYYY / MM / DD',
        'YYYY - MM - DD',
      ]),
      v.description(
        'Allows requester to specify the date format (see list of allowed [formats](/api/reference/constants/#date-formats))\n\n**NOTE:** Only available for Premium and higher.',
      ),
    ),
  }),
  v.description('This allows the requester to specify field options for a signature request.'),
)

export type SubFieldOptions = v.InferOutput<typeof SubFieldOptionsSchema>

export const SubFormFieldGroupSchema = v.object({
  group_id: v.pipe(
    v.string(),
    v.description(
      'ID of group. Use this to reference a specific group from the `group` value in `form_fields_per_document`.',
    ),
  ),
  group_label: v.pipe(v.string(), v.description('Name of the group')),
  requirement: v.pipe(
    v.string(),
    v.description(
      'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
    ),
  ),
})

export type SubFormFieldGroup = v.InferOutput<typeof SubFormFieldGroupSchema>

export const SubFormFieldRuleTriggerSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description(
      'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
    ),
  ),
  operator: v.pipe(
    v.picklist(['any', 'is', 'match', 'none', 'not']),
    v.description(
      'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
    ),
  ),
  value: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
      ),
    ),
  ),
  values: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
      ),
    ),
  ),
})

export type SubFormFieldRuleTrigger = v.InferOutput<typeof SubFormFieldRuleTriggerSchema>

export const SubFormFieldRuleActionSchema = v.object({
  field_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
      ),
    ),
  ),
  group_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
      ),
    ),
  ),
  hidden: v.pipe(
    v.boolean(),
    v.description('`true` to hide the target field when rule is satisfied, otherwise `false`.'),
  ),
  type: v.picklist(['change-field-visibility', 'change-group-visibility']),
})

export type SubFormFieldRuleAction = v.InferOutput<typeof SubFormFieldRuleActionSchema>

export const SubFormFieldRuleSchema = v.object({
  id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
  trigger_operator: v.pipe(
    v.optional(v.string(), 'AND'),
    v.description('Currently only `AND` is supported. Support for `OR` is being worked on.'),
  ),
  triggers: v.pipe(
    v.pipe(v.array(SubFormFieldRuleTriggerSchema), v.length(1)),
    v.description(
      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
    ),
  ),
  actions: v.pipe(
    v.pipe(v.array(SubFormFieldRuleActionSchema), v.minLength(1)),
    v.description(
      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
    ),
  ),
})

export type SubFormFieldRule = v.InferOutput<typeof SubFormFieldRuleSchema>

export const SubFormFieldsPerDocumentBaseSchema = v.pipe(
  v.object({
    document_index: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
      ),
    ),
    api_id: v.pipe(
      v.string(),
      v.description(
        'An identifier for the field that is unique across all documents in the request.',
      ),
    ),
    height: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size of the field in pixels.')),
    name: v.optional(v.pipe(v.string(), v.description('Display name for the field.'))),
    page: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
        ),
      ),
    ),
    required: v.pipe(v.boolean(), v.description('Whether this field is required.')),
    signer: v.pipe(
      v.string(),
      v.description(
        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
      ),
    ),
    type: v.string(),
    width: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size of the field in pixels.')),
    x: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Location coordinates of the field in pixels.'),
    ),
    y: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Location coordinates of the field in pixels.'),
    ),
  }),
  v.description(
    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  ),
)

export type SubFormFieldsPerDocumentBase = v.InferOutput<typeof SubFormFieldsPerDocumentBaseSchema>

export const SubSigningOptionsSchema = v.pipe(
  v.object({
    default_type: v.pipe(
      v.picklist(['draw', 'phone', 'type', 'upload']),
      v.description('The default type shown (limited to the listed types)'),
    ),
    draw: v.pipe(v.optional(v.boolean(), false), v.description('Allows drawing the signature')),
    phone: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows using a smartphone to email the signature'),
    ),
    type: v.pipe(v.optional(v.boolean(), false), v.description('Allows typing the signature')),
    upload: v.pipe(v.optional(v.boolean(), false), v.description('Allows uploading the signature')),
    force_advanced_signature_details: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Turning on advanced signature details for the signature request'),
    ),
  }),
  v.description(
    'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
  ),
)

export type SubSigningOptions = v.InferOutput<typeof SubSigningOptionsSchema>

export const SignatureRequestCreateEmbeddedRequestSchema = v.object({
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestSignerSchema),
      v.description(
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  grouped_signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestGroupedSignersSchema),
      v.description(
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  allow_reassign: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
    ),
  ),
  attachments: v.optional(
    v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
  ),
  cc_email_addresses: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The email addresses that should be CCed.'),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description(
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      ),
    ),
  ),
  field_options: v.optional(SubFieldOptionsSchema),
  form_field_groups: v.optional(
    v.pipe(
      v.array(SubFormFieldGroupSchema),
      v.description(
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      ),
    ),
  ),
  form_field_rules: v.optional(
    v.pipe(
      v.array(SubFormFieldRuleSchema),
      v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
    ),
  ),
  form_fields_per_document: v.optional(
    v.pipe(
      v.array(SubFormFieldsPerDocumentBaseSchema),
      v.description(
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      ),
    ),
  ),
  hide_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signing_options: v.optional(SubSigningOptionsSchema),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  use_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    ),
  ),
  ignore_text_tags_extraction_errors: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    ),
  ),
  populate_auto_fill_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestCreateEmbeddedRequest = v.InferOutput<
  typeof SignatureRequestCreateEmbeddedRequestSchema
>

export const SignatureRequestCreateEmbeddedWithTemplateRequestSchema = v.object({
  template_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  ccs: v.optional(
    v.pipe(
      v.array(SubCCSchema),
      v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description(
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      ),
    ),
  ),
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signers: v.pipe(
    v.array(SubSignatureRequestTemplateSignerSchema),
    v.description('Add Signers to your Templated-based Signature Request.'),
  ),
  signing_options: v.optional(SubSigningOptionsSchema),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  populate_auto_fill_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestCreateEmbeddedWithTemplateRequest = v.InferOutput<
  typeof SignatureRequestCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditRequestSchema = v.object({
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestSignerSchema),
      v.description(
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  grouped_signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestGroupedSignersSchema),
      v.description(
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  allow_reassign: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    ),
  ),
  attachments: v.optional(
    v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
  ),
  cc_email_addresses: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The email addresses that should be CCed.'),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      ),
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      ),
    ),
  ),
  field_options: v.optional(SubFieldOptionsSchema),
  form_field_groups: v.optional(
    v.pipe(
      v.array(SubFormFieldGroupSchema),
      v.description(
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      ),
    ),
  ),
  form_field_rules: v.optional(
    v.pipe(
      v.array(SubFormFieldRuleSchema),
      v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
    ),
  ),
  form_fields_per_document: v.optional(
    v.pipe(
      v.array(SubFormFieldsPerDocumentBaseSchema),
      v.description(
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      ),
    ),
  ),
  hide_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    ),
  ),
  is_eid: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signing_options: v.optional(SubSigningOptionsSchema),
  signing_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL you want signers redirected to after they successfully sign.'),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  use_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    ),
  ),
  ignore_text_tags_extraction_errors: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestEditRequest = v.InferOutput<typeof SignatureRequestEditRequestSchema>

export const SignatureRequestEditEmbeddedRequestSchema = v.object({
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestSignerSchema),
      v.description(
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  grouped_signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestGroupedSignersSchema),
      v.description(
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  allow_reassign: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
    ),
  ),
  attachments: v.optional(
    v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
  ),
  cc_email_addresses: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The email addresses that should be CCed.'),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description(
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      ),
    ),
  ),
  field_options: v.optional(SubFieldOptionsSchema),
  form_field_groups: v.optional(
    v.pipe(
      v.array(SubFormFieldGroupSchema),
      v.description(
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      ),
    ),
  ),
  form_field_rules: v.optional(
    v.pipe(
      v.array(SubFormFieldRuleSchema),
      v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
    ),
  ),
  form_fields_per_document: v.optional(
    v.pipe(
      v.array(SubFormFieldsPerDocumentBaseSchema),
      v.description(
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      ),
    ),
  ),
  hide_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signing_options: v.optional(SubSigningOptionsSchema),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  use_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    ),
  ),
  ignore_text_tags_extraction_errors: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    ),
  ),
  populate_auto_fill_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestEditEmbeddedRequest = v.InferOutput<
  typeof SignatureRequestEditEmbeddedRequestSchema
>

export const SignatureRequestEditEmbeddedWithTemplateRequestSchema = v.object({
  template_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  ccs: v.optional(
    v.pipe(
      v.array(SubCCSchema),
      v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description(
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      ),
    ),
  ),
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signers: v.pipe(
    v.array(SubSignatureRequestTemplateSignerSchema),
    v.description('Add Signers to your Templated-based Signature Request.'),
  ),
  signing_options: v.optional(SubSigningOptionsSchema),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  populate_auto_fill_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    ),
  ),
})

export type SignatureRequestEditEmbeddedWithTemplateRequest = v.InferOutput<
  typeof SignatureRequestEditEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditWithTemplateRequestSchema = v.pipe(
  v.object({
    template_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      ),
    ),
    allow_decline: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    ccs: v.optional(
      v.pipe(
        v.array(SubCCSchema),
        v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
        ),
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.array(SubCustomFieldSchema),
        v.description(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.array(v.file()),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    is_eid: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signers: v.pipe(
      v.array(SubSignatureRequestTemplateSignerSchema),
      v.description('Add Signers to your Templated-based Signature Request.'),
    ),
    signing_options: v.optional(SubSigningOptionsSchema),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
  }),
  v.description(''),
)

export type SignatureRequestEditWithTemplateRequest = v.InferOutput<
  typeof SignatureRequestEditWithTemplateRequestSchema
>

export const SignatureRequestRemindRequestSchema = v.object({
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address of the signer to send a reminder to.'),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
      ),
    ),
  ),
})

export type SignatureRequestRemindRequest = v.InferOutput<
  typeof SignatureRequestRemindRequestSchema
>

export const SignatureRequestSendRequestSchema = v.object({
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestSignerSchema),
      v.description(
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  grouped_signers: v.optional(
    v.pipe(
      v.array(SubSignatureRequestGroupedSignersSchema),
      v.description(
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
      ),
    ),
  ),
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  allow_reassign: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    ),
  ),
  attachments: v.optional(
    v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
  ),
  cc_email_addresses: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.email())),
      v.description('The email addresses that should be CCed.'),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      ),
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
      ),
    ),
  ),
  field_options: v.optional(SubFieldOptionsSchema),
  form_field_groups: v.optional(
    v.pipe(
      v.array(SubFormFieldGroupSchema),
      v.description(
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      ),
    ),
  ),
  form_field_rules: v.optional(
    v.pipe(
      v.array(SubFormFieldRuleSchema),
      v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
    ),
  ),
  form_fields_per_document: v.optional(
    v.pipe(
      v.array(SubFormFieldsPerDocumentBaseSchema),
      v.description(
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      ),
    ),
  ),
  hide_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
    ),
  ),
  is_eid: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signing_options: v.optional(SubSigningOptionsSchema),
  signing_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL you want signers redirected to after they successfully sign.'),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  use_text_tags: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
    ),
  ),
  ignore_text_tags_extraction_errors: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestSendRequest = v.InferOutput<typeof SignatureRequestSendRequestSchema>

export const SignatureRequestSendWithTemplateRequestSchema = v.pipe(
  v.object({
    template_ids: v.pipe(
      v.array(v.string()),
      v.description(
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      ),
    ),
    allow_decline: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    ccs: v.optional(
      v.pipe(
        v.array(SubCCSchema),
        v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
        ),
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.array(SubCustomFieldSchema),
        v.description(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.array(v.file()),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    is_eid: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signers: v.pipe(
      v.array(SubSignatureRequestTemplateSignerSchema),
      v.description('Add Signers to your Templated-based Signature Request.'),
    ),
    signing_options: v.optional(SubSigningOptionsSchema),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type SignatureRequestSendWithTemplateRequest = v.InferOutput<
  typeof SignatureRequestSendWithTemplateRequestSchema
>

export const SignatureRequestUpdateRequestSchema = v.object({
  email_address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
      ),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
      ),
    ),
  ),
  signature_id: v.pipe(v.string(), v.description('The signature ID for the recipient.')),
  expires_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
      ),
    ),
  ),
})

export type SignatureRequestUpdateRequest = v.InferOutput<
  typeof SignatureRequestUpdateRequestSchema
>

export const DataResidencySchema = v.pipe(
  v.picklist(['us', 'eu', 'au', 'jp', 'uk', 'ca']),
  v.description("Region where the team's documents are stored at rest."),
)

export type DataResidency = v.InferOutput<typeof DataResidencySchema>

export const SubFormFieldsPerDocumentCheckboxSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'checkbox'),
        v.description('A yes/no checkbox. Use the `SubFormFieldsPerDocumentCheckbox` class.'),
      ),
      group: v.optional(
        v.pipe(
          v.string(),
          v.description('String referencing group defined in `form_field_groups` parameter.'),
        ),
      ),
      is_checked: v.pipe(
        v.boolean(),
        v.description('`true` for checking the checkbox field by default, otherwise `false`.'),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentCheckbox = v.InferOutput<
  typeof SubFormFieldsPerDocumentCheckboxSchema
>

export const SubFormFieldsPerDocumentCheckboxMergeSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'checkbox-merge'),
        v.description(
          'A checkbox field that has default value set using pre-filled data. Use the `SubFormFieldsPerDocumentCheckboxMerge` class.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentCheckboxMerge = v.InferOutput<
  typeof SubFormFieldsPerDocumentCheckboxMergeSchema
>

export const SubFormFieldsPerDocumentDateSignedSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'date_signed'),
        v.description('A date. Use the `SubFormFieldsPerDocumentDateSigned` class.'),
      ),
      font_family: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Font family for the field.'),
        ),
      ),
      font_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 12),
        v.description(
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentDateSigned = v.InferOutput<
  typeof SubFormFieldsPerDocumentDateSignedSchema
>

export const SubFormFieldsPerDocumentDropdownSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'dropdown'),
        v.description(
          'An input field for dropdowns. Use the `SubFormFieldsPerDocumentDropdown` class.',
        ),
      ),
      options: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('Array of string values representing dropdown values.'),
      ),
      content: v.optional(
        v.pipe(
          v.string(),
          v.description('Selected value in `options` array. Value must exist in array.'),
        ),
      ),
      font_family: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Font family for the field.'),
        ),
      ),
      font_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 12),
        v.description(
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentDropdown = v.InferOutput<
  typeof SubFormFieldsPerDocumentDropdownSchema
>

export const SubFormFieldsPerDocumentHyperlinkSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'hyperlink'),
        v.description('A hyperlink field. Use the `SubFormFieldsPerDocumentHyperlink` class.'),
      ),
      content: v.pipe(v.string(), v.description('Link Text.')),
      content_url: v.pipe(v.string(), v.description('Link URL.')),
      font_family: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Font family for the field.'),
        ),
      ),
      font_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 12),
        v.description(
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentHyperlink = v.InferOutput<
  typeof SubFormFieldsPerDocumentHyperlinkSchema
>

export const SubFormFieldsPerDocumentInitialsSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'initials'),
        v.description(
          'An input field for initials. Use the `SubFormFieldsPerDocumentInitials` class.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentInitials = v.InferOutput<
  typeof SubFormFieldsPerDocumentInitialsSchema
>

export const SubFormFieldsPerDocumentRadioSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'radio'),
        v.description('An input field for radios. Use the `SubFormFieldsPerDocumentRadio` class.'),
      ),
      group: v.pipe(
        v.string(),
        v.description('String referencing group defined in `form_field_groups` parameter.'),
      ),
      is_checked: v.pipe(
        v.boolean(),
        v.description(
          '`true` for checking the radio field by default, otherwise `false`. Only one radio field per group can be `true`.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentRadio = v.InferOutput<
  typeof SubFormFieldsPerDocumentRadioSchema
>

export const SubFormFieldsPerDocumentSignatureSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'signature'),
        v.description(
          'A signature input field. Use the `SubFormFieldsPerDocumentSignature` class.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentSignature = v.InferOutput<
  typeof SubFormFieldsPerDocumentSignatureSchema
>

export const SubFormFieldsPerDocumentTextSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.pipe(
      v.looseObject({
        type: v.pipe(
          v.optional(v.string(), 'text'),
          v.description('A text input field. Use the `SubFormFieldsPerDocumentText` class.'),
        ),
        placeholder: v.optional(
          v.pipe(v.string(), v.description('Placeholder value for text field.')),
        ),
        auto_fill_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Auto fill type for populating fields automatically. Check out the list of [auto fill types](/api/reference/constants/#auto-fill-types) to learn more about the possible values.',
            ),
          ),
        ),
        link_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Link two or more text fields. Enter data into one linked text field, which automatically fill all other linked text fields.',
            ),
          ),
        ),
        masked: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Masks entered data. For more information see [Masking sensitive information](https://faq.hellosign.com/hc/en-us/articles/360040742811-Masking-sensitive-information). `true` for masking the data in a text field, otherwise `false`.',
            ),
          ),
        ),
        validation_type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.\n\n**NOTE:** When using `custom_regex` you are required to pass a second parameter `validation_custom_regex` and you can optionally provide `validation_custom_regex_format_label` for the error message the user will see in case of an invalid value.',
            ),
          ),
        ),
        validation_custom_regex: v.optional(v.string()),
        validation_custom_regex_format_label: v.optional(v.string()),
        content: v.optional(v.pipe(v.string(), v.description('Content of a `me_now` text field'))),
        font_family: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Font family for the field.'),
          ),
        ),
        font_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 12),
          v.description(
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
          ),
        ),
      }),
      v.check((input) => ['options'].every((key) => key in input)),
    ),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentText = v.InferOutput<typeof SubFormFieldsPerDocumentTextSchema>

export const SubFormFieldsPerDocumentTextMergeSchema = v.pipe(
  v.intersect([
    SubFormFieldsPerDocumentBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'text-merge'),
        v.description(
          'A text field that has default text set using pre-filled data. Use the `SubFormFieldsPerDocumentTextMerge` class.',
        ),
      ),
      font_family: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Font family for the field.'),
        ),
      ),
      font_size: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 12),
        v.description(
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        ),
      ),
    }),
  ]),
  v.description('This class extends `SubFormFieldsPerDocumentBase`.'),
)

export type SubFormFieldsPerDocumentTextMerge = v.InferOutput<
  typeof SubFormFieldsPerDocumentTextMergeSchema
>

export const SubFormFieldsPerDocumentTypeEnumSchema = v.picklist([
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

export type SubFormFieldsPerDocumentTypeEnum = v.InferOutput<
  typeof SubFormFieldsPerDocumentTypeEnumSchema
>

export const SubFormFieldsPerDocumentFontEnumSchema = v.picklist([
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

export type SubFormFieldsPerDocumentFontEnum = v.InferOutput<
  typeof SubFormFieldsPerDocumentFontEnumSchema
>

export const NotifyCCRecipientEventSchema = v.pipe(
  v.picklist(['send', 'complete', 'view', 'decline', 'delegate']),
  v.description('An event for which CC recipients can receive notifications.'),
)

export type NotifyCCRecipientEvent = v.InferOutput<typeof NotifyCCRecipientEventSchema>

export const SubUnclaimedDraftSignerSchema = v.object({
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address of the signer.'),
  ),
  name: v.pipe(v.string(), v.description('The name of the signer.')),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The order the signer is required to sign in.'),
    ),
  ),
})

export type SubUnclaimedDraftSigner = v.InferOutput<typeof SubUnclaimedDraftSignerSchema>

export const SubUnclaimedDraftTemplateSignerSchema = v.object({
  role: v.pipe(v.string(), v.description('Must match an existing role in chosen Template(s).')),
  name: v.pipe(v.string(), v.description('The name of the signer filling the role of `role`.')),
  email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('The email address of the signer filling the role of `role`.'),
  ),
})

export type SubUnclaimedDraftTemplateSigner = v.InferOutput<
  typeof SubUnclaimedDraftTemplateSignerSchema
>

export const SubTemplateRoleSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'The role name of the signer that will be displayed when the template is used to create a signature request.',
      ),
    ),
    order: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The order in which this signer role is required to sign.'),
    ),
  }),
)

export type SubTemplateRole = v.InferOutput<typeof SubTemplateRoleSchema>

export const TeamSettingLockSchema = v.pipe(
  v.picklist(['organization_admins', 'team_admins', 'members']),
  v.description(
    'Who can change a locked team setting. Every property in `lock` accepts these values. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value.',
  ),
)

export type TeamSettingLock = v.InferOutput<typeof TeamSettingLockSchema>

export const TeamAddMemberRequestSchema = v.partial(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description(
        '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
      ),
    ),
    email_address: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
      ),
    ),
    role: v.pipe(
      v.picklist(['Member', 'Developer', 'Team Manager', 'Admin']),
      v.description(
        'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
      ),
    ),
  }),
)

export type TeamAddMemberRequest = v.InferOutput<typeof TeamAddMemberRequestSchema>

export const TeamCreateRequestSchema = v.object({
  name: v.pipe(v.optional(v.string(), 'Untitled Team'), v.description('The name of your Team.')),
  parent_team_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Id of an existing team to create this team under. Omit it to create a root team. Creating a subteam requires an organization admin.',
      ),
      v.metadata({ examples: ['4fea99bfcf2b26bfccf6cea3e127fb8bb74d8d9c'] }),
    ),
  ),
})

export type TeamCreateRequest = v.InferOutput<typeof TeamCreateRequestSchema>

export const TeamRemoveMemberRequestSchema = v.partial(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description(
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nAccount id to remove from your Team.',
      ),
    ),
    email_address: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nEmail address of the Account to remove from your Team.',
      ),
    ),
    new_owner_email_address: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The email address of an Account on this Team to receive all documents, templates, and API apps (if applicable) from the removed Account. If not provided, and on an Enterprise plan, this data will remain with the removed Account.\n\n**NOTE:** Only available for Enterprise plans.',
      ),
    ),
    new_team_id: v.pipe(v.string(), v.description('Id of the new Team.')),
    new_role: v.pipe(
      v.picklist(['Member', 'Developer', 'Team Manager', 'Admin']),
      v.description(
        'A new role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `new_team_id` is provided.',
      ),
    ),
  }),
)

export type TeamRemoveMemberRequest = v.InferOutput<typeof TeamRemoveMemberRequestSchema>

export const TeamSettingsUpdateRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      set: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              company: v.pipe(
                v.string(),
                v.description('Company name associated with this account or team.'),
              ),
              custom_signing_redirect_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                ),
              ),
              custom_signing_redirect_url: v.pipe(
                v.string(),
                v.description(
                  'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                ),
              ),
              custom_tagline: v.pipe(
                v.string(),
                v.description('Company tagline shown with the account or team branding.'),
              ),
              date_format: v.pipe(
                DateFormatSchema,
                v.description(
                  'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                ),
              ),
              is_signature_reminders_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                ),
              ),
              request_email_from: v.pipe(
                v.string(),
                v.description(
                  "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                ),
              ),
              request_email_signature: v.pipe(
                v.string(),
                v.description('Text appended to the end of signature request emails.'),
              ),
              required_signature_types: v.pipe(
                v.pipe(
                  v.array(RequiredSignatureTypeSchema),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('Signature creation methods a signer is allowed to use.'),
              ),
              should_enable_tamper_proof: v.pipe(
                v.boolean(),
                v.description('Whether a tamper-proof seal is applied to sent signature requests.'),
              ),
              should_include_distinct_pdfs: v.pipe(
                v.boolean(),
                v.description(
                  'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                ),
              ),
              should_offer_signer_access_code: v.pipe(
                v.boolean(),
                v.description(
                  'Whether senders can require a custom access code before a signer can open a document.',
                ),
              ),
              should_offer_signer_sms_authentication: v.pipe(
                v.boolean(),
                v.description(
                  'Whether senders can require a text-message verification code before a signer can open a document.',
                ),
              ),
              should_remove_document_id: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the document ID is removed from all pages of sent documents.',
                ),
              ),
              data_residency: v.pipe(
                DataResidencySchema,
                v.description("Region where the team's documents are stored at rest."),
              ),
              allow_team_delete_document_for_everyone: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
                ),
              ),
              allow_team_download_csv: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the sender, in addition to admins, can download document data as a CSV.',
                ),
              ),
              lock_team_template_creation: v.pipe(
                v.boolean(),
                v.description(
                  'When enabled, only admins can create and edit templates and template links.',
                ),
              ),
              lock_team_template_gallery: v.pipe(
                v.boolean(),
                v.description('When enabled, only admins can access and use the template gallery.'),
              ),
              self_sign_message: v.pipe(
                v.string(),
                v.description(
                  'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              self_sign_title: v.pipe(
                v.string(),
                v.description(
                  'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              signature_request_message: v.pipe(
                v.string(),
                v.description(
                  'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              signature_request_title: v.pipe(
                v.string(),
                v.description(
                  'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              multifactor_auth_app: v.pipe(
                v.boolean(),
                v.description(
                  'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
                ),
              ),
              multifactor_auth_sms: v.pipe(
                v.boolean(),
                v.description(
                  'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
                ),
              ),
              qualified_esignature_enabled: v.pipe(
                v.boolean(),
                v.description('Whether qualified electronic signatures are enabled for the team.'),
              ),
              sms_signature_delivery: v.pipe(
                v.boolean(),
                v.description('Whether signature requests can be delivered by SMS.'),
              ),
              nom151_enabled: v.pipe(
                v.boolean(),
                v.description('Whether NOM-151 compliance is enabled for the team.'),
              ),
              should_enable_in_person_signing: v.pipe(
                v.boolean(),
                v.description('Whether in-person signing is enabled for the team.'),
              ),
              everyone_has_signed_email: v.pipe(
                v.string(),
                v.description('Email address notified when everyone has signed.'),
              ),
              timezone: v.pipe(v.string(), v.description("The team's time zone identifier.")),
              notify_cc_recipients_setting: v.pipe(
                v.pipe(
                  v.array(NotifyCCRecipientEventSchema),
                  v.check((input) => new Set(input).size === input.length),
                ),
                v.description('Events for which CC recipients receive notifications.'),
              ),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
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
                ].includes(key) || v.safeParse(v.any(), value).success,
            ),
          ),
        ),
        v.description(
          'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        ),
      ),
      lock: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              company: v.pipe(
                TeamSettingLockSchema,
                v.description('Company name associated with this account or team.'),
              ),
              custom_signing_redirect_enabled: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
                ),
              ),
              custom_signing_redirect_url: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
                ),
              ),
              custom_tagline: v.pipe(
                TeamSettingLockSchema,
                v.description('Company tagline shown with the account or team branding.'),
              ),
              date_format: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
                ),
              ),
              is_signature_reminders_enabled: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
                ),
              ),
              request_email_from: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
                ),
              ),
              request_email_signature: v.pipe(
                TeamSettingLockSchema,
                v.description('Text appended to the end of signature request emails.'),
              ),
              required_signature_types: v.pipe(
                TeamSettingLockSchema,
                v.description('Signature creation methods a signer is allowed to use.'),
              ),
              should_enable_tamper_proof: v.pipe(
                TeamSettingLockSchema,
                v.description('Whether a tamper-proof seal is applied to sent signature requests.'),
              ),
              should_include_distinct_pdfs: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
                ),
              ),
              should_offer_signer_access_code: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether senders can require a custom access code before a signer can open a document.',
                ),
              ),
              should_offer_signer_sms_authentication: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether senders can require a text-message verification code before a signer can open a document.',
                ),
              ),
              should_remove_document_id: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether the document ID is removed from all pages of sent documents.',
                ),
              ),
              data_residency: v.pipe(
                TeamSettingLockSchema,
                v.description("Region where the team's documents are stored at rest."),
              ),
              allow_team_delete_document_for_everyone: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
                ),
              ),
              allow_team_download_csv: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether the sender, in addition to admins, can download document data as a CSV.',
                ),
              ),
              lock_team_template_creation: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'When enabled, only admins can create and edit templates and template links.',
                ),
              ),
              lock_team_template_gallery: v.pipe(
                TeamSettingLockSchema,
                v.description('When enabled, only admins can access and use the template gallery.'),
              ),
              self_sign_message: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              self_sign_title: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              signature_request_message: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              signature_request_title: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
                ),
              ),
              multifactor_auth_app: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
                ),
              ),
              multifactor_auth_sms: v.pipe(
                TeamSettingLockSchema,
                v.description(
                  'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
                ),
              ),
              qualified_esignature_enabled: v.pipe(
                TeamSettingLockSchema,
                v.description('Whether qualified electronic signatures are enabled for the team.'),
              ),
              sms_signature_delivery: v.pipe(
                TeamSettingLockSchema,
                v.description('Whether signature requests can be delivered by SMS.'),
              ),
              nom151_enabled: v.pipe(
                TeamSettingLockSchema,
                v.description('Whether NOM-151 compliance is enabled for the team.'),
              ),
              should_enable_in_person_signing: v.pipe(
                TeamSettingLockSchema,
                v.description('Whether in-person signing is enabled for the team.'),
              ),
              everyone_has_signed_email: v.pipe(
                TeamSettingLockSchema,
                v.description('Email address notified when everyone has signed.'),
              ),
              timezone: v.pipe(
                TeamSettingLockSchema,
                v.description("The team's time zone identifier."),
              ),
              notify_cc_recipients_setting: v.pipe(
                TeamSettingLockSchema,
                v.description('Events for which CC recipients receive notifications.'),
              ),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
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
                ].includes(key) || v.safeParse(TeamSettingLockSchema, value).success,
            ),
          ),
        ),
        v.description(
          'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
        ),
      ),
      unset: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
        ),
      ),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 1),
)

export type TeamSettingsUpdateRequest = v.InferOutput<typeof TeamSettingsUpdateRequestSchema>

export const TeamUpdateRequestSchema = v.partial(
  v.object({ name: v.pipe(v.string(), v.description('The name of your Team.')) }),
)

export type TeamUpdateRequest = v.InferOutput<typeof TeamUpdateRequestSchema>

export const TemplateAddUserRequestSchema = v.object({
  account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
      ),
    ),
  ),
  email_address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
      ),
    ),
  ),
  skip_notification: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
    ),
  ),
})

export type TemplateAddUserRequest = v.InferOutput<typeof TemplateAddUserRequestSchema>

export const TemplateCreateRequestSchema = v.object({
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  allow_reassign: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    ),
  ),
  attachments: v.optional(
    v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
  ),
  cc_roles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The CC roles that must be assigned when using the template to send a signature request',
      ),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
      ),
    ),
  ),
  field_options: v.optional(SubFieldOptionsSchema),
  form_field_groups: v.optional(
    v.pipe(
      v.array(SubFormFieldGroupSchema),
      v.description(
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      ),
    ),
  ),
  form_field_rules: v.optional(
    v.pipe(
      v.array(SubFormFieldRuleSchema),
      v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
    ),
  ),
  form_fields_per_document: v.pipe(
    v.array(SubFormFieldsPerDocumentBaseSchema),
    v.description(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  ),
  merge_fields: v.optional(
    v.pipe(
      v.array(SubMergeFieldSchema),
      v.description(
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The default template email message.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  signer_roles: v.pipe(
    v.array(SubTemplateRoleSchema),
    v.description(
      'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    ),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(200)), v.description('The template title (alias).')),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.description('The title you want to assign to the SignatureRequest.')),
  ),
  use_preexisting_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
    ),
  ),
  ignore_text_tags_extraction_errors: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    ),
  ),
})

export type TemplateCreateRequest = v.InferOutput<typeof TemplateCreateRequestSchema>

export const TemplateCreateEmbeddedDraftRequestSchema = v.object({
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  allow_ccs: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
    ),
  ),
  allow_reassign: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    ),
  ),
  attachments: v.optional(
    v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
  ),
  cc_roles: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The CC roles that must be assigned when using the template to send a signature request',
      ),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description(
      "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
    ),
  ),
  editor_options: v.optional(SubEditorOptionsSchema),
  field_options: v.optional(SubFieldOptionsSchema),
  force_signer_roles: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Provide users the ability to review/edit the template signer roles.'),
  ),
  force_subject_message: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Provide users the ability to review/edit the template subject and message.'),
  ),
  form_field_groups: v.optional(
    v.pipe(
      v.array(SubFormFieldGroupSchema),
      v.description(
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
      ),
    ),
  ),
  form_field_rules: v.optional(
    v.pipe(
      v.array(SubFormFieldRuleSchema),
      v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
    ),
  ),
  form_fields_per_document: v.optional(
    v.pipe(
      v.array(SubFormFieldsPerDocumentBaseSchema),
      v.description(
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      ),
    ),
  ),
  merge_fields: v.optional(
    v.pipe(
      v.array(SubMergeFieldSchema),
      v.description(
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The default template email message.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  show_preview: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
    ),
  ),
  show_progress_stepper: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    ),
  ),
  signer_roles: v.optional(
    v.pipe(
      v.array(SubTemplateRoleSchema),
      v.description(
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      ),
    ),
  ),
  skip_me_now: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
    ),
  ),
  subject: v.optional(
    v.pipe(v.pipe(v.string(), v.maxCodePoints(200)), v.description('The template title (alias).')),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.description('The title you want to assign to the SignatureRequest.')),
  ),
  use_preexisting_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
    ),
  ),
  ignore_text_tags_extraction_errors: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
    ),
  ),
})

export type TemplateCreateEmbeddedDraftRequest = v.InferOutput<
  typeof TemplateCreateEmbeddedDraftRequestSchema
>

export const TemplateRemoveUserRequestSchema = v.partial(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description(
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
      ),
    ),
    email_address: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
      ),
    ),
  }),
)

export type TemplateRemoveUserRequest = v.InferOutput<typeof TemplateRemoveUserRequestSchema>

export const TemplateUpdateFilesRequestSchema = v.object({
  client_id: v.optional(
    v.pipe(v.string(), v.description("Client id of the app you're using to update this template.")),
  ),
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The new default template email message.'),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The new default template email subject.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
})

export type TemplateUpdateFilesRequest = v.InferOutput<typeof TemplateUpdateFilesRequestSchema>

export const UnclaimedDraftCreateRequestSchema = v.pipe(
  v.object({
    files: v.optional(
      v.pipe(
        v.array(v.file()),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    allow_decline: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    attachments: v.optional(
      v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
    ),
    cc_email_addresses: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The email addresses that should be CCed.'),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
        ),
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.array(SubCustomFieldSchema),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    form_field_groups: v.optional(
      v.pipe(
        v.array(SubFormFieldGroupSchema),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.array(SubFormFieldRuleSchema),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.optional(
      v.pipe(
        v.array(SubFormFieldsPerDocumentBaseSchema),
        v.description(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      ),
    ),
    hide_text_tags: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    show_progress_stepper: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      ),
    ),
    signers: v.optional(
      v.pipe(
        v.array(SubUnclaimedDraftSignerSchema),
        v.description('Add Signers to your Unclaimed Draft Signature Request.'),
      ),
    ),
    signing_options: v.optional(SubSigningOptionsSchema),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    type: v.pipe(
      v.picklist(['send_document', 'request_signature']),
      v.description(
        'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
      ),
    ),
    use_preexisting_fields: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      ),
    ),
    use_text_tags: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type UnclaimedDraftCreateRequest = v.InferOutput<typeof UnclaimedDraftCreateRequestSchema>

export const UnclaimedDraftCreateEmbeddedRequestSchema = v.pipe(
  v.object({
    files: v.optional(
      v.pipe(
        v.array(v.file()),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    allow_ccs: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
      ),
    ),
    allow_decline: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    allow_reassign: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      ),
    ),
    attachments: v.optional(
      v.pipe(v.array(SubAttachmentSchema), v.description('A list describing the attachments')),
    ),
    cc_email_addresses: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.email())),
        v.description('The email addresses that should be CCed.'),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.array(SubCustomFieldSchema),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    editor_options: v.optional(SubEditorOptionsSchema),
    field_options: v.optional(SubFieldOptionsSchema),
    force_signer_page: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Provide users the ability to review/edit the signers.'),
    ),
    force_subject_message: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Provide users the ability to review/edit the subject and message.'),
    ),
    form_field_groups: v.optional(
      v.pipe(
        v.array(SubFormFieldGroupSchema),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.array(SubFormFieldRuleSchema),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.optional(
      v.pipe(
        v.array(SubFormFieldsPerDocumentBaseSchema),
        v.description(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      ),
    ),
    hide_text_tags: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
      ),
    ),
    hold_request: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
      ),
    ),
    is_for_embedded_signing: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    requester_email_address: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
      ),
    ),
    requesting_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL you want signers redirected to after they successfully request a signature.',
        ),
      ),
    ),
    show_preview: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
        ),
      ),
    ),
    show_progress_stepper: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      ),
    ),
    signers: v.optional(
      v.pipe(
        v.array(SubUnclaimedDraftSignerSchema),
        v.description('Add Signers to your Unclaimed Draft Signature Request.'),
      ),
    ),
    signing_options: v.optional(SubSigningOptionsSchema),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    skip_me_now: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    type: v.pipe(
      v.optional(v.picklist(['send_document', 'request_signature']), 'request_signature'),
      v.description(
        'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
      ),
    ),
    use_preexisting_fields: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      ),
    ),
    use_text_tags: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
    populate_auto_fill_fields: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
        ),
      ),
    ),
  }),
  v.description(''),
)

export type UnclaimedDraftCreateEmbeddedRequest = v.InferOutput<
  typeof UnclaimedDraftCreateEmbeddedRequestSchema
>

export const UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema = v.object({
  allow_decline: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
  ),
  allow_reassign: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
    ),
  ),
  ccs: v.optional(
    v.pipe(
      v.array(SubCCSchema),
      v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
    ),
  ),
  client_id: v.pipe(
    v.string(),
    v.description(
      'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    ),
  ),
  custom_fields: v.optional(
    v.pipe(
      v.array(SubCustomFieldSchema),
      v.description(
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
      ),
    ),
  ),
  editor_options: v.optional(SubEditorOptionsSchema),
  field_options: v.optional(SubFieldOptionsSchema),
  files: v.optional(
    v.pipe(
      v.array(v.file()),
      v.description(
        'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
      ),
    ),
  ),
  file_urls: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
      ),
    ),
  ),
  force_signer_roles: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Provide users the ability to review/edit the template signer roles.'),
  ),
  force_subject_message: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Provide users the ability to review/edit the template subject and message.'),
  ),
  hold_request: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
    ),
  ),
  is_for_embedded_signing: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(5000)),
      v.description('The custom message in the email that will be sent to the signers.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
    ),
  ),
  preview_only: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
    ),
  ),
  requester_email_address: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description(
      'The email address of the user that should be designated as the requester of this draft.',
    ),
  ),
  requesting_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The URL you want signers redirected to after they successfully request a signature.',
      ),
    ),
  ),
  show_preview: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
    ),
  ),
  show_progress_stepper: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    ),
  ),
  signers: v.optional(
    v.pipe(
      v.array(SubUnclaimedDraftTemplateSignerSchema),
      v.description('Add Signers to your Templated-based Signature Request.'),
    ),
  ),
  signing_options: v.optional(SubSigningOptionsSchema),
  signing_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL you want signers redirected to after they successfully sign.'),
    ),
  ),
  skip_me_now: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The subject in the email that will be sent to the signers.'),
    ),
  ),
  template_ids: v.pipe(
    v.array(v.string()),
    v.description(
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
  title: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The title you want to assign to the SignatureRequest.'),
    ),
  ),
  populate_auto_fill_fields: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
    ),
  ),
  allow_ccs: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
    ),
  ),
})

export type UnclaimedDraftCreateEmbeddedWithTemplateRequest = v.InferOutput<
  typeof UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema
>

export const UnclaimedDraftEditAndResendRequestSchema = v.object({
  client_id: v.pipe(
    v.string(),
    v.description(
      'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    ),
  ),
  editor_options: v.optional(SubEditorOptionsSchema),
  is_for_embedded_signing: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'The request created from this draft will also be signable in embedded mode if set to `true`.',
      ),
    ),
  ),
  requester_email_address: v.optional(
    v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
      ),
    ),
  ),
  requesting_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The URL you want signers redirected to after they successfully request a signature.',
      ),
    ),
  ),
  show_progress_stepper: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
    ),
  ),
  signing_redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL you want signers redirected to after they successfully sign.'),
    ),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
    ),
  ),
})

export type UnclaimedDraftEditAndResendRequest = v.InferOutput<
  typeof UnclaimedDraftEditAndResendRequestSchema
>

export const AccountApiKeyResponseSchema = v.object({
  api_key_id: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
    v.description('The ID of the API key.'),
  ),
  account_id: v.pipe(v.string(), v.description('The ID of the account that owns the API key.')),
  name: v.pipe(v.string(), v.description('The name of the API key.')),
  secret: v.pipe(
    v.pipe(v.string(), v.codePoints(64)),
    v.description('The API key secret. Returned only when the key is created.'),
    v.metadata({ readOnly: true }),
  ),
  is_primary: v.pipe(v.boolean(), v.description("Whether this is the account's primary API key.")),
  last_used_at: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
      ),
    ),
  ),
  created_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('When the API key was created, as a Unix timestamp.'),
  ),
  updated_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('When the API key was last updated, as a Unix timestamp.'),
  ),
})

export type AccountApiKeyResponse = v.InferOutput<typeof AccountApiKeyResponseSchema>

export const WarningResponseSchema = v.pipe(
  v.object({
    warning_msg: v.pipe(v.string(), v.description('Warning message')),
    warning_name: v.pipe(v.string(), v.description('Warning name')),
  }),
  v.description('A list of warnings.'),
)

export type WarningResponse = v.InferOutput<typeof WarningResponseSchema>

export const AccountApiKeyCreateResponseSchema = v.object({
  api_key: AccountApiKeyResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type AccountApiKeyCreateResponse = v.InferOutput<typeof AccountApiKeyCreateResponseSchema>

export const AccountApiKeySummaryResponseSchema = v.object({
  api_key_id: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
    v.description('The ID of the API key.'),
  ),
  account_id: v.pipe(v.string(), v.description('The ID of the account that owns the API key.')),
  name: v.pipe(v.nullable(v.string()), v.description('The name of the API key.')),
  is_primary: v.pipe(v.boolean(), v.description("Whether this is the account's primary API key.")),
  last_used_at: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
    ),
  ),
  created_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('When the API key was created, as a Unix timestamp.'),
  ),
  updated_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('When the API key was last updated, as a Unix timestamp.'),
  ),
})

export type AccountApiKeySummaryResponse = v.InferOutput<typeof AccountApiKeySummaryResponseSchema>

export const AccountApiKeyGetResponseSchema = v.object({
  api_key: AccountApiKeySummaryResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type AccountApiKeyGetResponse = v.InferOutput<typeof AccountApiKeyGetResponseSchema>

export const AccountApiKeyListResponseSchema = v.object({
  api_keys: v.pipe(
    v.array(AccountApiKeySummaryResponseSchema),
    v.description('The API keys on the account.'),
  ),
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type AccountApiKeyListResponse = v.InferOutput<typeof AccountApiKeyListResponseSchema>

export const AccountResponseQuotasSchema = v.pipe(
  v.partial(
    v.object({
      api_signature_requests_left: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('API signature requests remaining.'),
      ),
      documents_left: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Signature requests remaining.'),
      ),
      templates_total: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Total API templates allowed.'),
      ),
      templates_left: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('API templates remaining.'),
      ),
      sms_verifications_left: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('SMS verifications remaining.'),
      ),
      num_fax_pages_left: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of fax pages left'),
      ),
    }),
  ),
  v.description('Details concerning remaining monthly quotas.'),
)

export type AccountResponseQuotas = v.InferOutput<typeof AccountResponseQuotasSchema>

export const AccountResponseUsageSchema = v.pipe(
  v.partial(
    v.object({
      fax_pages_sent: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of fax pages sent'),
      ),
    }),
  ),
  v.description('Details concerning monthly usage'),
)

export type AccountResponseUsage = v.InferOutput<typeof AccountResponseUsageSchema>

export const AccountResponseSettingsSchema = v.pipe(
  v.partial(
    v.object({
      signer_access_codes: v.pipe(
        v.boolean(),
        v.description(
          'Returns `true` if _Custom access codes_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
        ),
      ),
      sms_delivery: v.pipe(
        v.boolean(),
        v.description(
          'Returns `true` if _Text message_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
        ),
      ),
      sms_authentication: v.pipe(
        v.boolean(),
        v.description(
          'Returns `true` if _Signer authentication_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
        ),
      ),
    }),
  ),
  v.description('Subset of configured settings'),
)

export type AccountResponseSettings = v.InferOutput<typeof AccountResponseSettingsSchema>

export const AccountResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.string(), v.description('The ID of the Account')),
    email_address: v.pipe(
      v.string(),
      v.description('The email address associated with the Account.'),
    ),
    is_locked: v.pipe(
      v.boolean(),
      v.description(
        'Returns `true` if the user has been locked out of their account by a team admin.',
      ),
    ),
    is_paid_hs: v.pipe(
      v.boolean(),
      v.description('Returns `true` if the user has a paid Dropbox Sign account.'),
    ),
    is_paid_hf: v.pipe(
      v.boolean(),
      v.description('Returns `true` if the user has a paid HelloFax account.'),
    ),
    quotas: AccountResponseQuotasSchema,
    callback_url: v.pipe(
      v.nullable(v.string()),
      v.description('The URL that Dropbox Sign events will `POST` to.'),
    ),
    role_code: v.pipe(v.nullable(v.string()), v.description('The membership role for the team.')),
    team_id: v.pipe(
      v.nullable(v.string()),
      v.description('The id of the team account belongs to.'),
    ),
    locale: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
      ),
    ),
    usage: AccountResponseUsageSchema,
    settings: AccountResponseSettingsSchema,
  }),
)

export type AccountResponse = v.InferOutput<typeof AccountResponseSchema>

export const OAuthTokenResponseSchema = v.partial(
  v.object({
    access_token: v.string(),
    token_type: v.string(),
    refresh_token: v.string(),
    expires_in: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of seconds until the `access_token` expires. Uses epoch time.'),
    ),
    state: v.nullable(v.string()),
  }),
)

export type OAuthTokenResponse = v.InferOutput<typeof OAuthTokenResponseSchema>

export const AccountCreateResponseSchema = v.object({
  account: AccountResponseSchema,
  oauth_data: v.optional(OAuthTokenResponseSchema),
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type AccountCreateResponse = v.InferOutput<typeof AccountCreateResponseSchema>

export const AccountGetResponseSchema = v.object({
  account: AccountResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type AccountGetResponse = v.InferOutput<typeof AccountGetResponseSchema>

export const SettingLockResponseSchema = v.object({
  mode: TeamSettingLockSchema,
  source: v.picklist(['team', 'parent_team', 'default']),
})

export type SettingLockResponse = v.InferOutput<typeof SettingLockResponseSchema>

export const SettingResponseSchema = v.object({
  value: v.pipe(
    v.nullable(v.any()),
    v.description('Current value of the setting. Null when the setting has no value.'),
  ),
  is_inherited: v.boolean(),
  source: v.picklist(['account', 'team', 'parent_team', 'default']),
  type: v.picklist(['boolean', 'integer', 'string', 'array']),
  writable: v.boolean(),
  lock: SettingLockResponseSchema,
})

export type SettingResponse = v.InferOutput<typeof SettingResponseSchema>

export const AccountSettingsResponseSettingsSchema = v.strictObject({
  company: v.pipe(
    SettingResponseSchema,
    v.description('Company name associated with this account or team.'),
  ),
  custom_signing_redirect_enabled: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
    ),
  ),
  custom_signing_redirect_url: v.pipe(
    SettingResponseSchema,
    v.description(
      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
    ),
  ),
  custom_tagline: v.pipe(
    SettingResponseSchema,
    v.description('Company tagline shown with the account or team branding.'),
  ),
  date_format: v.pipe(
    SettingResponseSchema,
    v.description(
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
    ),
  ),
  is_signature_reminders_enabled: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
    ),
  ),
  request_email_from: v.pipe(
    SettingResponseSchema,
    v.description(
      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
    ),
  ),
  request_email_signature: v.pipe(
    SettingResponseSchema,
    v.description('Text appended to the end of signature request emails.'),
  ),
  required_signature_types: v.pipe(
    SettingResponseSchema,
    v.description('Signature creation methods a signer is allowed to use.'),
  ),
  should_enable_tamper_proof: v.pipe(
    SettingResponseSchema,
    v.description('Whether a tamper-proof seal is applied to sent signature requests.'),
  ),
  should_include_distinct_pdfs: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
    ),
  ),
  should_offer_signer_access_code: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether senders can require a custom access code before a signer can open a document.',
    ),
  ),
  should_offer_signer_sms_authentication: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether senders can require a text-message verification code before a signer can open a document.',
    ),
  ),
  should_remove_document_id: v.pipe(
    SettingResponseSchema,
    v.description('Whether the document ID is removed from all pages of sent documents.'),
  ),
  is_notify_on_sign_enabled: v.pipe(
    SettingResponseSchema,
    v.description('Whether to notify the account when someone signs a document it sent.'),
  ),
  is_notify_on_view_enabled: v.pipe(
    SettingResponseSchema,
    v.description('Whether to notify the account when someone opens a document it sent.'),
  ),
  should_autocomplete: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether values entered in text fields are saved and suggested for future signature requests.',
    ),
  ),
  should_include_requested_pdfs: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether to email the account a PDF copy when a signature request it sent is completed.',
    ),
  ),
  should_include_requested_pdfs_for_others: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
    ),
  ),
  should_include_sent_doc_pdfs: v.pipe(
    SettingResponseSchema,
    v.description('Whether to email the account a PDF copy when it sends a document.'),
  ),
  should_include_sent_doc_pdfs_for_others: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
    ),
  ),
  should_send_daily_summary: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether to send the account a daily email summarizing outstanding signature requests.',
    ),
  ),
  should_send_embedded_signature_conf_emails: v.pipe(
    SettingResponseSchema,
    v.description('Whether to notify the account when it signs a document on a third-party site.'),
  ),
  should_send_ordered_sr_email: v.pipe(
    SettingResponseSchema,
    v.description('Whether to notify all parties when an ordered signature request starts.'),
  ),
  should_send_outbound_conf_emails: v.pipe(
    SettingResponseSchema,
    v.description('Whether to notify the account when it signs and sends a document.'),
  ),
  template_link_signature_emails_enabled: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether to notify the account when someone signs a document sent by its team through a template link.',
    ),
  ),
})

export type AccountSettingsResponseSettings = v.InferOutput<
  typeof AccountSettingsResponseSettingsSchema
>

export const AccountSettingsResponseSchema = v.object({
  account_id: v.string(),
  settings: AccountSettingsResponseSettingsSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type AccountSettingsResponse = v.InferOutput<typeof AccountSettingsResponseSchema>

export const AccountVerifyResponseAccountSchema = v.partial(
  v.object({
    email_address: v.pipe(
      v.string(),
      v.description('The email address associated with the Account.'),
    ),
  }),
)

export type AccountVerifyResponseAccount = v.InferOutput<typeof AccountVerifyResponseAccountSchema>

export const AccountVerifyResponseSchema = v.partial(
  v.object({
    account: AccountVerifyResponseAccountSchema,
    warnings: v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  }),
)

export type AccountVerifyResponse = v.InferOutput<typeof AccountVerifyResponseSchema>

export const ApiAppResponseOAuthSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        callback_url: v.pipe(v.string(), v.description("The app's OAuth callback URL.")),
        secret: v.pipe(
          v.nullable(v.string()),
          v.description("The app's OAuth secret, or null if the app does not belong to user."),
        ),
        scopes: v.pipe(
          v.array(v.string()),
          v.description('Array of OAuth scopes used by the app.'),
        ),
        charges_users: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating whether the app owner or the account granting permission is billed for OAuth requests.',
          ),
        ),
      }),
    ),
  ),
  v.description(
    "An object describing the app's OAuth properties, or null if OAuth is not configured for the app.",
  ),
)

export type ApiAppResponseOAuth = v.InferOutput<typeof ApiAppResponseOAuthSchema>

export const ApiAppResponseOptionsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        can_insert_everywhere: v.pipe(
          v.boolean(),
          v.description(
            'Boolean denoting if signers can "Insert Everywhere" in one click while signing a document',
          ),
        ),
      }),
    ),
  ),
  v.description('An object with options that override account settings.'),
)

export type ApiAppResponseOptions = v.InferOutput<typeof ApiAppResponseOptionsSchema>

export const ApiAppResponseOwnerAccountSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(v.string(), v.description("The owner account's ID")),
      email_address: v.pipe(v.string(), v.description("The owner account's email address")),
    }),
  ),
  v.description("An object describing the app's owner"),
)

export type ApiAppResponseOwnerAccount = v.InferOutput<typeof ApiAppResponseOwnerAccountSchema>

export const ApiAppResponseWhiteLabelingOptionsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        header_background_color: v.string(),
        legal_version: v.string(),
        link_color: v.string(),
        page_background_color: v.string(),
        primary_button_color: v.string(),
        primary_button_color_hover: v.string(),
        primary_button_text_color: v.string(),
        primary_button_text_color_hover: v.string(),
        secondary_button_color: v.string(),
        secondary_button_color_hover: v.string(),
        secondary_button_text_color: v.string(),
        secondary_button_text_color_hover: v.string(),
        text_color1: v.string(),
        text_color2: v.string(),
      }),
    ),
  ),
  v.description("An object with options to customize the app's signer page"),
)

export type ApiAppResponseWhiteLabelingOptions = v.InferOutput<
  typeof ApiAppResponseWhiteLabelingOptionsSchema
>

export const ApiAppResponseSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.nullable(v.string()),
        v.description("The app's callback URL (for events)"),
      ),
      client_id: v.pipe(v.string(), v.description("The app's client id")),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time that the app was created'),
      ),
      domains: v.pipe(
        v.array(v.string()),
        v.description('The domain name(s) associated with the app'),
      ),
      name: v.pipe(v.string(), v.description('The name of the app')),
      is_approved: v.pipe(
        v.boolean(),
        v.description('Boolean to indicate if the app has been approved'),
      ),
      oauth: ApiAppResponseOAuthSchema,
      options: ApiAppResponseOptionsSchema,
      owner_account: ApiAppResponseOwnerAccountSchema,
      white_labeling_options: ApiAppResponseWhiteLabelingOptionsSchema,
    }),
  ),
  v.description('Contains information about an API App.'),
)

export type ApiAppResponse = v.InferOutput<typeof ApiAppResponseSchema>

export const ApiAppGetResponseSchema = v.object({
  api_app: ApiAppResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type ApiAppGetResponse = v.InferOutput<typeof ApiAppGetResponseSchema>

export const ListInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      num_pages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages available.'),
      ),
      num_results: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Total number of objects available.'),
      ),
      page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of the page being returned.'),
      ),
      page_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Objects returned per page.'),
      ),
    }),
  ),
  v.description('Contains pagination information about the data returned.'),
)

export type ListInfoResponse = v.InferOutput<typeof ListInfoResponseSchema>

export const ApiAppListResponseSchema = v.object({
  api_apps: v.pipe(
    v.array(ApiAppResponseSchema),
    v.description('Contains information about API Apps.'),
  ),
  list_info: ListInfoResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type ApiAppListResponse = v.InferOutput<typeof ApiAppListResponseSchema>

export const BulkSendJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      bulk_send_job_id: v.pipe(v.nullable(v.string()), v.description('The id of the BulkSendJob.')),
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total amount of Signature Requests queued for sending.'),
      ),
      is_creator: v.pipe(
        v.boolean(),
        v.description(
          "True if you are the owner of this BulkSendJob, false if it's been shared with you by a team member.",
        ),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time that the BulkSendJob was created.'),
      ),
    }),
  ),
  v.description(
    'Contains information about the BulkSendJob such as when it was created and how many signature requests are queued.',
  ),
)

export type BulkSendJobResponse = v.InferOutput<typeof BulkSendJobResponseSchema>

export const SignatureRequestResponseCustomFieldBaseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description(
        "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the Custom Field.')),
    required: v.optional(
      v.pipe(v.boolean(), v.description('A boolean value denoting if this field is required.')),
    ),
    api_id: v.optional(v.pipe(v.string(), v.description('The unique ID for this field.'))),
    editor: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The name of the Role that is able to edit this field.'),
      ),
    ),
  }),
  v.description(
    'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
  ),
)

export type SignatureRequestResponseCustomFieldBase = v.InferOutput<
  typeof SignatureRequestResponseCustomFieldBaseSchema
>

export const SignatureRequestResponseAttachmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique ID for this attachment.')),
    signer: v.pipe(v.string(), v.description('The Signer this attachment is assigned to.')),
    name: v.pipe(v.string(), v.description('The name of this attachment.')),
    required: v.pipe(
      v.boolean(),
      v.description('A boolean value denoting if this attachment is required.'),
    ),
    instructions: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Instructions for Signer.')),
    ),
    uploaded_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Timestamp when attachment was uploaded by Signer.'),
      ),
    ),
  }),
  v.description('Signer attachments.'),
)

export type SignatureRequestResponseAttachment = v.InferOutput<
  typeof SignatureRequestResponseAttachmentSchema
>

export const SignatureRequestResponseDataBaseSchema = v.pipe(
  v.partial(
    v.object({
      api_id: v.pipe(v.string(), v.description('The unique ID for this field.')),
      signature_id: v.pipe(
        v.string(),
        v.description('The ID of the signature to which this response is linked.'),
      ),
      name: v.pipe(v.string(), v.description('The name of the form field.')),
      required: v.pipe(
        v.boolean(),
        v.description('A boolean value denoting if this field is required.'),
      ),
      type: v.string(),
    }),
  ),
  v.description(
    'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
  ),
)

export type SignatureRequestResponseDataBase = v.InferOutput<
  typeof SignatureRequestResponseDataBaseSchema
>

export const SignatureRequestResponseSignaturesSchema = v.pipe(
  v.partial(
    v.object({
      signature_id: v.pipe(v.string(), v.description('Signature identifier.')),
      signer_group_guid: v.pipe(v.nullable(v.string()), v.description('Signer Group GUID')),
      signer_email_address: v.pipe(v.string(), v.description('The email address of the signer.')),
      signer_name: v.pipe(v.nullable(v.string()), v.description('The name of the signer.')),
      signer_role: v.pipe(v.nullable(v.string()), v.description('The role of the signer.')),
      order: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('If signer order is assigned this is the 0-based index for this signer.'),
      ),
      status_code: v.pipe(
        v.string(),
        v.description(
          'The current status of the signature. eg: awaiting_signature, signed, declined.',
        ),
      ),
      decline_reason: v.pipe(
        v.nullable(v.string()),
        v.description('The reason provided by the signer for declining the request.'),
      ),
      signed_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Time that the document was signed or null.'),
      ),
      last_viewed_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The time that the document was last viewed by this signer or null.'),
      ),
      last_reminded_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The time the last reminder email was sent to the signer or null.'),
      ),
      has_pin: v.pipe(
        v.boolean(),
        v.description('Boolean to indicate whether this signature requires a PIN to access.'),
      ),
      has_sms_auth: v.pipe(
        v.nullable(v.boolean()),
        v.description('Boolean to indicate whether this signature has SMS authentication enabled.'),
      ),
      has_sms_delivery: v.pipe(
        v.nullable(v.boolean()),
        v.description('Boolean to indicate whether this signature has SMS delivery enabled.'),
      ),
      sms_phone_number: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The SMS phone number used for authentication or signature request delivery.',
        ),
      ),
      reassigned_by: v.pipe(
        v.nullable(v.string()),
        v.description('Email address of original signer who reassigned to this signer.'),
      ),
      reassignment_reason: v.pipe(
        v.nullable(v.string()),
        v.description('Reason provided by original signer who reassigned to this signer.'),
      ),
      reassigned_from: v.pipe(
        v.nullable(v.string()),
        v.description('Previous signature identifier.'),
      ),
      error: v.pipe(
        v.nullable(v.string()),
        v.description('Error message pertaining to this signer, or null.'),
      ),
    }),
  ),
  v.description('An array of signature objects, 1 for each signer.'),
)

export type SignatureRequestResponseSignatures = v.InferOutput<
  typeof SignatureRequestResponseSignaturesSchema
>

export const SignatureRequestResponseSchema = v.pipe(
  v.object({
    test_mode: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this is a test signature request. Test requests have no legal value. Defaults to `false`.',
      ),
    ),
    signature_request_id: v.optional(
      v.pipe(v.string(), v.description('The id of the SignatureRequest.')),
    ),
    requester_email_address: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The email address of the initiator of the SignatureRequest.'),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('The title the specified Account uses for the SignatureRequest.'),
      ),
    ),
    original_title: v.optional(v.pipe(v.string(), v.description('Default Label for account.'))),
    subject: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The subject in the email that was initially sent to the signers.'),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The custom message in the email that was initially sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description('The metadata attached to the signature request.'),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time the signature request was created.'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The time when the signature request will expire unsigned signatures. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
    is_complete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not the SignatureRequest has been fully executed by all signers.',
        ),
      ),
    ),
    is_declined: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not the SignatureRequest has been declined by a signer.'),
      ),
    ),
    has_error: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not an error occurred (either during the creation of the SignatureRequest or during one of the signings).',
        ),
      ),
    ),
    files_url: v.optional(
      v.pipe(
        v.string(),
        v.description("The URL where a copy of the request's documents can be downloaded."),
      ),
    ),
    signing_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL where a signer, after authenticating, can sign the documents. This should only be used by users with existing Dropbox Sign accounts as they will be required to log in before signing.',
        ),
      ),
    ),
    details_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL where the requester and the signers can view the current status of the SignatureRequest.',
        ),
      ),
    ),
    cc_email_addresses: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'A list of email addresses that were CCed on the SignatureRequest. They will receive a copy of the final PDF once all the signers have signed.',
        ),
      ),
    ),
    signing_redirect_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The URL you want the signer redirected to after they successfully sign.'),
      ),
    ),
    final_copy_uri: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The path where the completed document can be downloaded'),
      ),
    ),
    template_ids: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Templates IDs used in this SignatureRequest (if any).'),
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.nullable(v.array(SignatureRequestResponseCustomFieldBaseSchema)),
        v.description(
          'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
        ),
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.nullable(v.array(SignatureRequestResponseAttachmentSchema)),
        v.description('Signer attachments.'),
      ),
    ),
    response_data: v.optional(
      v.pipe(
        v.nullable(v.array(SignatureRequestResponseDataBaseSchema)),
        v.description(
          'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
        ),
      ),
    ),
    signatures: v.optional(
      v.pipe(
        v.array(SignatureRequestResponseSignaturesSchema),
        v.description('An array of signature objects, 1 for each signer.'),
      ),
    ),
    bulk_send_job_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the Bulk Send job which sent the signature request, if applicable.',
        ),
      ),
    ),
  }),
  v.description('Contains information about a signature request.'),
)

export type SignatureRequestResponse = v.InferOutput<typeof SignatureRequestResponseSchema>

export const BulkSendJobGetResponseSignatureRequestsSchema = v.intersect([
  SignatureRequestResponseSchema,
  v.partial(
    v.object({
      bulk_send_job_id: v.pipe(v.string(), v.description('The id of the BulkSendJob.')),
      metadata: v.pipe(
        v.record(v.string(), v.any()),
        v.description('The metadata attached to the signature request.'),
      ),
    }),
  ),
])

export type BulkSendJobGetResponseSignatureRequests = v.InferOutput<
  typeof BulkSendJobGetResponseSignatureRequestsSchema
>

export const BulkSendJobGetResponseSchema = v.object({
  bulk_send_job: BulkSendJobResponseSchema,
  list_info: ListInfoResponseSchema,
  signature_requests: v.pipe(
    v.array(BulkSendJobGetResponseSignatureRequestsSchema),
    v.description('Contains information about the Signature Requests sent in bulk.'),
  ),
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type BulkSendJobGetResponse = v.InferOutput<typeof BulkSendJobGetResponseSchema>

export const BulkSendJobListResponseSchema = v.object({
  bulk_send_jobs: v.pipe(
    v.array(BulkSendJobResponseSchema),
    v.description('Contains a list of BulkSendJobs that the API caller has access to.'),
  ),
  list_info: ListInfoResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type BulkSendJobListResponse = v.InferOutput<typeof BulkSendJobListResponseSchema>

export const BulkSendJobSendResponseSchema = v.object({
  bulk_send_job: BulkSendJobResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type BulkSendJobSendResponse = v.InferOutput<typeof BulkSendJobSendResponseSchema>

export const ErrorResponseErrorSchema = v.pipe(
  v.object({
    error_msg: v.pipe(v.string(), v.description('Message describing an error.')),
    error_path: v.optional(v.pipe(v.string(), v.description('Path at which an error occurred.'))),
    error_name: v.pipe(
      v.string(),
      v.description(
        'Name of the error. See the `x-error-codes` catalog in openapi file for a complete list of possible error codes with detailed information including HTTP status codes, causes, remediation steps, and retry guidance.',
      ),
    ),
  }),
  v.description('Contains information about an error that occurred.'),
)

export type ErrorResponseError = v.InferOutput<typeof ErrorResponseErrorSchema>

export const DocumentFieldDetectionResponseDetectionResultSchema = v.object({
  document_hash: v.pipe(
    v.pipe(v.string(), v.codePoints(64)),
    v.description('The SHA-256 hash of the analyzed document.'),
  ),
  detection_mode: v.pipe(
    v.union([
      v.pipe(
        v.pipe(v.string(), v.regex(/^annotations$/)),
        v.metadata({ examples: ['annotations'] }),
      ),
      v.pipe(v.pipe(v.string(), v.regex(/^text_tags$/)), v.metadata({ examples: ['text_tags'] })),
    ]),
    v.description(
      'The field detection method used to analyze the document: `annotations` or `text_tags`.',
    ),
  ),
  page_count: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('The total number of pages in the document.'),
  ),
  pages_analyzed: v.pipe(
    v.string(),
    v.description(
      'The zero-based page indexes analyzed, represented by the requested `page_range`, or `all` when every page was analyzed.',
    ),
    v.metadata({ examples: ['all'] }),
  ),
  detected_at: v.pipe(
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
    v.description('The Unix timestamp when the field detection result was generated.'),
  ),
  form_fields_per_document: v.pipe(
    v.array(SubFormFieldsPerDocumentBaseSchema),
    v.description(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  ),
  form_field_groups: v.pipe(
    v.array(SubFormFieldGroupSchema),
    v.description(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  ),
  warnings: v.pipe(
    v.array(WarningResponseSchema),
    v.description('Non-fatal issues encountered during field detection.'),
  ),
  errors: v.pipe(
    v.array(ErrorResponseErrorSchema),
    v.description(
      'Errors encountered during field detection. Successfully detected fields may still be included in the response.',
    ),
  ),
  suggestions: v.pipe(
    v.array(v.string()),
    v.description('Suggestions for improving the field detection results.'),
  ),
})

export type DocumentFieldDetectionResponseDetectionResult = v.InferOutput<
  typeof DocumentFieldDetectionResponseDetectionResultSchema
>

export const DocumentFieldDetectionResponseSchema = v.object({
  detection_result: DocumentFieldDetectionResponseDetectionResultSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type DocumentFieldDetectionResponse = v.InferOutput<
  typeof DocumentFieldDetectionResponseSchema
>

export const EmbeddedEditUrlResponseEmbeddedSchema = v.pipe(
  v.partial(
    v.object({
      edit_url: v.pipe(
        v.string(),
        v.description('A template url that can be opened in an iFrame.'),
      ),
      expires_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The specific time that the the `edit_url` link expires, in epoch.'),
      ),
    }),
  ),
  v.description('An embedded template object.'),
)

export type EmbeddedEditUrlResponseEmbedded = v.InferOutput<
  typeof EmbeddedEditUrlResponseEmbeddedSchema
>

export const EmbeddedEditUrlResponseSchema = v.object({
  embedded: EmbeddedEditUrlResponseEmbeddedSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type EmbeddedEditUrlResponse = v.InferOutput<typeof EmbeddedEditUrlResponseSchema>

export const EmbeddedSignUrlResponseEmbeddedSchema = v.pipe(
  v.partial(
    v.object({
      sign_url: v.pipe(
        v.string(),
        v.description('A signature url that can be opened in an iFrame.'),
      ),
      expires_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The specific time that the the `sign_url` link expires, in epoch.'),
      ),
    }),
  ),
  v.description('An object that contains necessary information to set up embedded signing.'),
)

export type EmbeddedSignUrlResponseEmbedded = v.InferOutput<
  typeof EmbeddedSignUrlResponseEmbeddedSchema
>

export const EmbeddedSignUrlResponseSchema = v.object({
  embedded: EmbeddedSignUrlResponseEmbeddedSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type EmbeddedSignUrlResponse = v.InferOutput<typeof EmbeddedSignUrlResponseSchema>

export const ErrorResponseSchema = v.object({ error: ErrorResponseErrorSchema })

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const FaxResponseTransmissionSchema = v.object({
  recipient: v.pipe(v.string(), v.description('Fax Transmission Recipient')),
  status_code: v.pipe(
    v.picklist([
      'success',
      'transmitting',
      'error_could_not_fax',
      'error_unknown',
      'error_busy',
      'error_no_answer',
      'error_disconnected',
      'error_bad_destination',
    ]),
    v.description('Fax Transmission Status Code'),
  ),
  sent_at: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Fax Transmission Sent Timestamp')),
  ),
})

export type FaxResponseTransmission = v.InferOutput<typeof FaxResponseTransmissionSchema>

export const FaxResponseSchema = v.object({
  fax_id: v.pipe(v.string(), v.description('Fax ID')),
  title: v.pipe(v.string(), v.description('Fax Title')),
  original_title: v.pipe(v.string(), v.description('Fax Original Title')),
  subject: v.optional(v.pipe(v.nullable(v.string()), v.description('Fax Subject'))),
  message: v.optional(v.pipe(v.nullable(v.string()), v.description('Fax Message'))),
  metadata: v.pipe(v.record(v.string(), v.any()), v.description('Fax Metadata')),
  created_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Fax Created At Timestamp')),
  sender: v.pipe(v.string(), v.description('Fax Sender Email')),
  files_url: v.pipe(v.string(), v.description('Fax Files URL')),
  final_copy_uri: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The path where the completed document can be downloaded'),
    ),
  ),
  transmissions: v.pipe(
    v.array(FaxResponseTransmissionSchema),
    v.description('Fax Transmissions List'),
  ),
  test_mode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Whether this is a test fax. Test faxes are not delivered to the recipient. Defaults to `false`.',
    ),
  ),
})

export type FaxResponse = v.InferOutput<typeof FaxResponseSchema>

export const FaxGetResponseSchema = v.object({
  fax: FaxResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type FaxGetResponse = v.InferOutput<typeof FaxGetResponseSchema>

export const FaxLineResponseFaxLineSchema = v.partial(
  v.object({
    number: v.pipe(v.string(), v.description('Number')),
    created_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Created at')),
    updated_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('Updated at')),
    accounts: v.array(AccountResponseSchema),
  }),
)

export type FaxLineResponseFaxLine = v.InferOutput<typeof FaxLineResponseFaxLineSchema>

export const FaxLineResponseSchema = v.object({
  fax_line: FaxLineResponseFaxLineSchema,
  warnings: v.optional(WarningResponseSchema),
})

export type FaxLineResponse = v.InferOutput<typeof FaxLineResponseSchema>

export const FaxLineAreaCodeGetResponseSchema = v.object({
  area_codes: v.array(v.pipe(v.number(), v.integer())),
})

export type FaxLineAreaCodeGetResponse = v.InferOutput<typeof FaxLineAreaCodeGetResponseSchema>

export const FaxLineListResponseSchema = v.object({
  list_info: ListInfoResponseSchema,
  fax_lines: v.array(FaxLineResponseFaxLineSchema),
  warnings: v.optional(WarningResponseSchema),
})

export type FaxLineListResponse = v.InferOutput<typeof FaxLineListResponseSchema>

export const FaxListResponseSchema = v.object({
  faxes: v.array(FaxResponseSchema),
  list_info: ListInfoResponseSchema,
})

export type FaxListResponse = v.InferOutput<typeof FaxListResponseSchema>

export const FileResponseSchema = v.object({
  file_url: v.pipe(v.string(), v.description('URL to the file.')),
  expires_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('When the link expires.')),
})

export type FileResponse = v.InferOutput<typeof FileResponseSchema>

export const FileResponseDataUriSchema = v.object({
  data_uri: v.pipe(v.string(), v.description('File as base64 encoded string.')),
})

export type FileResponseDataUri = v.InferOutput<typeof FileResponseDataUriSchema>

export const ReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      success: v.pipe(
        v.string(),
        v.description("A message indicating the requested operation's success"),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('The (inclusive) start date for the report data in MM/DD/YYYY format.'),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('The (inclusive) end date for the report data in MM/DD/YYYY format.'),
      ),
      report_type: v.pipe(
        v.array(v.picklist(['user_activity', 'document_status', 'sms_activity', 'fax_usage'])),
        v.description(
          'The type(s) of the report you are requesting. Allowed values are "user_activity" and "document_status". User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
        ),
      ),
    }),
  ),
  v.description('Contains information about the report request.'),
)

export type ReportResponse = v.InferOutput<typeof ReportResponseSchema>

export const ReportCreateResponseSchema = v.object({
  report: ReportResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type ReportCreateResponse = v.InferOutput<typeof ReportCreateResponseSchema>

export const SignatureRequestGetResponseSchema = v.object({
  signature_request: SignatureRequestResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type SignatureRequestGetResponse = v.InferOutput<typeof SignatureRequestGetResponseSchema>

export const SignatureRequestListResponseSchema = v.object({
  signature_requests: v.pipe(
    v.array(SignatureRequestResponseSchema),
    v.description('Contains information about signature requests.'),
  ),
  list_info: ListInfoResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type SignatureRequestListResponse = v.InferOutput<typeof SignatureRequestListResponseSchema>

export const SignatureRequestResponseCustomFieldCheckboxSchema = v.pipe(
  v.intersect([
    SignatureRequestResponseCustomFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'checkbox'),
        v.description(
          "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
        ),
      ),
      value: v.optional(v.pipe(v.boolean(), v.description('A true/false for checkbox fields'))),
    }),
  ]),
  v.description('This class extends `SignatureRequestResponseCustomFieldBase`.'),
)

export type SignatureRequestResponseCustomFieldCheckbox = v.InferOutput<
  typeof SignatureRequestResponseCustomFieldCheckboxSchema
>

export const SignatureRequestResponseCustomFieldTextSchema = v.pipe(
  v.intersect([
    SignatureRequestResponseCustomFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'text'),
        v.description(
          "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
        ),
      ),
      value: v.optional(v.pipe(v.string(), v.description('A text string for text fields'))),
    }),
  ]),
  v.description('This class extends `SignatureRequestResponseCustomFieldBase`.'),
)

export type SignatureRequestResponseCustomFieldText = v.InferOutput<
  typeof SignatureRequestResponseCustomFieldTextSchema
>

export const SignatureRequestResponseCustomFieldTypeEnumSchema = v.picklist(['text', 'checkbox'])

export type SignatureRequestResponseCustomFieldTypeEnum = v.InferOutput<
  typeof SignatureRequestResponseCustomFieldTypeEnumSchema
>

export const SignatureRequestResponseDataTypeEnumSchema = v.picklist([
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

export type SignatureRequestResponseDataTypeEnum = v.InferOutput<
  typeof SignatureRequestResponseDataTypeEnumSchema
>

export const SignatureRequestResponseDataValueCheckboxSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(v.optional(v.string(), 'checkbox'), v.description('A yes/no checkbox')),
    value: v.optional(v.pipe(v.boolean(), v.description('The value of the form field.'))),
  }),
])

export type SignatureRequestResponseDataValueCheckbox = v.InferOutput<
  typeof SignatureRequestResponseDataValueCheckboxSchema
>

export const SignatureRequestResponseDataValueCheckboxMergeSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(
      v.optional(v.string(), 'checkbox-merge'),
      v.description('A checkbox field that has default value set by the api'),
    ),
    value: v.optional(v.pipe(v.string(), v.description('The value of the form field.'))),
  }),
])

export type SignatureRequestResponseDataValueCheckboxMerge = v.InferOutput<
  typeof SignatureRequestResponseDataValueCheckboxMergeSchema
>

export const SignatureRequestResponseDataValueDateSignedSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(v.optional(v.string(), 'date_signed'), v.description('A date')),
    value: v.optional(v.pipe(v.string(), v.description('The value of the form field.'))),
  }),
])

export type SignatureRequestResponseDataValueDateSigned = v.InferOutput<
  typeof SignatureRequestResponseDataValueDateSignedSchema
>

export const SignatureRequestResponseDataValueDropdownSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(v.optional(v.string(), 'dropdown'), v.description('An input field for dropdowns')),
    value: v.optional(v.pipe(v.string(), v.description('The value of the form field.'))),
  }),
])

export type SignatureRequestResponseDataValueDropdown = v.InferOutput<
  typeof SignatureRequestResponseDataValueDropdownSchema
>

export const SignatureRequestResponseDataValueInitialsSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(v.optional(v.string(), 'initials'), v.description('An input field for initials')),
    value: v.optional(v.pipe(v.string(), v.description('The value of the form field.'))),
    is_signed: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('This field contains the boolean true if the field is signed.'),
      ),
    ),
  }),
])

export type SignatureRequestResponseDataValueInitials = v.InferOutput<
  typeof SignatureRequestResponseDataValueInitialsSchema
>

export const SignatureRequestResponseDataValueRadioSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(v.optional(v.string(), 'radio'), v.description('An input field for radios')),
    value: v.optional(v.pipe(v.boolean(), v.description('The value of the form field.'))),
  }),
])

export type SignatureRequestResponseDataValueRadio = v.InferOutput<
  typeof SignatureRequestResponseDataValueRadioSchema
>

export const SignatureRequestResponseDataValueSignatureSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(v.optional(v.string(), 'signature'), v.description('A signature input field')),
    value: v.optional(v.pipe(v.string(), v.description('The value of the form field.'))),
    is_signed: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('This field contains the boolean true if the field is signed.'),
      ),
    ),
  }),
])

export type SignatureRequestResponseDataValueSignature = v.InferOutput<
  typeof SignatureRequestResponseDataValueSignatureSchema
>

export const SignatureRequestResponseDataValueTextSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(v.optional(v.string(), 'text'), v.description('A text input field')),
    value: v.optional(v.pipe(v.string(), v.description('The value of the form field.'))),
  }),
])

export type SignatureRequestResponseDataValueText = v.InferOutput<
  typeof SignatureRequestResponseDataValueTextSchema
>

export const SignatureRequestResponseDataValueTextMergeSchema = v.intersect([
  SignatureRequestResponseDataBaseSchema,
  v.object({
    type: v.pipe(
      v.optional(v.string(), 'text-merge'),
      v.description('A text field that has default text set by the api'),
    ),
    value: v.optional(v.pipe(v.string(), v.description('The value of the form field.'))),
  }),
])

export type SignatureRequestResponseDataValueTextMerge = v.InferOutput<
  typeof SignatureRequestResponseDataValueTextMergeSchema
>

export const SignatureRequestSignerExperienceSchema = v.pipe(
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['form_view'].every((key) => key in input)),
  ),
  v.description(
    'Configuration options for modifying the settings of the signer application. Supports changing the form view behavior.',
  ),
)

export type SignatureRequestSignerExperience = v.InferOutput<
  typeof SignatureRequestSignerExperienceSchema
>

export const TeamResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of your Team')),
      accounts: v.array(AccountResponseSchema),
      invited_accounts: v.pipe(
        v.array(AccountResponseSchema),
        v.description(
          'A list of all Accounts that have an outstanding invitation to join your Team. Note that this response is a subset of the response parameters found in `GET /account`.',
        ),
      ),
      invited_emails: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of email addresses that have an outstanding invitation to join your Team and do not yet have a Dropbox Sign account.',
        ),
      ),
      team_id: v.pipe(v.string(), v.description('The id of a team')),
      parent_team_id: v.pipe(
        v.nullable(v.string()),
        v.description("The id of this team's parent team. `null` when the team has no parent."),
      ),
    }),
  ),
  v.description('Contains information about your team and its members'),
)

export type TeamResponse = v.InferOutput<typeof TeamResponseSchema>

export const TeamParentResponseSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        team_id: v.pipe(v.string(), v.description('The id of a team')),
        name: v.pipe(v.string(), v.description('The name of a team')),
      }),
    ),
  ),
  v.description('Information about the parent team if a team has one, set to `null` otherwise.'),
)

export type TeamParentResponse = v.InferOutput<typeof TeamParentResponseSchema>

export const TeamInfoResponseSchema = v.partial(
  v.object({
    team_id: v.pipe(v.string(), v.description('The id of a team')),
    team_parent: TeamParentResponseSchema,
    name: v.pipe(v.string(), v.description('The name of a team')),
    num_members: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of members within a team'),
    ),
    num_sub_teams: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of sub teams within a team'),
    ),
  }),
)

export type TeamInfoResponse = v.InferOutput<typeof TeamInfoResponseSchema>

export const TeamInviteResponseSchema = v.partial(
  v.object({
    email_address: v.pipe(
      v.string(),
      v.description('Email address of the user invited to this team.'),
    ),
    team_id: v.pipe(v.string(), v.description('Id of the team.')),
    role: v.pipe(v.string(), v.description('Role of the user invited to this team.')),
    sent_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when the invitation was sent.'),
    ),
    redeemed_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when the invitation was redeemed.'),
    ),
    expires_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when the invitation is expiring.'),
    ),
  }),
)

export type TeamInviteResponse = v.InferOutput<typeof TeamInviteResponseSchema>

export const TeamMemberResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.string(), v.description('Account id of the team member.')),
    email_address: v.pipe(v.string(), v.description('Email address of the team member.')),
    role: v.pipe(v.string(), v.description('The specific role a member has on the team.')),
  }),
)

export type TeamMemberResponse = v.InferOutput<typeof TeamMemberResponseSchema>

export const TeamSettingsResponseSettingsSchema = v.strictObject({
  company: v.pipe(
    SettingResponseSchema,
    v.description('Company name associated with this account or team.'),
  ),
  custom_signing_redirect_enabled: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
    ),
  ),
  custom_signing_redirect_url: v.pipe(
    SettingResponseSchema,
    v.description(
      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
    ),
  ),
  custom_tagline: v.pipe(
    SettingResponseSchema,
    v.description('Company tagline shown with the account or team branding.'),
  ),
  date_format: v.pipe(
    SettingResponseSchema,
    v.description(
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
    ),
  ),
  is_signature_reminders_enabled: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
    ),
  ),
  request_email_from: v.pipe(
    SettingResponseSchema,
    v.description(
      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
    ),
  ),
  request_email_signature: v.pipe(
    SettingResponseSchema,
    v.description('Text appended to the end of signature request emails.'),
  ),
  required_signature_types: v.pipe(
    SettingResponseSchema,
    v.description('Signature creation methods a signer is allowed to use.'),
  ),
  should_enable_tamper_proof: v.pipe(
    SettingResponseSchema,
    v.description('Whether a tamper-proof seal is applied to sent signature requests.'),
  ),
  should_include_distinct_pdfs: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
    ),
  ),
  should_offer_signer_access_code: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether senders can require a custom access code before a signer can open a document.',
    ),
  ),
  should_offer_signer_sms_authentication: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether senders can require a text-message verification code before a signer can open a document.',
    ),
  ),
  should_remove_document_id: v.pipe(
    SettingResponseSchema,
    v.description('Whether the document ID is removed from all pages of sent documents.'),
  ),
  data_residency: v.pipe(
    SettingResponseSchema,
    v.description("Region where the team's documents are stored at rest."),
  ),
  allow_team_delete_document_for_everyone: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
    ),
  ),
  allow_team_download_csv: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether the sender, in addition to admins, can download document data as a CSV.',
    ),
  ),
  lock_team_template_creation: v.pipe(
    SettingResponseSchema,
    v.description('When enabled, only admins can create and edit templates and template links.'),
  ),
  lock_team_template_gallery: v.pipe(
    SettingResponseSchema,
    v.description('When enabled, only admins can access and use the template gallery.'),
  ),
  self_sign_message: v.pipe(
    SettingResponseSchema,
    v.description(
      'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    ),
  ),
  self_sign_title: v.pipe(
    SettingResponseSchema,
    v.description(
      'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    ),
  ),
  signature_request_message: v.pipe(
    SettingResponseSchema,
    v.description(
      'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
    ),
  ),
  signature_request_title: v.pipe(
    SettingResponseSchema,
    v.description(
      'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
    ),
  ),
  multifactor_auth_app: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
    ),
  ),
  multifactor_auth_sms: v.pipe(
    SettingResponseSchema,
    v.description(
      'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
    ),
  ),
  qualified_esignature_enabled: v.pipe(
    SettingResponseSchema,
    v.description('Whether qualified electronic signatures are enabled for the team.'),
  ),
  sms_signature_delivery: v.pipe(
    SettingResponseSchema,
    v.description('Whether signature requests can be delivered by SMS.'),
  ),
  nom151_enabled: v.pipe(
    SettingResponseSchema,
    v.description('Whether NOM-151 compliance is enabled for the team.'),
  ),
  should_enable_in_person_signing: v.pipe(
    SettingResponseSchema,
    v.description('Whether in-person signing is enabled for the team.'),
  ),
  everyone_has_signed_email: v.pipe(
    SettingResponseSchema,
    v.description('Email address notified when everyone has signed.'),
  ),
  timezone: v.pipe(SettingResponseSchema, v.description("The team's time zone identifier.")),
  notify_cc_recipients_setting: v.pipe(
    SettingResponseSchema,
    v.description('Events for which CC recipients receive notifications.'),
  ),
})

export type TeamSettingsResponseSettings = v.InferOutput<typeof TeamSettingsResponseSettingsSchema>

export const SubTeamResponseSchema = v.partial(
  v.object({
    team_id: v.pipe(v.string(), v.description('The id of a team')),
    name: v.pipe(v.string(), v.description('The name of a team')),
  }),
)

export type SubTeamResponse = v.InferOutput<typeof SubTeamResponseSchema>

export const TemplateResponseSignerRoleSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the Role.')),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('If signer order is assigned this is the 0-based index for this role.'),
    ),
  }),
)

export type TemplateResponseSignerRole = v.InferOutput<typeof TemplateResponseSignerRoleSchema>

export const TemplateResponseCCRoleSchema = v.partial(
  v.object({ name: v.pipe(v.string(), v.description('The name of the Role.')) }),
)

export type TemplateResponseCCRole = v.InferOutput<typeof TemplateResponseCCRoleSchema>

export const TemplateResponseDocumentFieldGroupRuleSchema = v.pipe(
  v.partial(
    v.object({
      requirement: v.pipe(
        v.string(),
        v.description(
          'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
        ),
      ),
      groupLabel: v.pipe(v.string(), v.description('Name of the group')),
    }),
  ),
  v.description(
    'The rule used to validate checkboxes in the form field group. See [checkbox field grouping](/api/reference/constants/#checkbox-field-grouping).',
  ),
)

export type TemplateResponseDocumentFieldGroupRule = v.InferOutput<
  typeof TemplateResponseDocumentFieldGroupRuleSchema
>

export const TemplateResponseDocumentFieldGroupSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the form field group.')),
    rule: TemplateResponseDocumentFieldGroupRuleSchema,
  }),
)

export type TemplateResponseDocumentFieldGroup = v.InferOutput<
  typeof TemplateResponseDocumentFieldGroupSchema
>

export const TemplateResponseDocumentFormFieldBaseSchema = v.pipe(
  v.object({
    api_id: v.optional(v.pipe(v.string(), v.description('A unique id for the form field.'))),
    name: v.optional(v.pipe(v.string(), v.description('The name of the form field.'))),
    type: v.string(),
    signer: v.optional(v.pipe(v.string(), v.description('The signer of the Form Field.'))),
    x: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The horizontal offset in pixels for this form field.'),
      ),
    ),
    y: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The vertical offset in pixels for this form field.'),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The width in pixels of this form field.'),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The height in pixels of this form field.'),
      ),
    ),
    required: v.optional(
      v.pipe(v.boolean(), v.description('Boolean showing whether or not this field is required.')),
    ),
  }),
  v.description('An array of Form Field objects containing the name and type of each named field.'),
)

export type TemplateResponseDocumentFormFieldBase = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldBaseSchema
>

export const TemplateResponseDocumentCustomFieldBaseSchema = v.pipe(
  v.object({
    api_id: v.optional(v.pipe(v.string(), v.description('The unique ID for this field.'))),
    name: v.optional(v.pipe(v.string(), v.description('The name of the Custom Field.'))),
    type: v.string(),
    signer: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The signer of the Custom Field. Can be `null` if field is a merge field (assigned to Sender).',
        ),
      ),
    ),
    x: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The horizontal offset in pixels for this form field.'),
      ),
    ),
    y: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The vertical offset in pixels for this form field.'),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The width in pixels of this form field.'),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The height in pixels of this form field.'),
      ),
    ),
    required: v.optional(
      v.pipe(v.boolean(), v.description('Boolean showing whether or not this field is required.')),
    ),
    group: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
        ),
      ),
    ),
  }),
  v.description('An array of Form Field objects containing the name and type of each named field.'),
)

export type TemplateResponseDocumentCustomFieldBase = v.InferOutput<
  typeof TemplateResponseDocumentCustomFieldBaseSchema
>

export const TemplateResponseDocumentStaticFieldBaseSchema = v.pipe(
  v.object({
    api_id: v.optional(v.pipe(v.string(), v.description('A unique id for the static field.'))),
    name: v.optional(v.pipe(v.string(), v.description('The name of the static field.'))),
    type: v.string(),
    signer: v.pipe(
      v.optional(v.string(), 'me_now'),
      v.description('The signer of the Static Field.'),
    ),
    x: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The horizontal offset in pixels for this static field.'),
      ),
    ),
    y: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The vertical offset in pixels for this static field.'),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The width in pixels of this static field.'),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The height in pixels of this static field.'),
      ),
    ),
    required: v.optional(
      v.pipe(v.boolean(), v.description('Boolean showing whether or not this field is required.')),
    ),
    group: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
        ),
      ),
    ),
  }),
  v.description(
    'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
  ),
)

export type TemplateResponseDocumentStaticFieldBase = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldBaseSchema
>

export const TemplateResponseDocumentSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the associated file.')),
    index: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Document ordering, the lowest index is displayed first and the highest last (0-based indexing).',
      ),
    ),
    field_groups: v.pipe(
      v.array(TemplateResponseDocumentFieldGroupSchema),
      v.description('An array of Form Field Group objects.'),
    ),
    form_fields: v.pipe(
      v.array(TemplateResponseDocumentFormFieldBaseSchema),
      v.description(
        'An array of Form Field objects containing the name and type of each named field.',
      ),
    ),
    custom_fields: v.pipe(
      v.array(TemplateResponseDocumentCustomFieldBaseSchema),
      v.description(
        'An array of Form Field objects containing the name and type of each named field.',
      ),
    ),
    static_fields: v.pipe(
      v.array(TemplateResponseDocumentStaticFieldBaseSchema),
      v.description(
        'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
      ),
    ),
  }),
)

export type TemplateResponseDocument = v.InferOutput<typeof TemplateResponseDocumentSchema>

export const TemplateResponseAccountQuotaSchema = v.pipe(
  v.partial(
    v.object({
      templates_left: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('API templates remaining.'),
      ),
      api_signature_requests_left: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('API signature requests remaining.'),
      ),
      documents_left: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Signature requests remaining.'),
      ),
      sms_verifications_left: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('SMS verifications remaining.'),
      ),
    }),
  ),
  v.description(
    'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
  ),
)

export type TemplateResponseAccountQuota = v.InferOutput<typeof TemplateResponseAccountQuotaSchema>

export const TemplateResponseAccountSchema = v.partial(
  v.object({
    account_id: v.pipe(v.string(), v.description('The id of the Account.')),
    email_address: v.pipe(
      v.string(),
      v.description('The email address associated with the Account.'),
    ),
    is_locked: v.pipe(
      v.boolean(),
      v.description(
        'Returns `true` if the user has been locked out of their account by a team admin.',
      ),
    ),
    is_paid_hs: v.pipe(
      v.boolean(),
      v.description('Returns `true` if the user has a paid Dropbox Sign account.'),
    ),
    is_paid_hf: v.pipe(
      v.boolean(),
      v.description('Returns `true` if the user has a paid HelloFax account.'),
    ),
    quotas: TemplateResponseAccountQuotaSchema,
  }),
)

export type TemplateResponseAccount = v.InferOutput<typeof TemplateResponseAccountSchema>

export const TemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      template_id: v.pipe(v.string(), v.description('The id of the Template.')),
      title: v.pipe(
        v.string(),
        v.description(
          'The title of the Template. This will also be the default subject of the message sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'The default message that will be sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
        ),
      ),
      updated_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Time the template was last updated.'),
      ),
      is_embedded: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          '`true` if this template was created using an embedded flow, `false` if it was created on our website. Will be `null` when you are not the creator of the Template.',
        ),
      ),
      is_creator: v.pipe(
        v.boolean(),
        v.description(
          "`true` if you are the owner of this template, `false` if it's been shared with you by a team member.",
        ),
      ),
      can_edit: v.pipe(
        v.boolean(),
        v.description(
          "Indicates whether edit rights have been granted to you by the owner (always `true` if that's you).",
        ),
      ),
      is_locked: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the template is locked.\nIf `true`, then the template was created outside your quota and can only be used in `test_mode`.\nIf `false`, then the template is within your quota and can be used to create signature requests.',
        ),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.any()),
        v.description('The metadata attached to the template.'),
      ),
      signer_roles: v.pipe(
        v.array(TemplateResponseSignerRoleSchema),
        v.description(
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
        ),
      ),
      cc_roles: v.pipe(
        v.array(TemplateResponseCCRoleSchema),
        v.description(
          'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
        ),
      ),
      documents: v.pipe(
        v.array(TemplateResponseDocumentSchema),
        v.description(
          'An array describing each document associated with this Template. Includes form field data for each document.',
        ),
      ),
      custom_fields: v.pipe(
        v.nullable(v.array(TemplateResponseDocumentCustomFieldBaseSchema)),
        v.description(
          'Deprecated. Use `custom_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      named_form_fields: v.pipe(
        v.nullable(v.array(TemplateResponseDocumentFormFieldBaseSchema)),
        v.description(
          'Deprecated. Use `form_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      accounts: v.pipe(
        v.array(TemplateResponseAccountSchema),
        v.description('An array of the Accounts that can use this Template.'),
      ),
      attachments: v.pipe(
        v.array(SignatureRequestResponseAttachmentSchema),
        v.description('Signer attachments.'),
      ),
    }),
  ),
  v.description('Contains information about the templates you and your team have created.'),
)

export type TemplateResponse = v.InferOutput<typeof TemplateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseTemplateSchema = v.pipe(
  v.partial(
    v.object({
      template_id: v.pipe(v.string(), v.description('The id of the Template.')),
      edit_url: v.pipe(v.string(), v.description('Link to edit the template.')),
      expires_at: v.pipe(v.pipe(v.number(), v.integer()), v.description('When the link expires.')),
      warnings: v.pipe(
        v.array(WarningResponseSchema),
        v.description('A list of warnings.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Template object with parameters: `template_id`, `edit_url`, `expires_at`.'),
)

export type TemplateCreateEmbeddedDraftResponseTemplate = v.InferOutput<
  typeof TemplateCreateEmbeddedDraftResponseTemplateSchema
>

export const TemplateCreateResponseTemplateSchema = v.pipe(
  v.partial(
    v.object({ template_id: v.pipe(v.string(), v.description('The id of the Template.')) }),
  ),
  v.description('Template object with parameters: `template_id`.'),
)

export type TemplateCreateResponseTemplate = v.InferOutput<
  typeof TemplateCreateResponseTemplateSchema
>

export const TemplateResponseDocumentCustomFieldCheckboxSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentCustomFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'checkbox'),
        v.description(
          'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentCustomFieldBase`'),
)

export type TemplateResponseDocumentCustomFieldCheckbox = v.InferOutput<
  typeof TemplateResponseDocumentCustomFieldCheckboxSchema
>

export const TemplateResponseFieldAvgTextLengthSchema = v.pipe(
  v.partial(
    v.object({
      num_lines: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of lines.')),
      num_chars_per_line: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of characters per line.'),
      ),
    }),
  ),
  v.description('Average text length in this field.'),
)

export type TemplateResponseFieldAvgTextLength = v.InferOutput<
  typeof TemplateResponseFieldAvgTextLengthSchema
>

export const TemplateResponseDocumentCustomFieldTextSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentCustomFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'text'),
        v.description(
          'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
        ),
      ),
      avg_text_length: v.optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: v.optional(
        v.pipe(v.boolean(), v.description('Whether this form field is multiline text.')),
      ),
      originalFontSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Original font size used in this form field's text."),
        ),
      ),
      fontFamily: v.optional(
        v.pipe(v.string(), v.description("Font family used in this form field's text.")),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentCustomFieldBase`'),
)

export type TemplateResponseDocumentCustomFieldText = v.InferOutput<
  typeof TemplateResponseDocumentCustomFieldTextSchema
>

export const TemplateResponseDocumentFormFieldCheckboxSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'checkbox'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      group: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldCheckbox = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldCheckboxSchema
>

export const TemplateResponseDocumentFormFieldDateSignedSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'date_signed'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      group: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldDateSigned = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldDateSignedSchema
>

export const TemplateResponseDocumentFormFieldDropdownSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'dropdown'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      group: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
      options: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The options available for this dropdown form field.'),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldDropdown = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldDropdownSchema
>

export const TemplateResponseDocumentFormFieldHyperlinkSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'hyperlink'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      avg_text_length: v.optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: v.optional(
        v.pipe(v.boolean(), v.description('Whether this form field is multiline text.')),
      ),
      originalFontSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Original font size used in this form field's text."),
        ),
      ),
      fontFamily: v.optional(
        v.pipe(v.string(), v.description("Font family used in this form field's text.")),
      ),
      group: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldHyperlink = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldHyperlinkSchema
>

export const TemplateResponseDocumentFormFieldInitialsSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'initials'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      group: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldInitials = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldInitialsSchema
>

export const TemplateResponseDocumentFormFieldRadioSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'radio'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      group: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldRadio = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldRadioSchema
>

export const TemplateResponseDocumentFormFieldSignatureSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'signature'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      group: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldSignature = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldSignatureSchema
>

export const TemplateResponseDocumentFormFieldTextSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentFormFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'text'),
        v.description(
          'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
        ),
      ),
      avg_text_length: v.optional(TemplateResponseFieldAvgTextLengthSchema),
      isMultiline: v.optional(
        v.pipe(v.boolean(), v.description('Whether this form field is multiline text.')),
      ),
      originalFontSize: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("Original font size used in this form field's text."),
        ),
      ),
      fontFamily: v.optional(
        v.pipe(v.string(), v.description("Font family used in this form field's text.")),
      ),
      validation_type: v.optional(
        v.pipe(
          v.nullable(
            v.picklist([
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
            ]),
          ),
          v.description(
            'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.',
          ),
        ),
      ),
      validation_custom_regex: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'When `validation_type` is set to `custom_regex`, this specifies the custom regular expression pattern that will be used to validate the text field.',
          ),
        ),
      ),
      validation_custom_regex_format_label: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'When `validation_type` is set to `custom_regex`, this specifies the error message displayed to the signer when the text does not match the provided regex pattern.',
          ),
        ),
      ),
      group: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
          ),
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentFormFieldBase`'),
)

export type TemplateResponseDocumentFormFieldText = v.InferOutput<
  typeof TemplateResponseDocumentFormFieldTextSchema
>

export const TemplateResponseDocumentStaticFieldCheckboxSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'checkbox'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldCheckbox = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldCheckboxSchema
>

export const TemplateResponseDocumentStaticFieldDateSignedSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'date_signed'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldDateSigned = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldDateSignedSchema
>

export const TemplateResponseDocumentStaticFieldDropdownSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'dropdown'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldDropdown = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldDropdownSchema
>

export const TemplateResponseDocumentStaticFieldHyperlinkSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'hyperlink'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldHyperlink = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldHyperlinkSchema
>

export const TemplateResponseDocumentStaticFieldInitialsSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'initials'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldInitials = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldInitialsSchema
>

export const TemplateResponseDocumentStaticFieldRadioSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'radio'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldRadio = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldRadioSchema
>

export const TemplateResponseDocumentStaticFieldSignatureSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'signature'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldSignature = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldSignatureSchema
>

export const TemplateResponseDocumentStaticFieldTextSchema = v.pipe(
  v.intersect([
    TemplateResponseDocumentStaticFieldBaseSchema,
    v.object({
      type: v.pipe(
        v.optional(v.string(), 'text'),
        v.description(
          'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
        ),
      ),
    }),
  ]),
  v.description('This class extends `TemplateResponseDocumentStaticFieldBase`'),
)

export type TemplateResponseDocumentStaticFieldText = v.InferOutput<
  typeof TemplateResponseDocumentStaticFieldTextSchema
>

export const TemplateUpdateFilesResponseTemplateSchema = v.pipe(
  v.partial(
    v.object({
      template_id: v.pipe(v.string(), v.description('The id of the Template.')),
      warnings: v.pipe(
        v.array(WarningResponseSchema),
        v.description('A list of warnings.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Contains template id'),
)

export type TemplateUpdateFilesResponseTemplate = v.InferOutput<
  typeof TemplateUpdateFilesResponseTemplateSchema
>

export const UnclaimedDraftResponseSchema = v.pipe(
  v.partial(
    v.object({
      signature_request_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the signature request that is represented by this UnclaimedDraft.',
        ),
      ),
      claim_url: v.pipe(
        v.string(),
        v.description('The URL to be used to claim this UnclaimedDraft.'),
      ),
      signing_redirect_url: v.pipe(
        v.nullable(v.string()),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
      requesting_redirect_url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL you want signers redirected to after they successfully request a signature (Will only be returned in the response if it is applicable to the request.).',
        ),
      ),
      expires_at: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('When the link expires.'),
      ),
      test_mode: v.pipe(
        v.boolean(),
        v.description(
          'Whether this is a test draft. Signature requests made from test drafts have no legal value.',
        ),
      ),
    }),
  ),
  v.description('A group of documents that a user can take ownership of via the claim URL.'),
)

export type UnclaimedDraftResponse = v.InferOutput<typeof UnclaimedDraftResponseSchema>

export const TeamGetResponseSchema = v.object({
  team: TeamResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type TeamGetResponse = v.InferOutput<typeof TeamGetResponseSchema>

export const TeamGetInfoResponseSchema = v.object({
  team: TeamInfoResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type TeamGetInfoResponse = v.InferOutput<typeof TeamGetInfoResponseSchema>

export const TeamInvitesResponseSchema = v.object({
  team_invites: v.pipe(
    v.array(TeamInviteResponseSchema),
    v.description('Contains a list of team invites and their roles.'),
  ),
  warnings: v.optional(v.array(WarningResponseSchema)),
})

export type TeamInvitesResponse = v.InferOutput<typeof TeamInvitesResponseSchema>

export const TeamMembersResponseSchema = v.object({
  team_members: v.pipe(
    v.array(TeamMemberResponseSchema),
    v.description('Contains a list of team members and their roles for a specific team.'),
  ),
  list_info: ListInfoResponseSchema,
  warnings: v.optional(v.array(WarningResponseSchema)),
})

export type TeamMembersResponse = v.InferOutput<typeof TeamMembersResponseSchema>

export const TeamSettingsResponseSchema = v.object({
  team_id: v.string(),
  settings: TeamSettingsResponseSettingsSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type TeamSettingsResponse = v.InferOutput<typeof TeamSettingsResponseSchema>

export const TeamSubTeamsResponseSchema = v.object({
  sub_teams: v.pipe(
    v.array(SubTeamResponseSchema),
    v.description('Contains a list with sub teams.'),
  ),
  list_info: ListInfoResponseSchema,
  warnings: v.optional(v.array(WarningResponseSchema)),
})

export type TeamSubTeamsResponse = v.InferOutput<typeof TeamSubTeamsResponseSchema>

export const TemplateCreateResponseSchema = v.object({
  template: TemplateCreateResponseTemplateSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type TemplateCreateResponse = v.InferOutput<typeof TemplateCreateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseSchema = v.object({
  template: TemplateCreateEmbeddedDraftResponseTemplateSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type TemplateCreateEmbeddedDraftResponse = v.InferOutput<
  typeof TemplateCreateEmbeddedDraftResponseSchema
>

export const TemplateGetResponseSchema = v.object({
  template: TemplateResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type TemplateGetResponse = v.InferOutput<typeof TemplateGetResponseSchema>

export const TemplateListResponseSchema = v.object({
  templates: v.pipe(
    v.array(TemplateResponseSchema),
    v.description('List of templates that the API caller has access to.'),
  ),
  list_info: ListInfoResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type TemplateListResponse = v.InferOutput<typeof TemplateListResponseSchema>

export const TemplateUpdateFilesResponseSchema = v.object({
  template: TemplateUpdateFilesResponseTemplateSchema,
})

export type TemplateUpdateFilesResponse = v.InferOutput<typeof TemplateUpdateFilesResponseSchema>

export const UnclaimedDraftCreateResponseSchema = v.object({
  unclaimed_draft: UnclaimedDraftResponseSchema,
  warnings: v.optional(
    v.pipe(v.array(WarningResponseSchema), v.description('A list of warnings.')),
  ),
})

export type UnclaimedDraftCreateResponse = v.InferOutput<typeof UnclaimedDraftCreateResponseSchema>

export const EventCallbackRequestEventMetadataSchema = v.pipe(
  v.partial(
    v.object({
      related_signature_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Signature ID for a specific signer. Applicable to `signature_request_signed` and `signature_request_viewed` events.',
        ),
      ),
      reported_for_account_id: v.pipe(
        v.nullable(v.string()),
        v.description('Account ID the event was reported for.'),
      ),
      reported_for_app_id: v.pipe(
        v.nullable(v.string()),
        v.description('App ID the event was reported for.'),
      ),
      event_message: v.pipe(
        v.nullable(v.string()),
        v.description('Message about a declined or failed (due to error) signature flow.'),
      ),
    }),
  ),
  v.description('Specific metadata about the event.'),
)

export type EventCallbackRequestEventMetadata = v.InferOutput<
  typeof EventCallbackRequestEventMetadataSchema
>

export const EventCallbackRequestEventSchema = v.pipe(
  v.object({
    event_time: v.pipe(v.string(), v.description('Time the event was created (using Unix time).')),
    event_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of callback event that was triggered.'),
    ),
    event_hash: v.pipe(
      v.string(),
      v.description('Generated hash used to verify source of event data.'),
    ),
    event_metadata: v.optional(EventCallbackRequestEventMetadataSchema),
  }),
  v.description('Basic information about the event that occurred.'),
)

export type EventCallbackRequestEvent = v.InferOutput<typeof EventCallbackRequestEventSchema>

export const EventCallbackRequestSchema = v.object({
  event: EventCallbackRequestEventSchema,
  account: v.optional(AccountResponseSchema),
  signature_request: v.optional(SignatureRequestResponseSchema),
  template: v.optional(TemplateResponseSchema),
})

export type EventCallbackRequest = v.InferOutput<typeof EventCallbackRequestSchema>

export const EventCallbackSignatureRequestViewedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_viewed') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestViewed = v.InferOutput<
  typeof EventCallbackSignatureRequestViewedSchema
>

export const EventCallbackSignatureRequestSignedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_signed') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestSigned = v.InferOutput<
  typeof EventCallbackSignatureRequestSignedSchema
>

export const EventCallbackSignatureRequestSignerRemovedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_signer_removed') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestSignerRemoved = v.InferOutput<
  typeof EventCallbackSignatureRequestSignerRemovedSchema
>

export const EventCallbackSignatureRequestDownloadableSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_downloadable') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestDownloadable = v.InferOutput<
  typeof EventCallbackSignatureRequestDownloadableSchema
>

export const EventCallbackSignatureRequestSentSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_sent') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestSent = v.InferOutput<
  typeof EventCallbackSignatureRequestSentSchema
>

export const EventCallbackSignatureRequestAllSignedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_all_signed') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestAllSigned = v.InferOutput<
  typeof EventCallbackSignatureRequestAllSignedSchema
>

export const EventCallbackSignatureRequestInvalidSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_invalid') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestInvalid = v.InferOutput<
  typeof EventCallbackSignatureRequestInvalidSchema
>

export const EventCallbackSignatureRequestEmailBounceSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_email_bounce') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestEmailBounce = v.InferOutput<
  typeof EventCallbackSignatureRequestEmailBounceSchema
>

export const EventCallbackSignatureRequestRemindSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_remind') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestRemind = v.InferOutput<
  typeof EventCallbackSignatureRequestRemindSchema
>

export const EventCallbackSignatureRequestIncompleteQesSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_incomplete_qes') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestIncompleteQes = v.InferOutput<
  typeof EventCallbackSignatureRequestIncompleteQesSchema
>

export const EventCallbackSignatureRequestDestroyedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_destroyed') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestDestroyed = v.InferOutput<
  typeof EventCallbackSignatureRequestDestroyedSchema
>

export const EventCallbackSignatureRequestCanceledSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_canceled') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestCanceled = v.InferOutput<
  typeof EventCallbackSignatureRequestCanceledSchema
>

export const EventCallbackSignatureRequestDeclinedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_declined') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestDeclined = v.InferOutput<
  typeof EventCallbackSignatureRequestDeclinedSchema
>

export const EventCallbackSignatureRequestExpiredSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_expired') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestExpired = v.InferOutput<
  typeof EventCallbackSignatureRequestExpiredSchema
>

export const EventCallbackSignatureRequestReassignedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_reassigned') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestReassigned = v.InferOutput<
  typeof EventCallbackSignatureRequestReassignedSchema
>

export const EventCallbackSignatureRequestPreparedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('signature_request_prepared') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignatureRequestPrepared = v.InferOutput<
  typeof EventCallbackSignatureRequestPreparedSchema
>

export const EventCallbackAccountConfirmedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('account_confirmed') })),
  ]),
  account: v.optional(AccountResponseSchema),
})

export type EventCallbackAccountConfirmed = v.InferOutput<
  typeof EventCallbackAccountConfirmedSchema
>

export const EventCallbackUnknownErrorSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('unknown_error') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackUnknownError = v.InferOutput<typeof EventCallbackUnknownErrorSchema>

export const EventCallbackFileErrorSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('file_error') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFileError = v.InferOutput<typeof EventCallbackFileErrorSchema>

export const EventCallbackTemplateCreatedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('template_created') })),
  ]),
  template: v.optional(TemplateResponseSchema),
})

export type EventCallbackTemplateCreated = v.InferOutput<typeof EventCallbackTemplateCreatedSchema>

export const EventCallbackTemplateErrorSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('template_error') })),
  ]),
  template: v.optional(TemplateResponseSchema),
})

export type EventCallbackTemplateError = v.InferOutput<typeof EventCallbackTemplateErrorSchema>

export const EventCallbackSignUrlInvalidSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('sign_url_invalid') })),
  ]),
  signature_request: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackSignUrlInvalid = v.InferOutput<typeof EventCallbackSignUrlInvalidSchema>

export const EventCallbackCallbackTestSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('callback_test') })),
  ]),
})

export type EventCallbackCallbackTest = v.InferOutput<typeof EventCallbackCallbackTestSchema>

export const EventCallbackFaxReceivedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('fax_received') })),
  ]),
  transmission: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFaxReceived = v.InferOutput<typeof EventCallbackFaxReceivedSchema>

export const EventCallbackFaxSentSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('fax_sent') })),
  ]),
  transmission: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFaxSent = v.InferOutput<typeof EventCallbackFaxSentSchema>

export const EventCallbackFaxOnHoldSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('fax_on_hold') })),
  ]),
  transmission: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFaxOnHold = v.InferOutput<typeof EventCallbackFaxOnHoldSchema>

export const EventCallbackFaxBusySchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('fax_busy') })),
  ]),
  transmission: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFaxBusy = v.InferOutput<typeof EventCallbackFaxBusySchema>

export const EventCallbackFaxNoAnswerSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('fax_no_answer') })),
  ]),
  transmission: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFaxNoAnswer = v.InferOutput<typeof EventCallbackFaxNoAnswerSchema>

export const EventCallbackFaxDisconnectedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('fax_disconnected') })),
  ]),
  transmission: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFaxDisconnected = v.InferOutput<typeof EventCallbackFaxDisconnectedSchema>

export const EventCallbackFaxBlacklistedSchema = v.object({
  event: v.intersect([
    EventCallbackRequestEventSchema,
    v.partial(v.object({ event_type: v.literal('fax_blacklisted') })),
  ]),
  transmission: v.optional(SignatureRequestResponseSchema),
})

export type EventCallbackFaxBlacklisted = v.InferOutput<typeof EventCallbackFaxBlacklistedSchema>

export const EventCallbackPayloadSchema = v.pipe(
  v.union([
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
  ]),
  v.description(
    'JSON payload delivered for a webhook event. The concrete shape is selected by `event.event_type`.',
  ),
)

export type EventCallbackPayload = v.InferOutput<typeof EventCallbackPayloadSchema>

export const IdempotencyKeyParamsSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export const XRateLimitLimitHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.metadata({ examples: [100] }),
)
export const XRateLimitRemainingHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.metadata({ examples: [99] }),
)
export const XRatelimitResetHeaderSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ examples: [1430170900] }),
)
export const IdempotentReplayedHeaderSchema = v.boolean()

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
  content: { 'text/plain': { schema: v.optional(v.string(), 'Hello API Event Received') } },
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
  query: v.partial(v.object({ account_id: v.string() })),
  response: AccountApiKeyListResponseSchema,
})

export const postApiKeyHandler = defineHandler({
  query: v.partial(v.object({ account_id: v.string() })),
  json: AccountApiKeyCreateRequestSchema,
  response: AccountApiKeyCreateResponseSchema,
})

export const getApiKeyApiKeyIdHandler = defineHandler({
  param: v.object({
    api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
  }),
  query: v.partial(v.object({ account_id: v.string() })),
  response: AccountApiKeyGetResponseSchema,
})

export const putApiKeyApiKeyIdHandler = defineHandler({
  param: v.object({
    api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
  }),
  query: v.partial(v.object({ account_id: v.string() })),
  json: AccountApiKeyUpdateRequestSchema,
  response: AccountApiKeyGetResponseSchema,
})

export const deleteApiKeyApiKeyIdHandler = defineHandler({
  param: v.object({
    api_key_id: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{40}$/), v.codePoints(40)),
  }),
  query: v.partial(v.object({ account_id: v.string() })),
})

export const postAccountCreateHandler = defineHandler({
  json: AccountCreateRequestSchema,
  response: AccountCreateResponseSchema,
})

export const getAccountHandler = defineHandler({
  query: v.partial(v.object({ account_id: v.string(), email_address: v.string() })),
  response: AccountGetResponseSchema,
})

export const putAccountHandler = defineHandler({
  json: AccountUpdateRequestSchema,
  response: AccountGetResponseSchema,
})

export const getAccountSettingsHandler = defineHandler({
  query: v.partial(v.object({ account_id: v.string() })),
  response: AccountSettingsResponseSchema,
})

export const postAccountSettingsHandler = defineHandler({
  query: v.partial(v.object({ account_id: v.string() })),
  json: AccountSettingsUpdateRequestSchema,
  response: AccountSettingsResponseSchema,
})

export const postAccountVerifyHandler = defineHandler({
  json: AccountVerifyRequestSchema,
  response: AccountVerifyResponseSchema,
})

export const postApiAppHandler = defineHandler({
  form: v.object({
    callback_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL at which the ApiApp should receive event callbacks.'),
      ),
    ),
    custom_logo_file: v.optional(
      v.pipe(
        v.file(),
        v.description(
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        ),
      ),
    ),
    domains: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(1),
        v.maxLength(10),
      ),
      v.description('The domain names the ApiApp will be associated with.'),
    ),
    name: v.pipe(v.string(), v.description('The name you want to assign to the ApiApp.')),
    oauth: v.optional(
      v.pipe(
        v.partial(
          v.object({
            callback_url: v.pipe(
              v.string(),
              v.description(
                'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
              ),
            ),
            scopes: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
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
              ),
              v.description(
                'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
              ),
            ),
          }),
        ),
        v.description('OAuth related parameters.'),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.object({
          can_insert_everywhere: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Determines if signers can use "Insert Everywhere" when signing a document.',
            ),
          ),
        }),
        v.description('Additional options supported by API App.'),
      ),
    ),
    white_labeling_options: v.optional(
      v.pipe(
        v.object({
          header_background_color: v.optional(v.string(), '#1a1a1a'),
          legal_version: v.optional(v.picklist(['terms1', 'terms2']), 'terms1'),
          link_color: v.optional(v.string(), '#0061FE'),
          page_background_color: v.optional(v.string(), '#f7f8f9'),
          primary_button_color: v.optional(v.string(), '#0061FE'),
          primary_button_color_hover: v.optional(v.string(), '#0061FE'),
          primary_button_text_color: v.optional(v.string(), '#ffffff'),
          primary_button_text_color_hover: v.optional(v.string(), '#ffffff'),
          secondary_button_color: v.optional(v.string(), '#ffffff'),
          secondary_button_color_hover: v.optional(v.string(), '#ffffff'),
          secondary_button_text_color: v.optional(v.string(), '#0061FE'),
          secondary_button_text_color_hover: v.optional(v.string(), '#0061FE'),
          text_color1: v.optional(v.string(), '#808080'),
          text_color2: v.optional(v.string(), '#ffffff'),
          reset_to_default: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Resets white labeling options to defaults. Only useful when updating an API App.',
              ),
            ),
          ),
        }),
        v.description(
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
        ),
      ),
    ),
  }),
  json: ApiAppCreateRequestSchema,
  response: ApiAppGetResponseSchema,
})

export const getApiAppClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  response: ApiAppGetResponseSchema,
})

export const putApiAppClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
  form: v.partial(
    v.object({
      callback_url: v.pipe(
        v.string(),
        v.description('The URL at which the API App should receive event callbacks.'),
      ),
      custom_logo_file: v.pipe(
        v.file(),
        v.description(
          'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
        ),
      ),
      domains: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(10),
        ),
        v.description('The domain names the ApiApp will be associated with.'),
      ),
      name: v.pipe(v.string(), v.description('The name you want to assign to the ApiApp.')),
      oauth: v.pipe(
        v.partial(
          v.object({
            callback_url: v.pipe(
              v.string(),
              v.description(
                'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
              ),
            ),
            scopes: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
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
              ),
              v.description(
                'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
              ),
            ),
          }),
        ),
        v.description('OAuth related parameters.'),
      ),
      options: v.pipe(
        v.object({
          can_insert_everywhere: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Determines if signers can use "Insert Everywhere" when signing a document.',
            ),
          ),
        }),
        v.description('Additional options supported by API App.'),
      ),
      white_labeling_options: v.pipe(
        v.object({
          header_background_color: v.optional(v.string(), '#1a1a1a'),
          legal_version: v.optional(v.picklist(['terms1', 'terms2']), 'terms1'),
          link_color: v.optional(v.string(), '#0061FE'),
          page_background_color: v.optional(v.string(), '#f7f8f9'),
          primary_button_color: v.optional(v.string(), '#0061FE'),
          primary_button_color_hover: v.optional(v.string(), '#0061FE'),
          primary_button_text_color: v.optional(v.string(), '#ffffff'),
          primary_button_text_color_hover: v.optional(v.string(), '#ffffff'),
          secondary_button_color: v.optional(v.string(), '#ffffff'),
          secondary_button_color_hover: v.optional(v.string(), '#ffffff'),
          secondary_button_text_color: v.optional(v.string(), '#0061FE'),
          secondary_button_text_color_hover: v.optional(v.string(), '#0061FE'),
          text_color1: v.optional(v.string(), '#808080'),
          text_color2: v.optional(v.string(), '#ffffff'),
          reset_to_default: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'Resets white labeling options to defaults. Only useful when updating an API App.',
              ),
            ),
          ),
        }),
        v.description(
          "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
        ),
      ),
    }),
  ),
  json: ApiAppUpdateRequestSchema,
  response: ApiAppGetResponseSchema,
})

export const deleteApiAppClientIdHandler = defineHandler({
  param: v.object({ client_id: v.string() }),
})

export const getApiAppListHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: ApiAppListResponseSchema,
})

export const getBulkSendJobBulkSendJobIdHandler = defineHandler({
  param: v.object({ bulk_send_job_id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: BulkSendJobGetResponseSchema,
})

export const getBulkSendJobListHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: BulkSendJobListResponseSchema,
})

export const postDocumentDetectFieldsHandler = defineHandler({
  form: DocumentFieldDetectionRequestSchema,
  json: DocumentFieldDetectionRequestSchema,
  response: DocumentFieldDetectionResponseSchema,
})

export const postEmbeddedEditUrlTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: EmbeddedEditUrlRequestSchema,
  response: EmbeddedEditUrlResponseSchema,
})

export const getEmbeddedSignUrlSignatureIdHandler = defineHandler({
  param: v.object({ signature_id: v.string() }),
  response: EmbeddedSignUrlResponseSchema,
})

export const getFaxFaxIdHandler = defineHandler({
  param: v.object({ fax_id: v.string() }),
  response: FaxGetResponseSchema,
})

export const deleteFaxFaxIdHandler = defineHandler({ param: v.object({ fax_id: v.string() }) })

export const getFaxFilesFaxIdHandler = defineHandler({ param: v.object({ fax_id: v.string() }) })

export const getFaxListHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: FaxListResponseSchema,
})

export const postFaxSendHandler = defineHandler({
  form: v.object({
    recipient: v.pipe(
      v.string(),
      v.description(
        'Recipient of the fax \nCan be a phone number in E.164 format or email address',
      ),
      v.metadata({ examples: ['recipient@example.com'] }),
    ),
    sender: v.optional(
      v.pipe(
        v.string(),
        v.description('Fax Send From Sender (used only with fax number)'),
        v.metadata({ examples: ['sender@example.com'] }),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('API Test Mode Setting'),
    ),
    cover_page_to: v.optional(
      v.pipe(
        v.string(),
        v.description('Fax cover page recipient information'),
        v.metadata({ examples: ['Recipient Name'] }),
      ),
    ),
    cover_page_from: v.optional(
      v.pipe(
        v.string(),
        v.description('Fax cover page sender information'),
        v.metadata({ examples: ['Sender Name'] }),
      ),
    ),
    cover_page_message: v.optional(
      v.pipe(
        v.string(),
        v.description('Fax Cover Page Message'),
        v.metadata({ examples: ['Please find the attached documents.'] }),
      ),
    ),
    title: v.optional(
      v.pipe(v.string(), v.description('Fax Title'), v.metadata({ examples: ['Fax Title'] })),
    ),
  }),
  json: FaxSendRequestSchema,
  response: FaxGetResponseSchema,
})

export const putFaxLineAddUserHandler = defineHandler({
  json: FaxLineAddUserRequestSchema,
  response: FaxLineResponseSchema,
})

export const getFaxLineAreaCodesHandler = defineHandler({
  query: v.object({
    country: v.pipe(v.picklist(['CA', 'US', 'UK']), v.metadata({ examples: ['US'] })),
    state: v.optional(
      v.picklist([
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
      ]),
    ),
    province: v.optional(
      v.picklist(['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT']),
    ),
    city: v.optional(v.string()),
  }),
  response: FaxLineAreaCodeGetResponseSchema,
})

export const postFaxLineCreateHandler = defineHandler({
  json: FaxLineCreateRequestSchema,
  response: FaxLineResponseSchema,
})

export const getFaxLineHandler = defineHandler({
  query: v.object({ number: v.pipe(v.string(), v.metadata({ examples: ['123-123-1234'] })) }),
  response: FaxLineResponseSchema,
})

export const deleteFaxLineHandler = defineHandler({ json: FaxLineDeleteRequestSchema })

export const getFaxLineListHandler = defineHandler({
  query: v.object({
    account_id: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ examples: [20], default: 20 }),
    ),
    show_team_lines: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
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
  form: v.object({
    template_ids: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description(
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      ),
    ),
    signer_file: v.optional(
      v.pipe(
        v.file(),
        v.description(
          "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
        ),
      ),
    ),
    signer_list: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                custom_fields: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(SubBulkSignerListCustomFieldSchema),
                  ),
                  v.description('An array of custom field values.'),
                ),
                signers: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(SubSignatureRequestTemplateSignerSchema),
                  ),
                  v.description(
                    'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
                  ),
                ),
                metadata: v.pipe(
                  v.record(v.string(), v.any()),
                  v.description(
                    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
                  ),
                ),
              }),
            ),
          ),
        ),
        v.description(
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
        ),
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    ccs: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubCCSchema),
        ),
        v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  json: SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema,
  response: BulkSendJobSendResponseSchema,
})

export const postSignatureRequestBulkSendWithTemplateHandler = defineHandler({
  form: v.object({
    template_ids: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description(
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      ),
    ),
    signer_file: v.optional(
      v.pipe(
        v.file(),
        v.description(
          "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
        ),
      ),
    ),
    signer_list: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                custom_fields: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(SubBulkSignerListCustomFieldSchema),
                  ),
                  v.description('An array of custom field values.'),
                ),
                signers: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(SubSignatureRequestTemplateSignerSchema),
                  ),
                  v.description(
                    'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
                  ),
                ),
                metadata: v.pipe(
                  v.record(v.string(), v.any()),
                  v.description(
                    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
                  ),
                ),
              }),
            ),
          ),
        ),
        v.description(
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
        ),
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    ccs: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubCCSchema),
        ),
        v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
        ),
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  json: SignatureRequestBulkSendWithTemplateRequestSchema,
  response: BulkSendJobSendResponseSchema,
})

export const postSignatureRequestCancelSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
})

export const postSignatureRequestCreateEmbeddedHandler = defineHandler({
  form: v.object({
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the signer.')),
              email_address: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address of the signer.'),
              ),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description('The order the signer is required to sign in.'),
                ),
              ),
              pin: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                  v.description(
                    "The 4- to 12-character access code that will secure this signer's signature page.",
                  ),
                ),
              ),
              sms_phone_number: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  ),
                ),
              ),
              sms_phone_number_type: v.optional(
                v.pipe(
                  v.picklist(['authentication', 'delivery']),
                  v.description(
                    'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  ),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    grouped_signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              group: v.pipe(v.string(), v.description('The name of the group.')),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
                ),
              ),
              signers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('The name of the signer.')),
                      email_address: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('The email address of the signer.'),
                      ),
                      order: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description('The order the signer is required to sign in.'),
                        ),
                      ),
                      pin: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                          v.description(
                            "The 4- to 12-character access code that will secure this signer's signature page.",
                          ),
                        ),
                      ),
                      sms_phone_number: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          ),
                        ),
                      ),
                      sms_phone_number_type: v.optional(
                        v.pipe(
                          v.picklist(['authentication', 'delivery']),
                          v.description(
                            'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    allow_reassign: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              instructions: v.optional(
                v.pipe(v.string(), v.description('The instructions for uploading the attachment.')),
              ),
              name: v.pipe(v.string(), v.description('The name of attachment.')),
              required: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description('Determines if the attachment must be uploaded.'),
              ),
              signer_index: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
              ),
            }),
          ),
        ),
        v.description('A list describing the attachments'),
      ),
    ),
    cc_email_addresses: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.email())),
        ),
        v.description('The email addresses that should be CCed.'),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    form_field_groups: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubFormFieldGroupSchema),
        ),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
              trigger_operator: v.pipe(
                v.optional(v.string(), 'AND'),
                v.description(
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
                ),
              ),
              triggers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                      ),
                      operator: v.pipe(
                        v.picklist(['any', 'is', 'match', 'none', 'not']),
                        v.description(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                      ),
                      value: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          ),
                        ),
                      ),
                      values: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.length(1),
                ),
                v.description(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              ),
              actions: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      field_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          ),
                        ),
                      ),
                      group_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                      ),
                      hidden: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        ),
                      ),
                      type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
              ),
            }),
          ),
        ),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                document_index: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                  ),
                ),
                api_id: v.pipe(
                  v.string(),
                  v.description(
                    'An identifier for the field that is unique across all documents in the request.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                name: v.optional(v.pipe(v.string(), v.description('Display name for the field.'))),
                page: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description(
                      'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    ),
                  ),
                ),
                required: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether this field is required.'),
                ),
                signer: v.pipe(
                  v.string(),
                  v.description(
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  ),
                ),
                type: v.string(),
                width: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                x: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
                y: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
              }),
              v.description(
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              ),
            ),
          ),
        ),
        v.description(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      ),
    ),
    hide_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signing_options: v.optional(
      v.pipe(
        v.object({
          default_type: v.pipe(
            v.picklist(['draw', 'phone', 'type', 'upload']),
            v.description('The default type shown (limited to the listed types)'),
          ),
          draw: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows drawing the signature'),
          ),
          phone: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows using a smartphone to email the signature'),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows typing the signature'),
          ),
          upload: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows uploading the signature'),
          ),
          force_advanced_signature_details: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Turning on advanced signature details for the signature request'),
          ),
        }),
        v.description(
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        ),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    use_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
    populate_auto_fill_fields: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  json: SignatureRequestCreateEmbeddedRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestCreateEmbeddedWithTemplateHandler = defineHandler({
  form: v.object({
    template_ids: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description(
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    ccs: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubCCSchema),
        ),
        v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signers: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubSignatureRequestTemplateSignerSchema),
      ),
      v.description('Add Signers to your Templated-based Signature Request.'),
    ),
    signing_options: v.optional(
      v.pipe(
        v.object({
          default_type: v.pipe(
            v.picklist(['draw', 'phone', 'type', 'upload']),
            v.description('The default type shown (limited to the listed types)'),
          ),
          draw: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows drawing the signature'),
          ),
          phone: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows using a smartphone to email the signature'),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows typing the signature'),
          ),
          upload: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows uploading the signature'),
          ),
          force_advanced_signature_details: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Turning on advanced signature details for the signature request'),
          ),
        }),
        v.description(
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        ),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    populate_auto_fill_fields: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  json: SignatureRequestCreateEmbeddedWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  form: v.object({
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the signer.')),
              email_address: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address of the signer.'),
              ),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description('The order the signer is required to sign in.'),
                ),
              ),
              pin: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                  v.description(
                    "The 4- to 12-character access code that will secure this signer's signature page.",
                  ),
                ),
              ),
              sms_phone_number: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  ),
                ),
              ),
              sms_phone_number_type: v.optional(
                v.pipe(
                  v.picklist(['authentication', 'delivery']),
                  v.description(
                    'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  ),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    grouped_signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              group: v.pipe(v.string(), v.description('The name of the group.')),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
                ),
              ),
              signers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('The name of the signer.')),
                      email_address: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('The email address of the signer.'),
                      ),
                      order: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description('The order the signer is required to sign in.'),
                        ),
                      ),
                      pin: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                          v.description(
                            "The 4- to 12-character access code that will secure this signer's signature page.",
                          ),
                        ),
                      ),
                      sms_phone_number: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          ),
                        ),
                      ),
                      sms_phone_number_type: v.optional(
                        v.pipe(
                          v.picklist(['authentication', 'delivery']),
                          v.description(
                            'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    allow_reassign: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              instructions: v.optional(
                v.pipe(v.string(), v.description('The instructions for uploading the attachment.')),
              ),
              name: v.pipe(v.string(), v.description('The name of attachment.')),
              required: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description('Determines if the attachment must be uploaded.'),
              ),
              signer_index: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
              ),
            }),
          ),
        ),
        v.description('A list describing the attachments'),
      ),
    ),
    cc_email_addresses: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.email())),
        ),
        v.description('The email addresses that should be CCed.'),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
        ),
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    form_field_groups: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubFormFieldGroupSchema),
        ),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
              trigger_operator: v.pipe(
                v.optional(v.string(), 'AND'),
                v.description(
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
                ),
              ),
              triggers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                      ),
                      operator: v.pipe(
                        v.picklist(['any', 'is', 'match', 'none', 'not']),
                        v.description(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                      ),
                      value: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          ),
                        ),
                      ),
                      values: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.length(1),
                ),
                v.description(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              ),
              actions: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      field_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          ),
                        ),
                      ),
                      group_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                      ),
                      hidden: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        ),
                      ),
                      type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
              ),
            }),
          ),
        ),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                document_index: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                  ),
                ),
                api_id: v.pipe(
                  v.string(),
                  v.description(
                    'An identifier for the field that is unique across all documents in the request.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                name: v.optional(v.pipe(v.string(), v.description('Display name for the field.'))),
                page: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description(
                      'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    ),
                  ),
                ),
                required: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether this field is required.'),
                ),
                signer: v.pipe(
                  v.string(),
                  v.description(
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  ),
                ),
                type: v.string(),
                width: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                x: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
                y: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
              }),
              v.description(
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              ),
            ),
          ),
        ),
        v.description(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      ),
    ),
    hide_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      ),
    ),
    is_eid: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signing_options: v.optional(
      v.pipe(
        v.object({
          default_type: v.pipe(
            v.picklist(['draw', 'phone', 'type', 'upload']),
            v.description('The default type shown (limited to the listed types)'),
          ),
          draw: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows drawing the signature'),
          ),
          phone: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows using a smartphone to email the signature'),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows typing the signature'),
          ),
          upload: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows uploading the signature'),
          ),
          force_advanced_signature_details: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Turning on advanced signature details for the signature request'),
          ),
        }),
        v.description(
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        ),
      ),
    ),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    use_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  json: SignatureRequestEditRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditEmbeddedSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  form: v.object({
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the signer.')),
              email_address: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address of the signer.'),
              ),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description('The order the signer is required to sign in.'),
                ),
              ),
              pin: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                  v.description(
                    "The 4- to 12-character access code that will secure this signer's signature page.",
                  ),
                ),
              ),
              sms_phone_number: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  ),
                ),
              ),
              sms_phone_number_type: v.optional(
                v.pipe(
                  v.picklist(['authentication', 'delivery']),
                  v.description(
                    'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  ),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    grouped_signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              group: v.pipe(v.string(), v.description('The name of the group.')),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
                ),
              ),
              signers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('The name of the signer.')),
                      email_address: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('The email address of the signer.'),
                      ),
                      order: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description('The order the signer is required to sign in.'),
                        ),
                      ),
                      pin: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                          v.description(
                            "The 4- to 12-character access code that will secure this signer's signature page.",
                          ),
                        ),
                      ),
                      sms_phone_number: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          ),
                        ),
                      ),
                      sms_phone_number_type: v.optional(
                        v.pipe(
                          v.picklist(['authentication', 'delivery']),
                          v.description(
                            'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    allow_reassign: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              instructions: v.optional(
                v.pipe(v.string(), v.description('The instructions for uploading the attachment.')),
              ),
              name: v.pipe(v.string(), v.description('The name of attachment.')),
              required: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description('Determines if the attachment must be uploaded.'),
              ),
              signer_index: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
              ),
            }),
          ),
        ),
        v.description('A list describing the attachments'),
      ),
    ),
    cc_email_addresses: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.email())),
        ),
        v.description('The email addresses that should be CCed.'),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    form_field_groups: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubFormFieldGroupSchema),
        ),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
              trigger_operator: v.pipe(
                v.optional(v.string(), 'AND'),
                v.description(
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
                ),
              ),
              triggers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                      ),
                      operator: v.pipe(
                        v.picklist(['any', 'is', 'match', 'none', 'not']),
                        v.description(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                      ),
                      value: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          ),
                        ),
                      ),
                      values: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.length(1),
                ),
                v.description(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              ),
              actions: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      field_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          ),
                        ),
                      ),
                      group_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                      ),
                      hidden: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        ),
                      ),
                      type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
              ),
            }),
          ),
        ),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                document_index: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                  ),
                ),
                api_id: v.pipe(
                  v.string(),
                  v.description(
                    'An identifier for the field that is unique across all documents in the request.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                name: v.optional(v.pipe(v.string(), v.description('Display name for the field.'))),
                page: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description(
                      'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    ),
                  ),
                ),
                required: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether this field is required.'),
                ),
                signer: v.pipe(
                  v.string(),
                  v.description(
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  ),
                ),
                type: v.string(),
                width: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                x: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
                y: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
              }),
              v.description(
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              ),
            ),
          ),
        ),
        v.description(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      ),
    ),
    hide_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signing_options: v.optional(
      v.pipe(
        v.object({
          default_type: v.pipe(
            v.picklist(['draw', 'phone', 'type', 'upload']),
            v.description('The default type shown (limited to the listed types)'),
          ),
          draw: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows drawing the signature'),
          ),
          phone: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows using a smartphone to email the signature'),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows typing the signature'),
          ),
          upload: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows uploading the signature'),
          ),
          force_advanced_signature_details: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Turning on advanced signature details for the signature request'),
          ),
        }),
        v.description(
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        ),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    use_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
    populate_auto_fill_fields: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  json: SignatureRequestEditEmbeddedRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  form: v.object({
    template_ids: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description(
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    ccs: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubCCSchema),
        ),
        v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signers: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SubSignatureRequestTemplateSignerSchema),
      ),
      v.description('Add Signers to your Templated-based Signature Request.'),
    ),
    signing_options: v.optional(
      v.pipe(
        v.object({
          default_type: v.pipe(
            v.picklist(['draw', 'phone', 'type', 'upload']),
            v.description('The default type shown (limited to the listed types)'),
          ),
          draw: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows drawing the signature'),
          ),
          phone: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows using a smartphone to email the signature'),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows typing the signature'),
          ),
          upload: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows uploading the signature'),
          ),
          force_advanced_signature_details: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Turning on advanced signature details for the signature request'),
          ),
        }),
        v.description(
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        ),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    populate_auto_fill_fields: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      ),
    ),
  }),
  json: SignatureRequestEditEmbeddedWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putSignatureRequestEditWithTemplateSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  form: v.pipe(
    v.object({
      template_ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      ),
      allow_decline: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        ),
      ),
      ccs: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubCCSchema),
          ),
          v.description(
            'Add CC email recipients. Required when a CC role exists for the Template.',
          ),
        ),
      ),
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
          ),
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  editor: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      ),
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    ),
                  ),
                  required: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    v.description(
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    ),
                  ),
                  value: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                ),
              ),
            ),
          ),
          v.description(
            'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
          ),
        ),
      ),
      files: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          v.description(
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      file_urls: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      is_eid: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        ),
      ),
      message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5000)),
          v.description('The custom message in the email that will be sent to the signers.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          ),
        ),
      ),
      signers: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubSignatureRequestTemplateSignerSchema),
        ),
        v.description('Add Signers to your Templated-based Signature Request.'),
      ),
      signing_options: v.optional(
        v.pipe(
          v.object({
            default_type: v.pipe(
              v.picklist(['draw', 'phone', 'type', 'upload']),
              v.description('The default type shown (limited to the listed types)'),
            ),
            draw: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows drawing the signature'),
            ),
            phone: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows using a smartphone to email the signature'),
            ),
            type: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows typing the signature'),
            ),
            upload: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows uploading the signature'),
            ),
            force_advanced_signature_details: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Turning on advanced signature details for the signature request'),
            ),
          }),
          v.description(
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          ),
        ),
      ),
      signing_redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL you want signers redirected to after they successfully sign.'),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The subject in the email that will be sent to the signers.'),
        ),
      ),
      test_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title you want to assign to the SignatureRequest.'),
        ),
      ),
    }),
    v.description(''),
  ),
  json: SignatureRequestEditWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const getSignatureRequestFilesSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  query: v.object({ file_type: v.optional(v.picklist(['pdf', 'zip']), 'pdf') }),
})

export const getSignatureRequestFilesAsDataUriSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  response: FileResponseDataUriSchema,
})

export const getSignatureRequestFilesAsFileUrlSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  query: v.object({
    force_download: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: FileResponseSchema,
})

export const getSignatureRequestSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  response: SignatureRequestGetResponseSchema,
})

export const getSignatureRequestListHandler = defineHandler({
  query: v.object({
    account_id: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    query: v.optional(v.string()),
  }),
  response: SignatureRequestListResponseSchema,
})

export const postSignatureRequestReleaseHoldSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestRemindSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  json: SignatureRequestRemindRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestRemoveSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
})

export const postSignatureRequestSendHandler = defineHandler({
  form: v.object({
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the signer.')),
              email_address: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address of the signer.'),
              ),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description('The order the signer is required to sign in.'),
                ),
              ),
              pin: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                  v.description(
                    "The 4- to 12-character access code that will secure this signer's signature page.",
                  ),
                ),
              ),
              sms_phone_number: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                  ),
                ),
              ),
              sms_phone_number_type: v.optional(
                v.pipe(
                  v.picklist(['authentication', 'delivery']),
                  v.description(
                    'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                  ),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    grouped_signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              group: v.pipe(v.string(), v.description('The name of the group.')),
              order: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
                ),
              ),
              signers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('The name of the signer.')),
                      email_address: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('The email address of the signer.'),
                      ),
                      order: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                          v.description('The order the signer is required to sign in.'),
                        ),
                      ),
                      pin: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(12)),
                          v.description(
                            "The 4- to 12-character access code that will secure this signer's signature page.",
                          ),
                        ),
                      ),
                      sms_phone_number: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                          ),
                        ),
                      ),
                      sms_phone_number_type: v.optional(
                        v.pipe(
                          v.picklist(['authentication', 'delivery']),
                          v.description(
                            'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                          ),
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      ),
    ),
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    allow_reassign: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              instructions: v.optional(
                v.pipe(v.string(), v.description('The instructions for uploading the attachment.')),
              ),
              name: v.pipe(v.string(), v.description('The name of attachment.')),
              required: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description('Determines if the attachment must be uploaded.'),
              ),
              signer_index: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
              ),
            }),
          ),
        ),
        v.description('A list describing the attachments'),
      ),
    ),
    cc_email_addresses: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.email())),
        ),
        v.description('The email addresses that should be CCed.'),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
        ),
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    form_field_groups: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubFormFieldGroupSchema),
        ),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
              trigger_operator: v.pipe(
                v.optional(v.string(), 'AND'),
                v.description(
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
                ),
              ),
              triggers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                      ),
                      operator: v.pipe(
                        v.picklist(['any', 'is', 'match', 'none', 'not']),
                        v.description(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                      ),
                      value: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          ),
                        ),
                      ),
                      values: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.length(1),
                ),
                v.description(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              ),
              actions: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      field_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          ),
                        ),
                      ),
                      group_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                      ),
                      hidden: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        ),
                      ),
                      type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
              ),
            }),
          ),
        ),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                document_index: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                  ),
                ),
                api_id: v.pipe(
                  v.string(),
                  v.description(
                    'An identifier for the field that is unique across all documents in the request.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                name: v.optional(v.pipe(v.string(), v.description('Display name for the field.'))),
                page: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description(
                      'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    ),
                  ),
                ),
                required: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether this field is required.'),
                ),
                signer: v.pipe(
                  v.string(),
                  v.description(
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  ),
                ),
                type: v.string(),
                width: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                x: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
                y: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
              }),
              v.description(
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              ),
            ),
          ),
        ),
        v.description(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      ),
    ),
    hide_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
      ),
    ),
    is_eid: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signing_options: v.optional(
      v.pipe(
        v.object({
          default_type: v.pipe(
            v.picklist(['draw', 'phone', 'type', 'upload']),
            v.description('The default type shown (limited to the listed types)'),
          ),
          draw: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows drawing the signature'),
          ),
          phone: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows using a smartphone to email the signature'),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows typing the signature'),
          ),
          upload: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows uploading the signature'),
          ),
          force_advanced_signature_details: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Turning on advanced signature details for the signature request'),
          ),
        }),
        v.description(
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        ),
      ),
    ),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    use_text_tags: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description(
          'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
        ),
      ),
    ),
  }),
  json: SignatureRequestSendRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestSendWithTemplateHandler = defineHandler({
  form: v.pipe(
    v.object({
      template_ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      ),
      allow_decline: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        ),
      ),
      ccs: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubCCSchema),
          ),
          v.description(
            'Add CC email recipients. Required when a CC role exists for the Template.',
          ),
        ),
      ),
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
          ),
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  editor: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      ),
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    ),
                  ),
                  required: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    v.description(
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    ),
                  ),
                  value: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                ),
              ),
            ),
          ),
          v.description(
            'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
          ),
        ),
      ),
      files: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          v.description(
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      file_urls: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      is_eid: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        ),
      ),
      message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5000)),
          v.description('The custom message in the email that will be sent to the signers.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          ),
        ),
      ),
      signers: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubSignatureRequestTemplateSignerSchema),
        ),
        v.description('Add Signers to your Templated-based Signature Request.'),
      ),
      signing_options: v.optional(
        v.pipe(
          v.object({
            default_type: v.pipe(
              v.picklist(['draw', 'phone', 'type', 'upload']),
              v.description('The default type shown (limited to the listed types)'),
            ),
            draw: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows drawing the signature'),
            ),
            phone: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows using a smartphone to email the signature'),
            ),
            type: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows typing the signature'),
            ),
            upload: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows uploading the signature'),
            ),
            force_advanced_signature_details: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Turning on advanced signature details for the signature request'),
            ),
          }),
          v.description(
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          ),
        ),
      ),
      signing_redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL you want signers redirected to after they successfully sign.'),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The subject in the email that will be sent to the signers.'),
        ),
      ),
      test_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title you want to assign to the SignatureRequest.'),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
        ),
      ),
    }),
    v.description(''),
  ),
  json: SignatureRequestSendWithTemplateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const postSignatureRequestUpdateSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  json: SignatureRequestUpdateRequestSchema,
  response: SignatureRequestGetResponseSchema,
})

export const putTeamAddMemberHandler = defineHandler({
  query: v.partial(v.object({ team_id: v.string() })),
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
  query: v.partial(v.object({ team_id: v.string() })),
  response: TeamGetInfoResponseSchema,
})

export const getTeamInvitesHandler = defineHandler({
  query: v.partial(v.object({ email_address: v.string() })),
  response: TeamInvitesResponseSchema,
})

export const getTeamMembersTeamIdHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: TeamMembersResponseSchema,
})

export const postTeamRemoveMemberHandler = defineHandler({
  json: TeamRemoveMemberRequestSchema,
  response: TeamGetResponseSchema,
})

export const getTeamSettingsHandler = defineHandler({
  query: v.partial(v.object({ team_id: v.string() })),
  response: TeamSettingsResponseSchema,
})

export const postTeamSettingsHandler = defineHandler({
  query: v.partial(v.object({ team_id: v.string() })),
  json: TeamSettingsUpdateRequestSchema,
  response: TeamSettingsResponseSchema,
})

export const getTeamSubTeamsTeamIdHandler = defineHandler({
  param: v.object({ team_id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: TeamSubTeamsResponseSchema,
})

export const postTemplateAddUserTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: TemplateAddUserRequestSchema,
  response: TemplateGetResponseSchema,
})

export const postTemplateCreateHandler = defineHandler({
  form: v.object({
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    allow_reassign: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              instructions: v.optional(
                v.pipe(v.string(), v.description('The instructions for uploading the attachment.')),
              ),
              name: v.pipe(v.string(), v.description('The name of attachment.')),
              required: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description('Determines if the attachment must be uploaded.'),
              ),
              signer_index: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
              ),
            }),
          ),
        ),
        v.description('A list describing the attachments'),
      ),
    ),
    cc_roles: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'The CC roles that must be assigned when using the template to send a signature request',
        ),
      ),
    ),
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    form_field_groups: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubFormFieldGroupSchema),
        ),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
              trigger_operator: v.pipe(
                v.optional(v.string(), 'AND'),
                v.description(
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
                ),
              ),
              triggers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                      ),
                      operator: v.pipe(
                        v.picklist(['any', 'is', 'match', 'none', 'not']),
                        v.description(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                      ),
                      value: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          ),
                        ),
                      ),
                      values: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.length(1),
                ),
                v.description(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              ),
              actions: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      field_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          ),
                        ),
                      ),
                      group_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                      ),
                      hidden: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        ),
                      ),
                      type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
              ),
            }),
          ),
        ),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.object({
              document_index: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              ),
              api_id: v.pipe(
                v.string(),
                v.description(
                  'An identifier for the field that is unique across all documents in the request.',
                ),
              ),
              height: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Size of the field in pixels.'),
              ),
              name: v.optional(v.pipe(v.string(), v.description('Display name for the field.'))),
              page: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
                ),
              ),
              required: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Whether this field is required.'),
              ),
              signer: v.pipe(
                v.string(),
                v.description(
                  'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                ),
              ),
              type: v.string(),
              width: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Size of the field in pixels.'),
              ),
              x: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Location coordinates of the field in pixels.'),
              ),
              y: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('Location coordinates of the field in pixels.'),
              ),
            }),
            v.description(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ),
        ),
      ),
      v.description(
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
      ),
    ),
    merge_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubMergeFieldSchema),
        ),
        v.description(
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The default template email message.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    signer_roles: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'The role name of the signer that will be displayed when the template is used to create a signature request.',
                ),
              ),
              order: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                  ),
                ),
                v.description('The order in which this signer role is required to sign.'),
              ),
            }),
          ),
        ),
      ),
      v.description(
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('The template title (alias).'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(v.string(), v.description('The title you want to assign to the SignatureRequest.')),
    ),
    use_preexisting_fields: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
  }),
  json: TemplateCreateRequestSchema,
  response: TemplateCreateResponseSchema,
})

export const postTemplateCreateEmbeddedDraftHandler = defineHandler({
  form: v.object({
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    allow_ccs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
      ),
    ),
    allow_reassign: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      ),
    ),
    attachments: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              instructions: v.optional(
                v.pipe(v.string(), v.description('The instructions for uploading the attachment.')),
              ),
              name: v.pipe(v.string(), v.description('The name of attachment.')),
              required: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description('Determines if the attachment must be uploaded.'),
              ),
              signer_index: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
              ),
            }),
          ),
        ),
        v.description('A list describing the attachments'),
      ),
    ),
    cc_roles: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'The CC roles that must be assigned when using the template to send a signature request',
        ),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
      ),
    ),
    editor_options: v.optional(
      v.pipe(
        v.object({
          allow_edit_signers: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows requesters to edit the list of signers'),
          ),
          allow_edit_documents: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows requesters to edit documents, including delete and add'),
          ),
        }),
        v.description(
          'This allows the requester to specify editor options when a preparing a document',
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    force_signer_roles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Provide users the ability to review/edit the template signer roles.'),
    ),
    force_subject_message: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Provide users the ability to review/edit the template subject and message.'),
    ),
    form_field_groups: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubFormFieldGroupSchema),
        ),
        v.description(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      ),
    ),
    form_field_rules: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
              trigger_operator: v.pipe(
                v.optional(v.string(), 'AND'),
                v.description(
                  'Currently only `AND` is supported. Support for `OR` is being worked on.',
                ),
              ),
              triggers: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                      ),
                      operator: v.pipe(
                        v.picklist(['any', 'is', 'match', 'none', 'not']),
                        v.description(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                      ),
                      value: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                          ),
                        ),
                      ),
                      values: v.optional(
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          v.description(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.length(1),
                ),
                v.description(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              ),
              actions: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      field_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                          ),
                        ),
                      ),
                      group_id: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                      ),
                      hidden: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                        ),
                      ),
                      type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                    }),
                  ),
                  v.minLength(1),
                ),
                v.description(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
              ),
            }),
          ),
        ),
        v.description('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      ),
    ),
    form_fields_per_document: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                document_index: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                  ),
                ),
                api_id: v.pipe(
                  v.string(),
                  v.description(
                    'An identifier for the field that is unique across all documents in the request.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                name: v.optional(v.pipe(v.string(), v.description('Display name for the field.'))),
                page: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description(
                      'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    ),
                  ),
                ),
                required: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether this field is required.'),
                ),
                signer: v.pipe(
                  v.string(),
                  v.description(
                    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  ),
                ),
                type: v.string(),
                width: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Size of the field in pixels.'),
                ),
                x: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
                y: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('Location coordinates of the field in pixels.'),
                ),
              }),
              v.description(
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
              ),
            ),
          ),
        ),
        v.description(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      ),
    ),
    merge_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubMergeFieldSchema),
        ),
        v.description(
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The default template email message.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    show_preview: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      ),
    ),
    show_progress_stepper: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      ),
    ),
    signer_roles: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description(
                    'The role name of the signer that will be displayed when the template is used to create a signature request.',
                  ),
                ),
                order: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                  v.description('The order in which this signer role is required to sign.'),
                ),
              }),
            ),
          ),
        ),
        v.description(
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
        ),
      ),
    ),
    skip_me_now: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(200)),
        v.description('The template title (alias).'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(v.string(), v.description('The title you want to assign to the SignatureRequest.')),
    ),
    use_preexisting_fields: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
      ),
    ),
    ignore_text_tags_extraction_errors: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
      ),
    ),
  }),
  json: TemplateCreateEmbeddedDraftRequestSchema,
  response: TemplateCreateEmbeddedDraftResponseSchema,
})

export const postTemplateDeleteTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
})

export const getTemplateFilesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  query: v.partial(v.object({ file_type: v.picklist(['pdf', 'zip']) })),
})

export const getTemplateFilesAsDataUriTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  response: FileResponseDataUriSchema,
})

export const getTemplateFilesAsFileUrlTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  query: v.object({
    force_download: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: FileResponseSchema,
})

export const getTemplateTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  response: TemplateGetResponseSchema,
})

export const getTemplateListHandler = defineHandler({
  query: v.object({
    account_id: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    query: v.optional(v.string()),
  }),
  response: TemplateListResponseSchema,
})

export const postTemplateRemoveUserTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: TemplateRemoveUserRequestSchema,
  response: TemplateGetResponseSchema,
})

export const postTemplateUpdateFilesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  form: v.object({
    client_id: v.optional(
      v.pipe(
        v.string(),
        v.description("Client id of the app you're using to update this template."),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The new default template email message.'),
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The new default template email subject.'),
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
  }),
  json: TemplateUpdateFilesRequestSchema,
  response: TemplateUpdateFilesResponseSchema,
})

export const postUnclaimedDraftCreateHandler = defineHandler({
  form: v.pipe(
    v.object({
      files: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          v.description(
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      file_urls: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      allow_decline: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        ),
      ),
      attachments: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                instructions: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The instructions for uploading the attachment.'),
                  ),
                ),
                name: v.pipe(v.string(), v.description('The name of attachment.')),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Determines if the attachment must be uploaded.'),
                ),
                signer_index: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                  ),
                ),
              }),
            ),
          ),
          v.description('A list describing the attachments'),
        ),
      ),
      cc_email_addresses: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email())),
          ),
          v.description('The email addresses that should be CCed.'),
        ),
      ),
      client_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
          ),
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  editor: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      ),
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    ),
                  ),
                  required: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    v.description(
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    ),
                  ),
                  value: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                ),
              ),
            ),
          ),
          v.description(
            'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          ),
        ),
      ),
      field_options: v.optional(SubFieldOptionsSchema),
      form_field_groups: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubFormFieldGroupSchema),
          ),
          v.description(
            'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          ),
        ),
      ),
      form_field_rules: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
                trigger_operator: v.pipe(
                  v.optional(v.string(), 'AND'),
                  v.description(
                    'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  ),
                ),
                triggers: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                        operator: v.pipe(
                          v.picklist(['any', 'is', 'match', 'none', 'not']),
                          v.description(
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                          ),
                        ),
                        value: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            ),
                          ),
                        ),
                        values: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description(
                              '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.length(1),
                  ),
                  v.description(
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  ),
                ),
                actions: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        field_id: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                            ),
                          ),
                        ),
                        group_id: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                            ),
                          ),
                        ),
                        hidden: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        ),
                        type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                      }),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          ),
        ),
      ),
      form_fields_per_document: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  document_index: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                    ),
                  ),
                  api_id: v.pipe(
                    v.string(),
                    v.description(
                      'An identifier for the field that is unique across all documents in the request.',
                    ),
                  ),
                  height: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Size of the field in pixels.'),
                  ),
                  name: v.optional(
                    v.pipe(v.string(), v.description('Display name for the field.')),
                  ),
                  page: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                      v.description(
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                      ),
                    ),
                  ),
                  required: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Whether this field is required.'),
                  ),
                  signer: v.pipe(
                    v.string(),
                    v.description(
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                    ),
                  ),
                  type: v.string(),
                  width: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Size of the field in pixels.'),
                  ),
                  x: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Location coordinates of the field in pixels.'),
                  ),
                  y: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Location coordinates of the field in pixels.'),
                  ),
                }),
                v.description(
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                ),
              ),
            ),
          ),
          v.description(
            'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          ),
        ),
      ),
      hide_text_tags: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        ),
      ),
      message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5000)),
          v.description('The custom message in the email that will be sent to the signers.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          ),
        ),
      ),
      show_progress_stepper: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
      ),
      signers: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                email_address: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('The email address of the signer.'),
                ),
                name: v.pipe(v.string(), v.description('The name of the signer.')),
                order: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description('The order the signer is required to sign in.'),
                  ),
                ),
              }),
            ),
          ),
          v.description('Add Signers to your Unclaimed Draft Signature Request.'),
        ),
      ),
      signing_options: v.optional(
        v.pipe(
          v.object({
            default_type: v.pipe(
              v.picklist(['draw', 'phone', 'type', 'upload']),
              v.description('The default type shown (limited to the listed types)'),
            ),
            draw: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows drawing the signature'),
            ),
            phone: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows using a smartphone to email the signature'),
            ),
            type: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows typing the signature'),
            ),
            upload: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows uploading the signature'),
            ),
            force_advanced_signature_details: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Turning on advanced signature details for the signature request'),
            ),
          }),
          v.description(
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          ),
        ),
      ),
      signing_redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL you want signers redirected to after they successfully sign.'),
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('The subject in the email that will be sent to the signers.'),
        ),
      ),
      test_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      ),
      type: v.pipe(
        v.picklist(['send_document', 'request_signature']),
        v.description(
          'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
        ),
      ),
      use_preexisting_fields: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      ),
      use_text_tags: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      ),
      ignore_text_tags_extraction_errors: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
          ),
        ),
      ),
    }),
    v.description(''),
  ),
  json: UnclaimedDraftCreateRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})

export const postUnclaimedDraftCreateEmbeddedHandler = defineHandler({
  form: v.pipe(
    v.object({
      files: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          v.description(
            'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      file_urls: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
          ),
        ),
      ),
      allow_ccs: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
        ),
      ),
      allow_decline: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
        ),
      ),
      allow_reassign: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        ),
      ),
      attachments: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                instructions: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The instructions for uploading the attachment.'),
                  ),
                ),
                name: v.pipe(v.string(), v.description('The name of attachment.')),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description('Determines if the attachment must be uploaded.'),
                ),
                signer_index: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                  ),
                ),
              }),
            ),
          ),
          v.description('A list describing the attachments'),
        ),
      ),
      cc_email_addresses: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.email())),
          ),
          v.description('The email addresses that should be CCed.'),
        ),
      ),
      client_id: v.pipe(
        v.string(),
        v.description(
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  editor: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                      ),
                    ),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                    ),
                  ),
                  required: v.pipe(
                    v.optional(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      'false',
                    ),
                    v.description(
                      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                    ),
                  ),
                  value: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                      ),
                    ),
                  ),
                }),
                v.description(
                  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
                ),
              ),
            ),
          ),
          v.description(
            'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
          ),
        ),
      ),
      editor_options: v.optional(
        v.pipe(
          v.object({
            allow_edit_signers: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows requesters to edit the list of signers'),
            ),
            allow_edit_documents: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows requesters to edit documents, including delete and add'),
            ),
          }),
          v.description(
            'This allows the requester to specify editor options when a preparing a document',
          ),
        ),
      ),
      field_options: v.optional(SubFieldOptionsSchema),
      force_signer_page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description('Provide users the ability to review/edit the signers.'),
      ),
      force_subject_message: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description('Provide users the ability to review/edit the subject and message.'),
      ),
      form_field_groups: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubFormFieldGroupSchema),
          ),
          v.description(
            'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
          ),
        ),
      ),
      form_field_rules: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('Must be unique across all defined rules.')),
                trigger_operator: v.pipe(
                  v.optional(v.string(), 'AND'),
                  v.description(
                    'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  ),
                ),
                triggers: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                          ),
                        ),
                        operator: v.pipe(
                          v.picklist(['any', 'is', 'match', 'none', 'not']),
                          v.description(
                            'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                          ),
                        ),
                        value: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            ),
                          ),
                        ),
                        values: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(v.string()),
                            ),
                            v.description(
                              '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.length(1),
                  ),
                  v.description(
                    'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  ),
                ),
                actions: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        field_id: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                            ),
                          ),
                        ),
                        group_id: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                            ),
                          ),
                        ),
                        hidden: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        ),
                        type: v.picklist(['change-field-visibility', 'change-group-visibility']),
                      }),
                    ),
                    v.minLength(1),
                  ),
                  v.description(
                    'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          ),
        ),
      ),
      form_fields_per_document: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.object({
                  document_index: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                    ),
                  ),
                  api_id: v.pipe(
                    v.string(),
                    v.description(
                      'An identifier for the field that is unique across all documents in the request.',
                    ),
                  ),
                  height: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Size of the field in pixels.'),
                  ),
                  name: v.optional(
                    v.pipe(v.string(), v.description('Display name for the field.')),
                  ),
                  page: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) => (input === 'null' ? null : input)),
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                      v.description(
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                      ),
                    ),
                  ),
                  required: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Whether this field is required.'),
                  ),
                  signer: v.pipe(
                    v.string(),
                    v.description(
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                    ),
                  ),
                  type: v.string(),
                  width: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Size of the field in pixels.'),
                  ),
                  x: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Location coordinates of the field in pixels.'),
                  ),
                  y: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('Location coordinates of the field in pixels.'),
                  ),
                }),
                v.description(
                  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                ),
              ),
            ),
          ),
          v.description(
            'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          ),
        ),
      ),
      hide_text_tags: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        ),
      ),
      hold_request: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
        ),
      ),
      is_for_embedded_signing: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
        ),
      ),
      message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(5000)),
          v.description('The custom message in the email that will be sent to the signers.'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
          ),
        ),
      ),
      requester_email_address: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
        ),
      ),
      requesting_redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL you want signers redirected to after they successfully request a signature.',
          ),
        ),
      ),
      show_preview: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
          ),
        ),
      ),
      show_progress_stepper: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        v.description(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
      ),
      signers: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                email_address: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('The email address of the signer.'),
                ),
                name: v.pipe(v.string(), v.description('The name of the signer.')),
                order: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description('The order the signer is required to sign in.'),
                  ),
                ),
              }),
            ),
          ),
          v.description('Add Signers to your Unclaimed Draft Signature Request.'),
        ),
      ),
      signing_options: v.optional(
        v.pipe(
          v.object({
            default_type: v.pipe(
              v.picklist(['draw', 'phone', 'type', 'upload']),
              v.description('The default type shown (limited to the listed types)'),
            ),
            draw: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows drawing the signature'),
            ),
            phone: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows using a smartphone to email the signature'),
            ),
            type: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows typing the signature'),
            ),
            upload: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Allows uploading the signature'),
            ),
            force_advanced_signature_details: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                'false',
              ),
              v.description('Turning on advanced signature details for the signature request'),
            ),
          }),
          v.description(
            'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
          ),
        ),
      ),
      signing_redirect_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL you want signers redirected to after they successfully sign.'),
        ),
      ),
      skip_me_now: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        ),
      ),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('The subject in the email that will be sent to the signers.'),
        ),
      ),
      test_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      ),
      type: v.pipe(
        v.optional(v.picklist(['send_document', 'request_signature']), 'request_signature'),
        v.description(
          'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
        ),
      ),
      use_preexisting_fields: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      ),
      use_text_tags: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      ),
      ignore_text_tags_extraction_errors: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      ),
      populate_auto_fill_fields: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.description(
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.description(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
          ),
        ),
      ),
    }),
    v.description(''),
  ),
  json: UnclaimedDraftCreateEmbeddedRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})

export const postUnclaimedDraftCreateEmbeddedWithTemplateHandler = defineHandler({
  form: v.object({
    allow_decline: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
    ),
    allow_reassign: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
      ),
    ),
    ccs: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubCCSchema),
        ),
        v.description('Add CC email recipients. Required when a CC role exists for the Template.'),
      ),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      ),
    ),
    custom_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                editor: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
                    ),
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
                  ),
                ),
                required: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                  ),
                ),
                value: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
                    ),
                  ),
                ),
              }),
              v.description(
                'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
              ),
            ),
          ),
        ),
        v.description(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      ),
    ),
    editor_options: v.optional(
      v.pipe(
        v.object({
          allow_edit_signers: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows requesters to edit the list of signers'),
          ),
          allow_edit_documents: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows requesters to edit documents, including delete and add'),
          ),
        }),
        v.description(
          'This allows the requester to specify editor options when a preparing a document',
        ),
      ),
    ),
    field_options: v.optional(SubFieldOptionsSchema),
    files: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.file()),
        ),
        v.description(
          'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
        ),
      ),
    ),
    file_urls: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
        ),
      ),
    ),
    force_signer_roles: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Provide users the ability to review/edit the template signer roles.'),
    ),
    force_subject_message: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Provide users the ability to review/edit the template subject and message.'),
    ),
    hold_request: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
      ),
    ),
    is_for_embedded_signing: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(5000)),
        v.description('The custom message in the email that will be sent to the signers.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
        ),
      ),
    ),
    preview_only: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
      ),
    ),
    requester_email_address: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description(
        'The email address of the user that should be designated as the requester of this draft.',
      ),
    ),
    requesting_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL you want signers redirected to after they successfully request a signature.',
        ),
      ),
    ),
    show_preview: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
      ),
    ),
    show_progress_stepper: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
      ),
    ),
    signers: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubUnclaimedDraftTemplateSignerSchema),
        ),
        v.description('Add Signers to your Templated-based Signature Request.'),
      ),
    ),
    signing_options: v.optional(
      v.pipe(
        v.object({
          default_type: v.pipe(
            v.picklist(['draw', 'phone', 'type', 'upload']),
            v.description('The default type shown (limited to the listed types)'),
          ),
          draw: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows drawing the signature'),
          ),
          phone: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows using a smartphone to email the signature'),
          ),
          type: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows typing the signature'),
          ),
          upload: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Allows uploading the signature'),
          ),
          force_advanced_signature_details: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Turning on advanced signature details for the signature request'),
          ),
        }),
        v.description(
          'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
        ),
      ),
    ),
    signing_redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL you want signers redirected to after they successfully sign.'),
      ),
    ),
    skip_me_now: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
      ),
    ),
    subject: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The subject in the email that will be sent to the signers.'),
      ),
    ),
    template_ids: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description(
        'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
      ),
    ),
    test_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
      ),
    ),
    title: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The title you want to assign to the SignatureRequest.'),
      ),
    ),
    populate_auto_fill_fields: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
      ),
    ),
    allow_ccs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
      ),
    ),
  }),
  json: UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})

export const postUnclaimedDraftEditAndResendSignatureRequestIdHandler = defineHandler({
  param: v.object({ signature_request_id: v.string() }),
  json: UnclaimedDraftEditAndResendRequestSchema,
  response: UnclaimedDraftCreateResponseSchema,
})
