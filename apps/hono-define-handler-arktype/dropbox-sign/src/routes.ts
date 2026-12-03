import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountApiKeyCreateRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Name for the API key. Must be unique on the account and at most 25 characters.'),
})

export type AccountApiKeyCreateRequest = typeof AccountApiKeyCreateRequestSchema.infer

export const AccountApiKeyUpdateRequestSchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
    ),
  )
    .or('null')
    .describe('New name for the API key. Must be unique on the account and at most 25 characters.'),
  'is_primary?': type('boolean | null').describe(
    "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
  ),
})

export type AccountApiKeyUpdateRequest = typeof AccountApiKeyUpdateRequestSchema.infer

export const AccountCreateRequestSchema = type({
  'client_id?': type('string').describe(
    'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
  ),
  'client_secret?': type('string').describe(
    'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
  ),
  email_address: type('string.email').describe(
    'The email address which will be associated with the new Account.',
  ),
  'locale?': type('string').describe(
    'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
  ),
})

export type AccountCreateRequest = typeof AccountCreateRequestSchema.infer

export const DateFormatSchema = type("'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY/MM/DD'").describe(
  'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
)

export type DateFormat = typeof DateFormatSchema.infer

export const RequiredSignatureTypeSchema = type("'draw' | 'phone' | 'type' | 'upload'").describe(
  'A signature creation method a signer may use.',
)

export type RequiredSignatureType = typeof RequiredSignatureTypeSchema.infer

export const AccountSettingsUpdateRequestSchema = type({
  'set?': type({
    'company?': type('string').describe('Company name associated with this account or team.'),
    'custom_signing_redirect_enabled?': type('boolean').describe(
      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
    ),
    'custom_signing_redirect_url?': type('string').describe(
      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
    ),
    'custom_tagline?': type('string').describe(
      'Company tagline shown with the account or team branding.',
    ),
    'date_format?': DateFormatSchema.describe(
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
    ),
    'is_signature_reminders_enabled?': type('boolean').describe(
      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
    ),
    'request_email_from?': type('string').describe(
      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
    ),
    'request_email_signature?': type('string').describe(
      'Text appended to the end of signature request emails.',
    ),
    'required_signature_types?': type(RequiredSignatureTypeSchema)
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe('Signature creation methods a signer is allowed to use.'),
    'should_enable_tamper_proof?': type('boolean').describe(
      'Whether a tamper-proof seal is applied to sent signature requests.',
    ),
    'should_include_distinct_pdfs?': type('boolean').describe(
      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
    ),
    'should_offer_signer_access_code?': type('boolean').describe(
      'Whether senders can require a custom access code before a signer can open a document.',
    ),
    'should_offer_signer_sms_authentication?': type('boolean').describe(
      'Whether senders can require a text-message verification code before a signer can open a document.',
    ),
    'should_remove_document_id?': type('boolean').describe(
      'Whether the document ID is removed from all pages of sent documents.',
    ),
    'is_notify_on_sign_enabled?': type('boolean').describe(
      'Whether to notify the account when someone signs a document it sent.',
    ),
    'is_notify_on_view_enabled?': type('boolean').describe(
      'Whether to notify the account when someone opens a document it sent.',
    ),
    'should_autocomplete?': type('boolean').describe(
      'Whether values entered in text fields are saved and suggested for future signature requests.',
    ),
    'should_include_requested_pdfs?': type('boolean').describe(
      'Whether to email the account a PDF copy when a signature request it sent is completed.',
    ),
    'should_include_requested_pdfs_for_others?': type('boolean').describe(
      'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
    ),
    'should_include_sent_doc_pdfs?': type('boolean').describe(
      'Whether to email the account a PDF copy when it sends a document.',
    ),
    'should_include_sent_doc_pdfs_for_others?': type('boolean').describe(
      'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
    ),
    'should_send_daily_summary?': type('boolean').describe(
      'Whether to send the account a daily email summarizing outstanding signature requests.',
    ),
    'should_send_embedded_signature_conf_emails?': type('boolean').describe(
      'Whether to notify the account when it signs a document on a third-party site.',
    ),
    'should_send_ordered_sr_email?': type('boolean').describe(
      'Whether to notify all parties when an ordered signature request starts.',
    ),
    'should_send_outbound_conf_emails?': type('boolean').describe(
      'Whether to notify the account when it signs and sends a document.',
    ),
    'template_link_signature_emails_enabled?': type('boolean').describe(
      'Whether to notify the account when someone signs a document sent by its team through a template link.',
    ),
  })
    .narrow((data) =>
      Object.entries(data).every(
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
          ].includes(key) || type('unknown').allows(value),
      ),
    )
    .describe(
      'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
    ),
  'unset?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
    ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type AccountSettingsUpdateRequest = typeof AccountSettingsUpdateRequestSchema.infer

export const AccountUpdateRequestSchema = type({
  'account_id?': type('string | null').describe('The ID of the Account'),
  'callback_url?': type('string').describe('The URL that Dropbox Sign should POST events to.'),
  'locale?': type('string').describe(
    'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
  ),
})

export type AccountUpdateRequest = typeof AccountUpdateRequestSchema.infer

export const AccountVerifyRequestSchema = type({
  email_address: type('string.email').describe('Email address to run the verification for.'),
})

export type AccountVerifyRequest = typeof AccountVerifyRequestSchema.infer

export const SubOAuthSchema = type({
  'callback_url?': type('string').describe(
    'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
  ),
  'scopes?': type(
    "'request_signature' | 'basic_account_info' | 'account_access' | 'signature_request_access' | 'template_access' | 'team_access' | 'api_app_access' | ''",
  )
    .array()
    .describe(
      'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
    ),
}).describe('OAuth related parameters.')

export type SubOAuth = typeof SubOAuthSchema.infer

export const SubOptionsSchema = type({
  'can_insert_everywhere?': type('boolean').describe(
    'Determines if signers can use "Insert Everywhere" when signing a document.',
  ),
}).describe('Additional options supported by API App.')

export type SubOptions = typeof SubOptionsSchema.infer

export const SubWhiteLabelingOptionsSchema = type({
  'header_background_color?': 'string',
  'legal_version?': "'terms1' | 'terms2'",
  'link_color?': 'string',
  'page_background_color?': 'string',
  'primary_button_color?': 'string',
  'primary_button_color_hover?': 'string',
  'primary_button_text_color?': 'string',
  'primary_button_text_color_hover?': 'string',
  'secondary_button_color?': 'string',
  'secondary_button_color_hover?': 'string',
  'secondary_button_text_color?': 'string',
  'secondary_button_text_color_hover?': 'string',
  'text_color1?': 'string',
  'text_color2?': 'string',
  'reset_to_default?': type('boolean').describe(
    'Resets white labeling options to defaults. Only useful when updating an API App.',
  ),
}).describe(
  "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
)

export type SubWhiteLabelingOptions = typeof SubWhiteLabelingOptionsSchema.infer

export const ApiAppCreateRequestSchema = type({
  'callback_url?': type('string').describe(
    'The URL at which the ApiApp should receive event callbacks.',
  ),
  'custom_logo_file?': type('File').describe(
    'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
  ),
  domains: type('string[]')
    .and(type('1 <= unknown[] <= 10'))
    .describe('The domain names the ApiApp will be associated with.'),
  name: type('string').describe('The name you want to assign to the ApiApp.'),
  'oauth?': SubOAuthSchema,
  'options?': SubOptionsSchema,
  'white_labeling_options?': SubWhiteLabelingOptionsSchema,
})

export type ApiAppCreateRequest = typeof ApiAppCreateRequestSchema.infer

export const ApiAppUpdateRequestSchema = type({
  'callback_url?': type('string').describe(
    'The URL at which the API App should receive event callbacks.',
  ),
  'custom_logo_file?': type('File').describe(
    'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
  ),
  'domains?': type('string[]')
    .and(type('unknown[] <= 10'))
    .describe('The domain names the ApiApp will be associated with.'),
  'name?': type('string').describe('The name you want to assign to the ApiApp.'),
  'oauth?': SubOAuthSchema,
  'options?': SubOptionsSchema,
  'white_labeling_options?': SubWhiteLabelingOptionsSchema,
})

export type ApiAppUpdateRequest = typeof ApiAppUpdateRequestSchema.infer

export const DocumentFieldDetectionRequestSchema = type({
  'file?': type('File').describe(
    'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
  ),
  'file_url?': type('string.url').describe(
    'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
  ),
  detection_mode: type(type('string').and(/^annotations$/))
    .or(type('string').and(/^text_tags$/))
    .describe(
      'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
    ),
  'page_range?': type('string')
    .and(/^(?:all|\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)$/)
    .describe(
      'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
    ),
})

export type DocumentFieldDetectionRequest = typeof DocumentFieldDetectionRequestSchema.infer

export const SubEditorOptionsSchema = type({
  'allow_edit_signers?': type('boolean').describe('Allows requesters to edit the list of signers'),
  'allow_edit_documents?': type('boolean').describe(
    'Allows requesters to edit documents, including delete and add',
  ),
}).describe('This allows the requester to specify editor options when a preparing a document')

export type SubEditorOptions = typeof SubEditorOptionsSchema.infer

export const SubMergeFieldSchema = type({
  name: type('string').describe('The name of the merge field. Must be unique.'),
  type: type("'text' | 'checkbox'").describe('The type of merge field.'),
})

export type SubMergeField = typeof SubMergeFieldSchema.infer

export const EmbeddedEditUrlRequestSchema = type({
  'allow_edit_ccs?': type('boolean').describe(
    'This allows the requester to enable/disable to add or change CC roles when editing the template.',
  ),
  'cc_roles?': type('string[]').describe(
    'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
  ),
  'editor_options?': SubEditorOptionsSchema,
  'force_signer_roles?': type('boolean').describe(
    'Provide users the ability to review/edit the template signer roles.',
  ),
  'force_subject_message?': type('boolean').describe(
    'Provide users the ability to review/edit the template subject and message.',
  ),
  'merge_fields?': type(SubMergeFieldSchema)
    .array()
    .describe(
      'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
    ),
  'preview_only?': type('boolean').describe(
    "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
  ),
  'show_preview?': type('boolean').describe(
    'This allows the requester to enable the editor/preview experience.',
  ),
  'show_progress_stepper?': type('boolean').describe(
    'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  ),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
  ),
})

export type EmbeddedEditUrlRequest = typeof EmbeddedEditUrlRequestSchema.infer

export const FaxLineAddUserRequestSchema = type({
  number: type('string').describe('The Fax Line number'),
  'account_id?': type('string').describe('Account ID'),
  'email_address?': type('string.email').describe('Email address'),
})

export type FaxLineAddUserRequest = typeof FaxLineAddUserRequestSchema.infer

export const FaxLineAreaCodeGetStateEnumSchema = type.enumerated(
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
)

export type FaxLineAreaCodeGetStateEnum = typeof FaxLineAreaCodeGetStateEnumSchema.infer

export const FaxLineAreaCodeGetProvinceEnumSchema = type(
  "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NT' | 'NS' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
)

export type FaxLineAreaCodeGetProvinceEnum = typeof FaxLineAreaCodeGetProvinceEnumSchema.infer

export const FaxLineAreaCodeGetCountryEnumSchema = type("'CA' | 'US' | 'UK'")

export type FaxLineAreaCodeGetCountryEnum = typeof FaxLineAreaCodeGetCountryEnumSchema.infer

export const FaxLineCreateRequestSchema = type({
  area_code: type('number.integer').describe('Area code of the new Fax Line'),
  country: type("'CA' | 'US' | 'UK'").describe('Country of the area code'),
  'city?': type('string').describe('City of the area code'),
  'account_id?': type('string').describe(
    'Account ID of the account that will be assigned this new Fax Line',
  ),
})

export type FaxLineCreateRequest = typeof FaxLineCreateRequestSchema.infer

export const FaxLineDeleteRequestSchema = type({
  number: type('string').describe('The Fax Line number'),
})

export type FaxLineDeleteRequest = typeof FaxLineDeleteRequestSchema.infer

export const FaxLineRemoveUserRequestSchema = type({
  number: type('string').describe('The Fax Line number'),
  'account_id?': type('string').describe('Account ID of the user to remove access'),
  'email_address?': type('string.email').describe('Email address of the user to remove access'),
})

export type FaxLineRemoveUserRequest = typeof FaxLineRemoveUserRequestSchema.infer

export const FaxSendRequestSchema = type({
  recipient: type('string').describe(
    'Recipient of the fax \nCan be a phone number in E.164 format or email address',
  ),
  'sender?': type('string').describe('Fax Send From Sender (used only with fax number)'),
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'test_mode?': type('boolean').describe('API Test Mode Setting'),
  'cover_page_to?': type('string').describe('Fax cover page recipient information'),
  'cover_page_from?': type('string').describe('Fax cover page sender information'),
  'cover_page_message?': type('string').describe('Fax Cover Page Message'),
  'title?': type('string').describe('Fax Title'),
})

export type FaxSendRequest = typeof FaxSendRequestSchema.infer

export const OAuthTokenGenerateRequestSchema = type({
  client_id: type('string').describe('The client id of the app requesting authorization.'),
  client_secret: type('string').describe('The secret token of your app.'),
  code: type('string').describe('The code passed to your callback when the user granted access.'),
  grant_type: type('string').describe('When generating a new token use `authorization_code`.'),
  state: type('string').describe('Same as the state you specified earlier.'),
})

export type OAuthTokenGenerateRequest = typeof OAuthTokenGenerateRequestSchema.infer

export const OAuthTokenRefreshRequestSchema = type({
  grant_type: type('string').describe('When refreshing an existing token use `refresh_token`.'),
  refresh_token: type('string').describe(
    'The token provided when you got the expired access token.',
  ),
  'client_id?': type('string').describe(
    'The client ID for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
  ),
  'client_secret?': type('string').describe(
    'The client secret for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
  ),
})

export type OAuthTokenRefreshRequest = typeof OAuthTokenRefreshRequestSchema.infer

export const ReportCreateRequestSchema = type({
  end_date: type('string').describe(
    'The (inclusive) end date for the report data in `MM/DD/YYYY` format.',
  ),
  report_type: type(
    type("'user_activity' | 'document_status' | 'sms_activity' | 'fax_usage'").array(),
  )
    .and(type('1 <= unknown[] <= 2'))
    .describe(
      'The type(s) of the report you are requesting. Allowed values are `user_activity` and `document_status`. User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
    ),
  start_date: type('string').describe(
    'The (inclusive) start date for the report data in `MM/DD/YYYY` format.',
  ),
})

export type ReportCreateRequest = typeof ReportCreateRequestSchema.infer

export const SubBulkSignerListCustomFieldSchema = type({
  name: type('string').describe(
    "The name of the custom field. Must be the field's `name` or `api_id`.",
  ),
  value: type('string').describe('The value of the custom field.'),
})

export type SubBulkSignerListCustomField = typeof SubBulkSignerListCustomFieldSchema.infer

export const SubSignatureRequestTemplateSignerSchema = type({
  role: type('string').describe(
    "Must match an existing role in chosen Template(s). It's case-sensitive.",
  ),
  name: type('string').describe('The name of the signer.'),
  email_address: type('string.email').describe('The email address of the signer.'),
  'pin?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe("The 4- to 12-character access code that will secure this signer's signature page."),
  'sms_phone_number?': type('string').describe(
    "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
  ),
  'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
    'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
  ),
})

export type SubSignatureRequestTemplateSigner = typeof SubSignatureRequestTemplateSignerSchema.infer

export const SubBulkSignerListSchema = type({
  'custom_fields?': type(SubBulkSignerListCustomFieldSchema)
    .array()
    .describe('An array of custom field values.'),
  'signers?': type(SubSignatureRequestTemplateSignerSchema)
    .array()
    .describe(
      'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
    ),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
})

export type SubBulkSignerList = typeof SubBulkSignerListSchema.infer

export const SubCCSchema = type({
  role: type('string').describe(
    'Must match an existing CC role in chosen Template(s). Multiple CC recipients cannot share the same CC role.',
  ),
  email_address: type('string.email').describe('The email address of the CC recipient.'),
})

export type SubCC = typeof SubCCSchema.infer

export const SubCustomFieldSchema = type({
  'editor?': type('string').describe(
    "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
  ),
  name: type('string').describe(
    "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
  ),
  'required?': type('boolean').describe(
    'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
  ),
  'value?': type('string').describe(
    'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
  ),
}).describe(
  'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
)

export type SubCustomField = typeof SubCustomFieldSchema.infer

export const SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema = type({
  template_ids: type('string[]').describe(
    'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  ),
  'signer_file?': type('File').describe(
    "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
  ),
  'signer_list?': type(SubBulkSignerListSchema)
    .array()
    .describe(
      '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'ccs?': type(SubCCSchema)
    .array()
    .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
  client_id: type('string').describe(
    "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestBulkCreateEmbeddedWithTemplateRequest =
  typeof SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema.infer

export const SignatureRequestBulkSendWithTemplateRequestSchema = type({
  template_ids: type('string[]').describe(
    'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  ),
  'signer_file?': type('File').describe(
    "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
  ),
  'signer_list?': type(SubBulkSignerListSchema)
    .array()
    .describe(
      '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'ccs?': type(SubCCSchema)
    .array()
    .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
  'client_id?': type('string').describe(
    'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestBulkSendWithTemplateRequest =
  typeof SignatureRequestBulkSendWithTemplateRequestSchema.infer

export const SubSignatureRequestSignerSchema = type({
  name: type('string').describe('The name of the signer.'),
  email_address: type('string.email').describe('The email address of the signer.'),
  'order?': type('number.integer | null').describe('The order the signer is required to sign in.'),
  'pin?': type('string')
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe("The 4- to 12-character access code that will secure this signer's signature page."),
  'sms_phone_number?': type('string').describe(
    "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
  ),
  'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
    'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
  ),
})

export type SubSignatureRequestSigner = typeof SubSignatureRequestSignerSchema.infer

export const SubSignatureRequestGroupedSignersSchema = type({
  group: type('string').describe('The name of the group.'),
  'order?': type('number.integer | null').describe(
    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
  ),
  signers: type(SubSignatureRequestSignerSchema)
    .array()
    .describe(
      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
    ),
})

export type SubSignatureRequestGroupedSigners = typeof SubSignatureRequestGroupedSignersSchema.infer

export const SubAttachmentSchema = type({
  'instructions?': type('string').describe('The instructions for uploading the attachment.'),
  name: type('string').describe('The name of attachment.'),
  'required?': type('boolean').describe('Determines if the attachment must be uploaded.'),
  signer_index: type('number.integer').describe(
    "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
  ),
})

export type SubAttachment = typeof SubAttachmentSchema.infer

export const SubFieldOptionsSchema = type({
  date_format: type(
    "'MM / DD / YYYY' | 'MM - DD - YYYY' | 'DD / MM / YYYY' | 'DD - MM - YYYY' | 'YYYY / MM / DD' | 'YYYY - MM - DD'",
  ).describe(
    'Allows requester to specify the date format (see list of allowed [formats](/api/reference/constants/#date-formats))\n\n**NOTE:** Only available for Premium and higher.',
  ),
}).describe('This allows the requester to specify field options for a signature request.')

export type SubFieldOptions = typeof SubFieldOptionsSchema.infer

export const SubFormFieldGroupSchema = type({
  group_id: type('string').describe(
    'ID of group. Use this to reference a specific group from the `group` value in `form_fields_per_document`.',
  ),
  group_label: type('string').describe('Name of the group'),
  requirement: type('string').describe(
    'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
  ),
})

export type SubFormFieldGroup = typeof SubFormFieldGroupSchema.infer

export const SubFormFieldRuleTriggerSchema = type({
  id: type('string').describe(
    'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
  ),
  operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
    'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
  ),
  'value?': type('string').describe(
    '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
  ),
  'values?': type('string[]').describe(
    '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
  ),
})

export type SubFormFieldRuleTrigger = typeof SubFormFieldRuleTriggerSchema.infer

export const SubFormFieldRuleActionSchema = type({
  'field_id?': type('string').describe(
    '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
  ),
  'group_id?': type('string').describe(
    '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
  ),
  hidden: type('boolean').describe(
    '`true` to hide the target field when rule is satisfied, otherwise `false`.',
  ),
  type: "'change-field-visibility' | 'change-group-visibility'",
})

export type SubFormFieldRuleAction = typeof SubFormFieldRuleActionSchema.infer

export const SubFormFieldRuleSchema = type({
  id: type('string').describe('Must be unique across all defined rules.'),
  trigger_operator: type('string').describe(
    'Currently only `AND` is supported. Support for `OR` is being worked on.',
  ),
  triggers: type(type(SubFormFieldRuleTriggerSchema).array())
    .and(type('unknown[] == 1'))
    .describe(
      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
    ),
  actions: type(type(SubFormFieldRuleActionSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
    ),
})

export type SubFormFieldRule = typeof SubFormFieldRuleSchema.infer

export const SubFormFieldsPerDocumentBaseSchema = type({
  document_index: type('number.integer').describe(
    'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
  ),
  api_id: type('string').describe(
    'An identifier for the field that is unique across all documents in the request.',
  ),
  height: type('number.integer').describe('Size of the field in pixels.'),
  'name?': type('string').describe('Display name for the field.'),
  'page?': type('number.integer | null').describe(
    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
  ),
  required: type('boolean').describe('Whether this field is required.'),
  signer: type('string').describe(
    'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
  ),
  type: 'string',
  width: type('number.integer').describe('Size of the field in pixels.'),
  x: type('number.integer').describe('Location coordinates of the field in pixels.'),
  y: type('number.integer').describe('Location coordinates of the field in pixels.'),
}).describe(
  'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
)

export type SubFormFieldsPerDocumentBase = typeof SubFormFieldsPerDocumentBaseSchema.infer

export const SubSigningOptionsSchema = type({
  default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
    'The default type shown (limited to the listed types)',
  ),
  'draw?': type('boolean').describe('Allows drawing the signature'),
  'phone?': type('boolean').describe('Allows using a smartphone to email the signature'),
  'type?': type('boolean').describe('Allows typing the signature'),
  'upload?': type('boolean').describe('Allows uploading the signature'),
  'force_advanced_signature_details?': type('boolean').describe(
    'Turning on advanced signature details for the signature request',
  ),
}).describe(
  'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
)

export type SubSigningOptions = typeof SubSigningOptionsSchema.infer

export const SignatureRequestCreateEmbeddedRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'signers?': type(SubSignatureRequestSignerSchema)
    .array()
    .describe(
      'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'grouped_signers?': type(SubSignatureRequestGroupedSignersSchema)
    .array()
    .describe(
      'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_email_addresses?': type('string.email[]').describe(
    'The email addresses that should be CCed.',
  ),
  client_id: type('string').describe(
    "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'field_options?': SubFieldOptionsSchema,
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  'form_fields_per_document?': type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'hide_text_tags?': type('boolean').describe(
    'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'signing_options?': SubSigningOptionsSchema,
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'use_text_tags?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
  'populate_auto_fill_fields?': type('boolean').describe(
    "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  ),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestCreateEmbeddedRequest =
  typeof SignatureRequestCreateEmbeddedRequestSchema.infer

export const SignatureRequestCreateEmbeddedWithTemplateRequestSchema = type({
  template_ids: type('string[]').describe(
    'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'ccs?': type(SubCCSchema)
    .array()
    .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
  client_id: type('string').describe(
    "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    ),
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  signers: type(SubSignatureRequestTemplateSignerSchema)
    .array()
    .describe('Add Signers to your Templated-based Signature Request.'),
  'signing_options?': SubSigningOptionsSchema,
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'populate_auto_fill_fields?': type('boolean').describe(
    "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  ),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestCreateEmbeddedWithTemplateRequest =
  typeof SignatureRequestCreateEmbeddedWithTemplateRequestSchema.infer

export const SignatureRequestEditRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'signers?': type(SubSignatureRequestSignerSchema)
    .array()
    .describe(
      'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'grouped_signers?': type(SubSignatureRequestGroupedSignersSchema)
    .array()
    .describe(
      'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_email_addresses?': type('string.email[]').describe(
    'The email addresses that should be CCed.',
  ),
  'client_id?': type('string').describe(
    'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'field_options?': SubFieldOptionsSchema,
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  'form_fields_per_document?': type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'hide_text_tags?': type('boolean').describe(
    'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  ),
  'is_eid?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'signing_options?': SubSigningOptionsSchema,
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'use_text_tags?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestEditRequest = typeof SignatureRequestEditRequestSchema.infer

export const SignatureRequestEditEmbeddedRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'signers?': type(SubSignatureRequestSignerSchema)
    .array()
    .describe(
      'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'grouped_signers?': type(SubSignatureRequestGroupedSignersSchema)
    .array()
    .describe(
      'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_email_addresses?': type('string.email[]').describe(
    'The email addresses that should be CCed.',
  ),
  client_id: type('string').describe(
    "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'field_options?': SubFieldOptionsSchema,
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  'form_fields_per_document?': type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'hide_text_tags?': type('boolean').describe(
    'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'signing_options?': SubSigningOptionsSchema,
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'use_text_tags?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
  'populate_auto_fill_fields?': type('boolean').describe(
    "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  ),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestEditEmbeddedRequest =
  typeof SignatureRequestEditEmbeddedRequestSchema.infer

export const SignatureRequestEditEmbeddedWithTemplateRequestSchema = type({
  template_ids: type('string[]').describe(
    'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'ccs?': type(SubCCSchema)
    .array()
    .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
  client_id: type('string').describe(
    "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    ),
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  signers: type(SubSignatureRequestTemplateSignerSchema)
    .array()
    .describe('Add Signers to your Templated-based Signature Request.'),
  'signing_options?': SubSigningOptionsSchema,
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'populate_auto_fill_fields?': type('boolean').describe(
    "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  ),
})

export type SignatureRequestEditEmbeddedWithTemplateRequest =
  typeof SignatureRequestEditEmbeddedWithTemplateRequestSchema.infer

export const SignatureRequestEditWithTemplateRequestSchema = type({
  template_ids: type('string[]').describe(
    'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'ccs?': type(SubCCSchema)
    .array()
    .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
  'client_id?': type('string').describe(
    'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    ),
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'is_eid?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  signers: type(SubSignatureRequestTemplateSignerSchema)
    .array()
    .describe('Add Signers to your Templated-based Signature Request.'),
  'signing_options?': SubSigningOptionsSchema,
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
}).describe('')

export type SignatureRequestEditWithTemplateRequest =
  typeof SignatureRequestEditWithTemplateRequestSchema.infer

export const SignatureRequestRemindRequestSchema = type({
  email_address: type('string.email').describe(
    'The email address of the signer to send a reminder to.',
  ),
  'name?': type('string').describe(
    'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
  ),
})

export type SignatureRequestRemindRequest = typeof SignatureRequestRemindRequestSchema.infer

export const SignatureRequestSendRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'signers?': type(SubSignatureRequestSignerSchema)
    .array()
    .describe(
      'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'grouped_signers?': type(SubSignatureRequestGroupedSignersSchema)
    .array()
    .describe(
      'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_email_addresses?': type('string.email[]').describe(
    'The email addresses that should be CCed.',
  ),
  'client_id?': type('string').describe(
    'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'field_options?': SubFieldOptionsSchema,
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  'form_fields_per_document?': type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'hide_text_tags?': type('boolean').describe(
    'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  ),
  'is_eid?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'signing_options?': SubSigningOptionsSchema,
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'use_text_tags?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestSendRequest = typeof SignatureRequestSendRequestSchema.infer

export const SignatureRequestSendWithTemplateRequestSchema = type({
  template_ids: type('string[]').describe(
    'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'ccs?': type(SubCCSchema)
    .array()
    .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
  'client_id?': type('string').describe(
    'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    ),
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'is_eid?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  signers: type(SubSignatureRequestTemplateSignerSchema)
    .array()
    .describe('Add Signers to your Templated-based Signature Request.'),
  'signing_options?': SubSigningOptionsSchema,
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
}).describe('')

export type SignatureRequestSendWithTemplateRequest =
  typeof SignatureRequestSendWithTemplateRequestSchema.infer

export const SignatureRequestUpdateRequestSchema = type({
  'email_address?': type('string.email').describe(
    'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
  ),
  'name?': type('string').describe(
    'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
  ),
  signature_id: type('string').describe('The signature ID for the recipient.'),
  'expires_at?': type('number.integer | null').describe(
    'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
})

export type SignatureRequestUpdateRequest = typeof SignatureRequestUpdateRequestSchema.infer

export const DataResidencySchema = type("'us' | 'eu' | 'au' | 'jp' | 'uk' | 'ca'").describe(
  "Region where the team's documents are stored at rest.",
)

export type DataResidency = typeof DataResidencySchema.infer

export const SubFormFieldsPerDocumentCheckboxSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'A yes/no checkbox. Use the `SubFormFieldsPerDocumentCheckbox` class.',
      ),
      'group?': type('string').describe(
        'String referencing group defined in `form_field_groups` parameter.',
      ),
      is_checked: type('boolean').describe(
        '`true` for checking the checkbox field by default, otherwise `false`.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentCheckbox = typeof SubFormFieldsPerDocumentCheckboxSchema.infer

export const SubFormFieldsPerDocumentCheckboxMergeSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'A checkbox field that has default value set using pre-filled data. Use the `SubFormFieldsPerDocumentCheckboxMerge` class.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentCheckboxMerge =
  typeof SubFormFieldsPerDocumentCheckboxMergeSchema.infer

export const SubFormFieldsPerDocumentDateSignedSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe('A date. Use the `SubFormFieldsPerDocumentDateSigned` class.'),
      'font_family?': type(
        "'helvetica' | 'arial' | 'courier' | 'calibri' | 'cambria' | 'georgia' | 'times' | 'trebuchet' | 'verdana' | 'roboto' | 'robotoMono' | 'notoSans' | 'notoSerif' | 'notoCJK-JP-Regular' | 'notoHebrew-Regular' | 'notoSanThaiMerged'",
      ).describe('Font family for the field.'),
      'font_size?': type('number.integer').describe(
        'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentDateSigned =
  typeof SubFormFieldsPerDocumentDateSignedSchema.infer

export const SubFormFieldsPerDocumentDropdownSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'An input field for dropdowns. Use the `SubFormFieldsPerDocumentDropdown` class.',
      ),
      options: type('string[]')
        .and(type('unknown[] >= 1'))
        .describe('Array of string values representing dropdown values.'),
      'content?': type('string').describe(
        'Selected value in `options` array. Value must exist in array.',
      ),
      'font_family?': type(
        "'helvetica' | 'arial' | 'courier' | 'calibri' | 'cambria' | 'georgia' | 'times' | 'trebuchet' | 'verdana' | 'roboto' | 'robotoMono' | 'notoSans' | 'notoSerif' | 'notoCJK-JP-Regular' | 'notoHebrew-Regular' | 'notoSanThaiMerged'",
      ).describe('Font family for the field.'),
      'font_size?': type('number.integer').describe(
        'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentDropdown = typeof SubFormFieldsPerDocumentDropdownSchema.infer

export const SubFormFieldsPerDocumentHyperlinkSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'A hyperlink field. Use the `SubFormFieldsPerDocumentHyperlink` class.',
      ),
      content: type('string').describe('Link Text.'),
      content_url: type('string').describe('Link URL.'),
      'font_family?': type(
        "'helvetica' | 'arial' | 'courier' | 'calibri' | 'cambria' | 'georgia' | 'times' | 'trebuchet' | 'verdana' | 'roboto' | 'robotoMono' | 'notoSans' | 'notoSerif' | 'notoCJK-JP-Regular' | 'notoHebrew-Regular' | 'notoSanThaiMerged'",
      ).describe('Font family for the field.'),
      'font_size?': type('number.integer').describe(
        'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentHyperlink = typeof SubFormFieldsPerDocumentHyperlinkSchema.infer

export const SubFormFieldsPerDocumentInitialsSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'An input field for initials. Use the `SubFormFieldsPerDocumentInitials` class.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentInitials = typeof SubFormFieldsPerDocumentInitialsSchema.infer

export const SubFormFieldsPerDocumentRadioSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'An input field for radios. Use the `SubFormFieldsPerDocumentRadio` class.',
      ),
      group: type('string').describe(
        'String referencing group defined in `form_field_groups` parameter.',
      ),
      is_checked: type('boolean').describe(
        '`true` for checking the radio field by default, otherwise `false`. Only one radio field per group can be `true`.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentRadio = typeof SubFormFieldsPerDocumentRadioSchema.infer

export const SubFormFieldsPerDocumentSignatureSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'A signature input field. Use the `SubFormFieldsPerDocumentSignature` class.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentSignature = typeof SubFormFieldsPerDocumentSignatureSchema.infer

export const SubFormFieldsPerDocumentTextSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'A text input field. Use the `SubFormFieldsPerDocumentText` class.',
      ),
      'placeholder?': type('string').describe('Placeholder value for text field.'),
      'auto_fill_type?': type('string').describe(
        'Auto fill type for populating fields automatically. Check out the list of [auto fill types](/api/reference/constants/#auto-fill-types) to learn more about the possible values.',
      ),
      'link_id?': type('string').describe(
        'Link two or more text fields. Enter data into one linked text field, which automatically fill all other linked text fields.',
      ),
      'masked?': type('boolean').describe(
        'Masks entered data. For more information see [Masking sensitive information](https://faq.hellosign.com/hc/en-us/articles/360040742811-Masking-sensitive-information). `true` for masking the data in a text field, otherwise `false`.',
      ),
      'validation_type?': type(
        "'numbers_only' | 'letters_only' | 'phone_number' | 'bank_routing_number' | 'bank_account_number' | 'email_address' | 'zip_code' | 'social_security_number' | 'employer_identification_number' | 'custom_regex'",
      ).describe(
        'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.\n\n**NOTE:** When using `custom_regex` you are required to pass a second parameter `validation_custom_regex` and you can optionally provide `validation_custom_regex_format_label` for the error message the user will see in case of an invalid value.',
      ),
      'validation_custom_regex?': 'string',
      'validation_custom_regex_format_label?': 'string',
      'content?': type('string').describe('Content of a `me_now` text field'),
      'font_family?': type(
        "'helvetica' | 'arial' | 'courier' | 'calibri' | 'cambria' | 'georgia' | 'times' | 'trebuchet' | 'verdana' | 'roboto' | 'robotoMono' | 'notoSans' | 'notoSerif' | 'notoCJK-JP-Regular' | 'notoHebrew-Regular' | 'notoSanThaiMerged'",
      ).describe('Font family for the field.'),
      'font_size?': type('number.integer').describe(
        'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      ),
      options: 'unknown',
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentText = typeof SubFormFieldsPerDocumentTextSchema.infer

export const SubFormFieldsPerDocumentTextMergeSchema = type(SubFormFieldsPerDocumentBaseSchema)
  .and(
    type({
      type: type('string').describe(
        'A text field that has default text set using pre-filled data. Use the `SubFormFieldsPerDocumentTextMerge` class.',
      ),
      'font_family?': type(
        "'helvetica' | 'arial' | 'courier' | 'calibri' | 'cambria' | 'georgia' | 'times' | 'trebuchet' | 'verdana' | 'roboto' | 'robotoMono' | 'notoSans' | 'notoSerif' | 'notoCJK-JP-Regular' | 'notoHebrew-Regular' | 'notoSanThaiMerged'",
      ).describe('Font family for the field.'),
      'font_size?': type('number.integer').describe(
        'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      ),
    }),
  )
  .describe('This class extends `SubFormFieldsPerDocumentBase`.')

export type SubFormFieldsPerDocumentTextMerge = typeof SubFormFieldsPerDocumentTextMergeSchema.infer

export const SubFormFieldsPerDocumentTypeEnumSchema = type(
  "'checkbox' | 'checkbox-merge' | 'date_signed' | 'dropdown' | 'hyperlink' | 'initials' | 'signature' | 'radio' | 'text' | 'text-merge'",
)

export type SubFormFieldsPerDocumentTypeEnum = typeof SubFormFieldsPerDocumentTypeEnumSchema.infer

export const SubFormFieldsPerDocumentFontEnumSchema = type(
  "'helvetica' | 'arial' | 'courier' | 'calibri' | 'cambria' | 'georgia' | 'times' | 'trebuchet' | 'verdana' | 'roboto' | 'robotoMono' | 'notoSans' | 'notoSerif' | 'notoCJK-JP-Regular' | 'notoHebrew-Regular' | 'notoSanThaiMerged'",
)

export type SubFormFieldsPerDocumentFontEnum = typeof SubFormFieldsPerDocumentFontEnumSchema.infer

export const NotifyCCRecipientEventSchema = type(
  "'send' | 'complete' | 'view' | 'decline' | 'delegate'",
).describe('An event for which CC recipients can receive notifications.')

export type NotifyCCRecipientEvent = typeof NotifyCCRecipientEventSchema.infer

export const SubUnclaimedDraftSignerSchema = type({
  email_address: type('string.email').describe('The email address of the signer.'),
  name: type('string').describe('The name of the signer.'),
  'order?': type('number.integer | null').describe('The order the signer is required to sign in.'),
})

export type SubUnclaimedDraftSigner = typeof SubUnclaimedDraftSignerSchema.infer

export const SubUnclaimedDraftTemplateSignerSchema = type({
  role: type('string').describe('Must match an existing role in chosen Template(s).'),
  name: type('string').describe('The name of the signer filling the role of `role`.'),
  email_address: type('string.email').describe(
    'The email address of the signer filling the role of `role`.',
  ),
})

export type SubUnclaimedDraftTemplateSigner = typeof SubUnclaimedDraftTemplateSignerSchema.infer

export const SubTemplateRoleSchema = type({
  'name?': type('string').describe(
    'The role name of the signer that will be displayed when the template is used to create a signature request.',
  ),
  'order?': type('number.integer | null').describe(
    'The order in which this signer role is required to sign.',
  ),
})

export type SubTemplateRole = typeof SubTemplateRoleSchema.infer

export const TeamSettingLockSchema = type(
  "'organization_admins' | 'team_admins' | 'members'",
).describe(
  'Who can change a locked team setting. Every property in `lock` accepts these values. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value.',
)

export type TeamSettingLock = typeof TeamSettingLockSchema.infer

export const TeamAddMemberRequestSchema = type({
  'account_id?': type('string').describe(
    '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
  ),
  'email_address?': type('string.email').describe(
    '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
  ),
  'role?': type("'Member' | 'Developer' | 'Team Manager' | 'Admin'").describe(
    'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
  ),
})

export type TeamAddMemberRequest = typeof TeamAddMemberRequestSchema.infer

export const TeamCreateRequestSchema = type({
  'name?': type('string').describe('The name of your Team.'),
  'parent_team_id?': type('string').describe(
    'Id of an existing team to create this team under. Omit it to create a root team. Creating a subteam requires an organization admin.',
  ),
})

export type TeamCreateRequest = typeof TeamCreateRequestSchema.infer

export const TeamRemoveMemberRequestSchema = type({
  'account_id?': type('string').describe(
    '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nAccount id to remove from your Team.',
  ),
  'email_address?': type('string.email').describe(
    '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nEmail address of the Account to remove from your Team.',
  ),
  'new_owner_email_address?': type('string.email').describe(
    'The email address of an Account on this Team to receive all documents, templates, and API apps (if applicable) from the removed Account. If not provided, and on an Enterprise plan, this data will remain with the removed Account.\n\n**NOTE:** Only available for Enterprise plans.',
  ),
  'new_team_id?': type('string').describe('Id of the new Team.'),
  'new_role?': type("'Member' | 'Developer' | 'Team Manager' | 'Admin'").describe(
    'A new role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `new_team_id` is provided.',
  ),
})

export type TeamRemoveMemberRequest = typeof TeamRemoveMemberRequestSchema.infer

export const TeamSettingsUpdateRequestSchema = type({
  'set?': type({
    'company?': type('string').describe('Company name associated with this account or team.'),
    'custom_signing_redirect_enabled?': type('boolean').describe(
      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
    ),
    'custom_signing_redirect_url?': type('string').describe(
      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
    ),
    'custom_tagline?': type('string').describe(
      'Company tagline shown with the account or team branding.',
    ),
    'date_format?': DateFormatSchema.describe(
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
    ),
    'is_signature_reminders_enabled?': type('boolean').describe(
      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
    ),
    'request_email_from?': type('string').describe(
      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
    ),
    'request_email_signature?': type('string').describe(
      'Text appended to the end of signature request emails.',
    ),
    'required_signature_types?': type(RequiredSignatureTypeSchema)
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe('Signature creation methods a signer is allowed to use.'),
    'should_enable_tamper_proof?': type('boolean').describe(
      'Whether a tamper-proof seal is applied to sent signature requests.',
    ),
    'should_include_distinct_pdfs?': type('boolean').describe(
      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
    ),
    'should_offer_signer_access_code?': type('boolean').describe(
      'Whether senders can require a custom access code before a signer can open a document.',
    ),
    'should_offer_signer_sms_authentication?': type('boolean').describe(
      'Whether senders can require a text-message verification code before a signer can open a document.',
    ),
    'should_remove_document_id?': type('boolean').describe(
      'Whether the document ID is removed from all pages of sent documents.',
    ),
    'data_residency?': DataResidencySchema.describe(
      "Region where the team's documents are stored at rest.",
    ),
    'allow_team_delete_document_for_everyone?': type('boolean').describe(
      'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
    ),
    'allow_team_download_csv?': type('boolean').describe(
      'Whether the sender, in addition to admins, can download document data as a CSV.',
    ),
    'lock_team_template_creation?': type('boolean').describe(
      'When enabled, only admins can create and edit templates and template links.',
    ),
    'lock_team_template_gallery?': type('boolean').describe(
      'When enabled, only admins can access and use the template gallery.',
    ),
    'self_sign_message?': type('string').describe(
      'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    ),
    'self_sign_title?': type('string').describe(
      'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    ),
    'signature_request_message?': type('string').describe(
      'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
    ),
    'signature_request_title?': type('string').describe(
      'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
    ),
    'multifactor_auth_app?': type('boolean').describe(
      'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
    ),
    'multifactor_auth_sms?': type('boolean').describe(
      'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
    ),
    'qualified_esignature_enabled?': type('boolean').describe(
      'Whether qualified electronic signatures are enabled for the team.',
    ),
    'sms_signature_delivery?': type('boolean').describe(
      'Whether signature requests can be delivered by SMS.',
    ),
    'nom151_enabled?': type('boolean').describe(
      'Whether NOM-151 compliance is enabled for the team.',
    ),
    'should_enable_in_person_signing?': type('boolean').describe(
      'Whether in-person signing is enabled for the team.',
    ),
    'everyone_has_signed_email?': type('string').describe(
      'Email address notified when everyone has signed.',
    ),
    'timezone?': type('string').describe("The team's time zone identifier."),
    'notify_cc_recipients_setting?': type(NotifyCCRecipientEventSchema)
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe('Events for which CC recipients receive notifications.'),
  })
    .narrow((data) =>
      Object.entries(data).every(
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
          ].includes(key) || type('unknown').allows(value),
      ),
    )
    .describe(
      'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
    ),
  'lock?': type({
    'company?': TeamSettingLockSchema.describe(
      'Company name associated with this account or team.',
    ),
    'custom_signing_redirect_enabled?': TeamSettingLockSchema.describe(
      'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
    ),
    'custom_signing_redirect_url?': TeamSettingLockSchema.describe(
      'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
    ),
    'custom_tagline?': TeamSettingLockSchema.describe(
      'Company tagline shown with the account or team branding.',
    ),
    'date_format?': TeamSettingLockSchema.describe(
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
    ),
    'is_signature_reminders_enabled?': TeamSettingLockSchema.describe(
      'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
    ),
    'request_email_from?': TeamSettingLockSchema.describe(
      "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
    ),
    'request_email_signature?': TeamSettingLockSchema.describe(
      'Text appended to the end of signature request emails.',
    ),
    'required_signature_types?': TeamSettingLockSchema.describe(
      'Signature creation methods a signer is allowed to use.',
    ),
    'should_enable_tamper_proof?': TeamSettingLockSchema.describe(
      'Whether a tamper-proof seal is applied to sent signature requests.',
    ),
    'should_include_distinct_pdfs?': TeamSettingLockSchema.describe(
      'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
    ),
    'should_offer_signer_access_code?': TeamSettingLockSchema.describe(
      'Whether senders can require a custom access code before a signer can open a document.',
    ),
    'should_offer_signer_sms_authentication?': TeamSettingLockSchema.describe(
      'Whether senders can require a text-message verification code before a signer can open a document.',
    ),
    'should_remove_document_id?': TeamSettingLockSchema.describe(
      'Whether the document ID is removed from all pages of sent documents.',
    ),
    'data_residency?': TeamSettingLockSchema.describe(
      "Region where the team's documents are stored at rest.",
    ),
    'allow_team_delete_document_for_everyone?': TeamSettingLockSchema.describe(
      'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
    ),
    'allow_team_download_csv?': TeamSettingLockSchema.describe(
      'Whether the sender, in addition to admins, can download document data as a CSV.',
    ),
    'lock_team_template_creation?': TeamSettingLockSchema.describe(
      'When enabled, only admins can create and edit templates and template links.',
    ),
    'lock_team_template_gallery?': TeamSettingLockSchema.describe(
      'When enabled, only admins can access and use the template gallery.',
    ),
    'self_sign_message?': TeamSettingLockSchema.describe(
      'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    ),
    'self_sign_title?': TeamSettingLockSchema.describe(
      'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    ),
    'signature_request_message?': TeamSettingLockSchema.describe(
      'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
    ),
    'signature_request_title?': TeamSettingLockSchema.describe(
      'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
    ),
    'multifactor_auth_app?': TeamSettingLockSchema.describe(
      'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
    ),
    'multifactor_auth_sms?': TeamSettingLockSchema.describe(
      'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
    ),
    'qualified_esignature_enabled?': TeamSettingLockSchema.describe(
      'Whether qualified electronic signatures are enabled for the team.',
    ),
    'sms_signature_delivery?': TeamSettingLockSchema.describe(
      'Whether signature requests can be delivered by SMS.',
    ),
    'nom151_enabled?': TeamSettingLockSchema.describe(
      'Whether NOM-151 compliance is enabled for the team.',
    ),
    'should_enable_in_person_signing?': TeamSettingLockSchema.describe(
      'Whether in-person signing is enabled for the team.',
    ),
    'everyone_has_signed_email?': TeamSettingLockSchema.describe(
      'Email address notified when everyone has signed.',
    ),
    'timezone?': TeamSettingLockSchema.describe("The team's time zone identifier."),
    'notify_cc_recipients_setting?': TeamSettingLockSchema.describe(
      'Events for which CC recipients receive notifications.',
    ),
  })
    .narrow((data) =>
      Object.entries(data).every(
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
          ].includes(key) || TeamSettingLockSchema.allows(value),
      ),
    )
    .describe(
      'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
    ),
  'unset?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
    ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type TeamSettingsUpdateRequest = typeof TeamSettingsUpdateRequestSchema.infer

export const TeamUpdateRequestSchema = type({
  'name?': type('string').describe('The name of your Team.'),
})

export type TeamUpdateRequest = typeof TeamUpdateRequestSchema.infer

export const TemplateAddUserRequestSchema = type({
  'account_id?': type('string').describe(
    'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
  ),
  'email_address?': type('string.email').describe(
    'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
  ),
  'skip_notification?': type('boolean').describe(
    'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
  ),
})

export type TemplateAddUserRequest = typeof TemplateAddUserRequestSchema.infer

export const TemplateCreateRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_roles?': type('string[]').describe(
    'The CC roles that must be assigned when using the template to send a signature request',
  ),
  'client_id?': type('string').describe(
    "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
  ),
  'field_options?': SubFieldOptionsSchema,
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  form_fields_per_document: type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'merge_fields?': type(SubMergeFieldSchema)
    .array()
    .describe(
      'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The default template email message.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  signer_roles: type(SubTemplateRoleSchema)
    .array()
    .describe(
      'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The template title (alias).'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string').describe('The title you want to assign to the SignatureRequest.'),
  'use_preexisting_fields?': type('boolean').describe(
    'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
})

export type TemplateCreateRequest = typeof TemplateCreateRequestSchema.infer

export const TemplateCreateEmbeddedDraftRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'allow_ccs?': type('boolean').describe(
    'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_roles?': type('string[]').describe(
    'The CC roles that must be assigned when using the template to send a signature request',
  ),
  client_id: type('string').describe(
    "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
  ),
  'editor_options?': SubEditorOptionsSchema,
  'field_options?': SubFieldOptionsSchema,
  'force_signer_roles?': type('boolean').describe(
    'Provide users the ability to review/edit the template signer roles.',
  ),
  'force_subject_message?': type('boolean').describe(
    'Provide users the ability to review/edit the template subject and message.',
  ),
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  'form_fields_per_document?': type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'merge_fields?': type(SubMergeFieldSchema)
    .array()
    .describe(
      'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The default template email message.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'show_preview?': type('boolean').describe(
    'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
  ),
  'show_progress_stepper?': type('boolean').describe(
    'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  ),
  'signer_roles?': type(SubTemplateRoleSchema)
    .array()
    .describe(
      'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    ),
  'skip_me_now?': type('boolean').describe(
    'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The template title (alias).'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string').describe('The title you want to assign to the SignatureRequest.'),
  'use_preexisting_fields?': type('boolean').describe(
    'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
})

export type TemplateCreateEmbeddedDraftRequest =
  typeof TemplateCreateEmbeddedDraftRequestSchema.infer

export const TemplateRemoveUserRequestSchema = type({
  'account_id?': type('string').describe(
    'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
  ),
  'email_address?': type('string.email').describe(
    'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
  ),
})

export type TemplateRemoveUserRequest = typeof TemplateRemoveUserRequestSchema.infer

export const TemplateUpdateFilesRequestSchema = type({
  'client_id?': type('string').describe(
    "Client id of the app you're using to update this template.",
  ),
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The new default template email message.'),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The new default template email subject.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  ),
})

export type TemplateUpdateFilesRequest = typeof TemplateUpdateFilesRequestSchema.infer

export const UnclaimedDraftCreateRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_email_addresses?': type('string.email[]').describe(
    'The email addresses that should be CCed.',
  ),
  'client_id?': type('string').describe(
    'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'field_options?': SubFieldOptionsSchema,
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  'form_fields_per_document?': type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'hide_text_tags?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'show_progress_stepper?': type('boolean').describe(
    'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  ),
  'signers?': type(SubUnclaimedDraftSignerSchema)
    .array()
    .describe('Add Signers to your Unclaimed Draft Signature Request.'),
  'signing_options?': SubSigningOptionsSchema,
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  type: type("'send_document' | 'request_signature'").describe(
    'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
  ),
  'use_preexisting_fields?': type('boolean').describe(
    'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  ),
  'use_text_tags?': type('boolean').describe(
    'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
  ),
}).describe('')

export type UnclaimedDraftCreateRequest = typeof UnclaimedDraftCreateRequestSchema.infer

export const UnclaimedDraftCreateEmbeddedRequestSchema = type({
  'files?': type('File[]').describe(
    'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
  ),
  'allow_ccs?': type('boolean').describe(
    'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
  ),
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  ),
  'attachments?': type(SubAttachmentSchema).array().describe('A list describing the attachments'),
  'cc_email_addresses?': type('string.email[]').describe(
    'The email addresses that should be CCed.',
  ),
  client_id: type('string').describe(
    'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    ),
  'editor_options?': SubEditorOptionsSchema,
  'field_options?': SubFieldOptionsSchema,
  'force_signer_page?': type('boolean').describe(
    'Provide users the ability to review/edit the signers.',
  ),
  'force_subject_message?': type('boolean').describe(
    'Provide users the ability to review/edit the subject and message.',
  ),
  'form_field_groups?': type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  'form_field_rules?': type(SubFormFieldRuleSchema)
    .array()
    .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
  'form_fields_per_document?': type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  'hide_text_tags?': type('boolean').describe(
    'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
  ),
  'hold_request?': type('boolean').describe(
    'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
  ),
  'is_for_embedded_signing?': type('boolean').describe(
    'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  requester_email_address: type('string.email').describe(
    'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
  ),
  'requesting_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully request a signature.',
  ),
  'show_preview?': type('boolean').describe(
    'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
  ),
  'show_progress_stepper?': type('boolean').describe(
    'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  ),
  'signers?': type(SubUnclaimedDraftSignerSchema)
    .array()
    .describe('Add Signers to your Unclaimed Draft Signature Request.'),
  'signing_options?': SubSigningOptionsSchema,
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'skip_me_now?': type('boolean').describe(
    'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'type?': type("'send_document' | 'request_signature'").describe(
    'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
  ),
  'use_preexisting_fields?': type('boolean').describe(
    'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  ),
  'use_text_tags?': type('boolean').describe(
    'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  ),
  'ignore_text_tags_extraction_errors?': type('boolean').describe(
    'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  ),
  'populate_auto_fill_fields?': type('boolean').describe(
    "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  ),
  'expires_at?': type('number.integer | null').describe(
    'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
  ),
}).describe('')

export type UnclaimedDraftCreateEmbeddedRequest =
  typeof UnclaimedDraftCreateEmbeddedRequestSchema.infer

export const UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema = type({
  'allow_decline?': type('boolean').describe(
    'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  ),
  'allow_reassign?': type('boolean').describe(
    'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  ),
  'ccs?': type(SubCCSchema)
    .array()
    .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
  client_id: type('string').describe(
    'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  ),
  'custom_fields?': type(SubCustomFieldSchema)
    .array()
    .describe(
      'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    ),
  'editor_options?': SubEditorOptionsSchema,
  'field_options?': SubFieldOptionsSchema,
  'files?': type('File[]').describe(
    'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
  ),
  'file_urls?': type('string[]').describe(
    'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
  ),
  'force_signer_roles?': type('boolean').describe(
    'Provide users the ability to review/edit the template signer roles.',
  ),
  'force_subject_message?': type('boolean').describe(
    'Provide users the ability to review/edit the template subject and message.',
  ),
  'hold_request?': type('boolean').describe(
    'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
  ),
  'is_for_embedded_signing?': type('boolean').describe(
    'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
  ),
  'message?': type('string')
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The custom message in the email that will be sent to the signers.'),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
  ),
  'preview_only?': type('boolean').describe(
    "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
  ),
  requester_email_address: type('string.email').describe(
    'The email address of the user that should be designated as the requester of this draft.',
  ),
  'requesting_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully request a signature.',
  ),
  'show_preview?': type('boolean').describe(
    'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
  ),
  'show_progress_stepper?': type('boolean').describe(
    'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  ),
  'signers?': type(SubUnclaimedDraftTemplateSignerSchema)
    .array()
    .describe('Add Signers to your Templated-based Signature Request.'),
  'signing_options?': SubSigningOptionsSchema,
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'skip_me_now?': type('boolean').describe(
    'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
  ),
  'subject?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The subject in the email that will be sent to the signers.'),
  template_ids: type('string[]').describe(
    'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
  ),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The title you want to assign to the SignatureRequest.'),
  'populate_auto_fill_fields?': type('boolean').describe(
    "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  ),
  'allow_ccs?': type('boolean').describe(
    'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
  ),
})

export type UnclaimedDraftCreateEmbeddedWithTemplateRequest =
  typeof UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema.infer

export const UnclaimedDraftEditAndResendRequestSchema = type({
  client_id: type('string').describe(
    'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  ),
  'editor_options?': SubEditorOptionsSchema,
  'is_for_embedded_signing?': type('boolean').describe(
    'The request created from this draft will also be signable in embedded mode if set to `true`.',
  ),
  'requester_email_address?': type('string.email').describe(
    "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
  ),
  'requesting_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully request a signature.',
  ),
  'show_progress_stepper?': type('boolean').describe(
    'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  ),
  'signing_redirect_url?': type('string').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'test_mode?': type('boolean').describe(
    'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  ),
})

export type UnclaimedDraftEditAndResendRequest =
  typeof UnclaimedDraftEditAndResendRequestSchema.infer

export const AccountApiKeyResponseSchema = type({
  api_key_id: type('string')
    .and(/^[0-9a-fA-F]{40}$/)
    .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
    .describe('The ID of the API key.'),
  account_id: type('string').describe('The ID of the account that owns the API key.'),
  name: type('string').describe('The name of the API key.'),
  secret: type('string')
    .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
    .describe('The API key secret. Returned only when the key is created.'),
  is_primary: type('boolean').describe("Whether this is the account's primary API key."),
  'last_used_at?': type('number.integer | null').describe(
    'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
  ),
  created_at: type('number.integer').describe('When the API key was created, as a Unix timestamp.'),
  updated_at: type('number.integer').describe(
    'When the API key was last updated, as a Unix timestamp.',
  ),
})

export type AccountApiKeyResponse = typeof AccountApiKeyResponseSchema.infer

export const WarningResponseSchema = type({
  warning_msg: type('string').describe('Warning message'),
  warning_name: type('string').describe('Warning name'),
}).describe('A list of warnings.')

export type WarningResponse = typeof WarningResponseSchema.infer

export const AccountApiKeyCreateResponseSchema = type({
  api_key: AccountApiKeyResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type AccountApiKeyCreateResponse = typeof AccountApiKeyCreateResponseSchema.infer

export const AccountApiKeySummaryResponseSchema = type({
  api_key_id: type('string')
    .and(/^[0-9a-fA-F]{40}$/)
    .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
    .describe('The ID of the API key.'),
  account_id: type('string').describe('The ID of the account that owns the API key.'),
  name: type('string | null').describe('The name of the API key.'),
  is_primary: type('boolean').describe("Whether this is the account's primary API key."),
  last_used_at: type('number.integer | null').describe(
    'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
  ),
  created_at: type('number.integer').describe('When the API key was created, as a Unix timestamp.'),
  updated_at: type('number.integer').describe(
    'When the API key was last updated, as a Unix timestamp.',
  ),
})

export type AccountApiKeySummaryResponse = typeof AccountApiKeySummaryResponseSchema.infer

export const AccountApiKeyGetResponseSchema = type({
  api_key: AccountApiKeySummaryResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type AccountApiKeyGetResponse = typeof AccountApiKeyGetResponseSchema.infer

export const AccountApiKeyListResponseSchema = type({
  api_keys: type(AccountApiKeySummaryResponseSchema)
    .array()
    .describe('The API keys on the account.'),
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type AccountApiKeyListResponse = typeof AccountApiKeyListResponseSchema.infer

export const AccountResponseQuotasSchema = type({
  'api_signature_requests_left?': type('number.integer | null').describe(
    'API signature requests remaining.',
  ),
  'documents_left?': type('number.integer | null').describe('Signature requests remaining.'),
  'templates_total?': type('number.integer | null').describe('Total API templates allowed.'),
  'templates_left?': type('number.integer | null').describe('API templates remaining.'),
  'sms_verifications_left?': type('number.integer | null').describe('SMS verifications remaining.'),
  'num_fax_pages_left?': type('number.integer | null').describe('Number of fax pages left'),
}).describe('Details concerning remaining monthly quotas.')

export type AccountResponseQuotas = typeof AccountResponseQuotasSchema.infer

export const AccountResponseUsageSchema = type({
  'fax_pages_sent?': type('number.integer | null').describe('Number of fax pages sent'),
}).describe('Details concerning monthly usage')

export type AccountResponseUsage = typeof AccountResponseUsageSchema.infer

export const AccountResponseSettingsSchema = type({
  'signer_access_codes?': type('boolean').describe(
    'Returns `true` if _Custom access codes_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
  ),
  'sms_delivery?': type('boolean').describe(
    'Returns `true` if _Text message_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
  ),
  'sms_authentication?': type('boolean').describe(
    'Returns `true` if _Signer authentication_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
  ),
}).describe('Subset of configured settings')

export type AccountResponseSettings = typeof AccountResponseSettingsSchema.infer

export const AccountResponseSchema = type({
  'account_id?': type('string').describe('The ID of the Account'),
  'email_address?': type('string').describe('The email address associated with the Account.'),
  'is_locked?': type('boolean').describe(
    'Returns `true` if the user has been locked out of their account by a team admin.',
  ),
  'is_paid_hs?': type('boolean').describe(
    'Returns `true` if the user has a paid Dropbox Sign account.',
  ),
  'is_paid_hf?': type('boolean').describe(
    'Returns `true` if the user has a paid HelloFax account.',
  ),
  'quotas?': AccountResponseQuotasSchema,
  'callback_url?': type('string | null').describe(
    'The URL that Dropbox Sign events will `POST` to.',
  ),
  'role_code?': type('string | null').describe('The membership role for the team.'),
  'team_id?': type('string | null').describe('The id of the team account belongs to.'),
  'locale?': type('string | null').describe(
    'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
  ),
  'usage?': AccountResponseUsageSchema,
  'settings?': AccountResponseSettingsSchema,
})

export type AccountResponse = typeof AccountResponseSchema.infer

export const OAuthTokenResponseSchema = type({
  'access_token?': 'string',
  'token_type?': 'string',
  'refresh_token?': 'string',
  'expires_in?': type('number.integer').describe(
    'Number of seconds until the `access_token` expires. Uses epoch time.',
  ),
  'state?': 'string | null',
})

export type OAuthTokenResponse = typeof OAuthTokenResponseSchema.infer

export const AccountCreateResponseSchema = type({
  account: AccountResponseSchema,
  'oauth_data?': OAuthTokenResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type AccountCreateResponse = typeof AccountCreateResponseSchema.infer

export const AccountGetResponseSchema = type({
  account: AccountResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type AccountGetResponse = typeof AccountGetResponseSchema.infer

export const SettingLockResponseSchema = type({
  mode: TeamSettingLockSchema,
  source: "'team' | 'parent_team' | 'default'",
})

export type SettingLockResponse = typeof SettingLockResponseSchema.infer

export const SettingResponseSchema = type({
  value: type('unknown | null').describe(
    'Current value of the setting. Null when the setting has no value.',
  ),
  is_inherited: 'boolean',
  source: "'account' | 'team' | 'parent_team' | 'default'",
  type: "'boolean' | 'integer' | 'string' | 'array'",
  writable: 'boolean',
  lock: SettingLockResponseSchema,
})

export type SettingResponse = typeof SettingResponseSchema.infer

export const AccountSettingsResponseSettingsSchema = type({
  company: SettingResponseSchema.describe('Company name associated with this account or team.'),
  custom_signing_redirect_enabled: SettingResponseSchema.describe(
    'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
  ),
  custom_signing_redirect_url: SettingResponseSchema.describe(
    'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
  ),
  custom_tagline: SettingResponseSchema.describe(
    'Company tagline shown with the account or team branding.',
  ),
  date_format: SettingResponseSchema.describe(
    'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  ),
  is_signature_reminders_enabled: SettingResponseSchema.describe(
    'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
  ),
  request_email_from: SettingResponseSchema.describe(
    "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
  ),
  request_email_signature: SettingResponseSchema.describe(
    'Text appended to the end of signature request emails.',
  ),
  required_signature_types: SettingResponseSchema.describe(
    'Signature creation methods a signer is allowed to use.',
  ),
  should_enable_tamper_proof: SettingResponseSchema.describe(
    'Whether a tamper-proof seal is applied to sent signature requests.',
  ),
  should_include_distinct_pdfs: SettingResponseSchema.describe(
    'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
  ),
  should_offer_signer_access_code: SettingResponseSchema.describe(
    'Whether senders can require a custom access code before a signer can open a document.',
  ),
  should_offer_signer_sms_authentication: SettingResponseSchema.describe(
    'Whether senders can require a text-message verification code before a signer can open a document.',
  ),
  should_remove_document_id: SettingResponseSchema.describe(
    'Whether the document ID is removed from all pages of sent documents.',
  ),
  is_notify_on_sign_enabled: SettingResponseSchema.describe(
    'Whether to notify the account when someone signs a document it sent.',
  ),
  is_notify_on_view_enabled: SettingResponseSchema.describe(
    'Whether to notify the account when someone opens a document it sent.',
  ),
  should_autocomplete: SettingResponseSchema.describe(
    'Whether values entered in text fields are saved and suggested for future signature requests.',
  ),
  should_include_requested_pdfs: SettingResponseSchema.describe(
    'Whether to email the account a PDF copy when a signature request it sent is completed.',
  ),
  should_include_requested_pdfs_for_others: SettingResponseSchema.describe(
    'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
  ),
  should_include_sent_doc_pdfs: SettingResponseSchema.describe(
    'Whether to email the account a PDF copy when it sends a document.',
  ),
  should_include_sent_doc_pdfs_for_others: SettingResponseSchema.describe(
    'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
  ),
  should_send_daily_summary: SettingResponseSchema.describe(
    'Whether to send the account a daily email summarizing outstanding signature requests.',
  ),
  should_send_embedded_signature_conf_emails: SettingResponseSchema.describe(
    'Whether to notify the account when it signs a document on a third-party site.',
  ),
  should_send_ordered_sr_email: SettingResponseSchema.describe(
    'Whether to notify all parties when an ordered signature request starts.',
  ),
  should_send_outbound_conf_emails: SettingResponseSchema.describe(
    'Whether to notify the account when it signs and sends a document.',
  ),
  template_link_signature_emails_enabled: SettingResponseSchema.describe(
    'Whether to notify the account when someone signs a document sent by its team through a template link.',
  ),
  '+': 'reject',
})

export type AccountSettingsResponseSettings = typeof AccountSettingsResponseSettingsSchema.infer

export const AccountSettingsResponseSchema = type({
  account_id: 'string',
  settings: AccountSettingsResponseSettingsSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type AccountSettingsResponse = typeof AccountSettingsResponseSchema.infer

export const AccountVerifyResponseAccountSchema = type({
  'email_address?': type('string').describe('The email address associated with the Account.'),
})

export type AccountVerifyResponseAccount = typeof AccountVerifyResponseAccountSchema.infer

export const AccountVerifyResponseSchema = type({
  'account?': AccountVerifyResponseAccountSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type AccountVerifyResponse = typeof AccountVerifyResponseSchema.infer

export const ApiAppResponseOAuthSchema = type(
  type({
    'callback_url?': type('string').describe("The app's OAuth callback URL."),
    'secret?': type('string | null').describe(
      "The app's OAuth secret, or null if the app does not belong to user.",
    ),
    'scopes?': type('string[]').describe('Array of OAuth scopes used by the app.'),
    'charges_users?': type('boolean').describe(
      'Boolean indicating whether the app owner or the account granting permission is billed for OAuth requests.',
    ),
  }),
)
  .or('null')
  .describe(
    "An object describing the app's OAuth properties, or null if OAuth is not configured for the app.",
  )

export type ApiAppResponseOAuth = typeof ApiAppResponseOAuthSchema.infer

export const ApiAppResponseOptionsSchema = type(
  type({
    'can_insert_everywhere?': type('boolean').describe(
      'Boolean denoting if signers can "Insert Everywhere" in one click while signing a document',
    ),
  }),
)
  .or('null')
  .describe('An object with options that override account settings.')

export type ApiAppResponseOptions = typeof ApiAppResponseOptionsSchema.infer

export const ApiAppResponseOwnerAccountSchema = type({
  'account_id?': type('string').describe("The owner account's ID"),
  'email_address?': type('string').describe("The owner account's email address"),
}).describe("An object describing the app's owner")

export type ApiAppResponseOwnerAccount = typeof ApiAppResponseOwnerAccountSchema.infer

export const ApiAppResponseWhiteLabelingOptionsSchema = type(
  type({
    'header_background_color?': 'string',
    'legal_version?': 'string',
    'link_color?': 'string',
    'page_background_color?': 'string',
    'primary_button_color?': 'string',
    'primary_button_color_hover?': 'string',
    'primary_button_text_color?': 'string',
    'primary_button_text_color_hover?': 'string',
    'secondary_button_color?': 'string',
    'secondary_button_color_hover?': 'string',
    'secondary_button_text_color?': 'string',
    'secondary_button_text_color_hover?': 'string',
    'text_color1?': 'string',
    'text_color2?': 'string',
  }),
)
  .or('null')
  .describe("An object with options to customize the app's signer page")

export type ApiAppResponseWhiteLabelingOptions =
  typeof ApiAppResponseWhiteLabelingOptionsSchema.infer

export const ApiAppResponseSchema = type({
  'callback_url?': type('string | null').describe("The app's callback URL (for events)"),
  'client_id?': type('string').describe("The app's client id"),
  'created_at?': type('number.integer').describe('The time that the app was created'),
  'domains?': type('string[]').describe('The domain name(s) associated with the app'),
  'name?': type('string').describe('The name of the app'),
  'is_approved?': type('boolean').describe('Boolean to indicate if the app has been approved'),
  'oauth?': ApiAppResponseOAuthSchema,
  'options?': ApiAppResponseOptionsSchema,
  'owner_account?': ApiAppResponseOwnerAccountSchema,
  'white_labeling_options?': ApiAppResponseWhiteLabelingOptionsSchema,
}).describe('Contains information about an API App.')

export type ApiAppResponse = typeof ApiAppResponseSchema.infer

export const ApiAppGetResponseSchema = type({
  api_app: ApiAppResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type ApiAppGetResponse = typeof ApiAppGetResponseSchema.infer

export const ListInfoResponseSchema = type({
  'num_pages?': type('number.integer').describe('Total number of pages available.'),
  'num_results?': type('number.integer | null').describe('Total number of objects available.'),
  'page?': type('number.integer').describe('Number of the page being returned.'),
  'page_size?': type('number.integer').describe('Objects returned per page.'),
}).describe('Contains pagination information about the data returned.')

export type ListInfoResponse = typeof ListInfoResponseSchema.infer

export const ApiAppListResponseSchema = type({
  api_apps: type(ApiAppResponseSchema).array().describe('Contains information about API Apps.'),
  list_info: ListInfoResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type ApiAppListResponse = typeof ApiAppListResponseSchema.infer

export const BulkSendJobResponseSchema = type({
  'bulk_send_job_id?': type('string | null').describe('The id of the BulkSendJob.'),
  'total?': type('number.integer').describe(
    'The total amount of Signature Requests queued for sending.',
  ),
  'is_creator?': type('boolean').describe(
    "True if you are the owner of this BulkSendJob, false if it's been shared with you by a team member.",
  ),
  'created_at?': type('number.integer').describe('Time that the BulkSendJob was created.'),
}).describe(
  'Contains information about the BulkSendJob such as when it was created and how many signature requests are queued.',
)

export type BulkSendJobResponse = typeof BulkSendJobResponseSchema.infer

export const SignatureRequestResponseCustomFieldBaseSchema = type({
  type: type('string').describe(
    "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
  ),
  name: type('string').describe('The name of the Custom Field.'),
  'required?': type('boolean').describe('A boolean value denoting if this field is required.'),
  'api_id?': type('string').describe('The unique ID for this field.'),
  'editor?': type('string | null').describe(
    'The name of the Role that is able to edit this field.',
  ),
}).describe(
  'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
)

export type SignatureRequestResponseCustomFieldBase =
  typeof SignatureRequestResponseCustomFieldBaseSchema.infer

export const SignatureRequestResponseAttachmentSchema = type({
  id: type('string').describe('The unique ID for this attachment.'),
  signer: type('string').describe('The Signer this attachment is assigned to.'),
  name: type('string').describe('The name of this attachment.'),
  required: type('boolean').describe('A boolean value denoting if this attachment is required.'),
  'instructions?': type('string | null').describe('Instructions for Signer.'),
  'uploaded_at?': type('number.integer | null').describe(
    'Timestamp when attachment was uploaded by Signer.',
  ),
}).describe('Signer attachments.')

export type SignatureRequestResponseAttachment =
  typeof SignatureRequestResponseAttachmentSchema.infer

export const SignatureRequestResponseDataBaseSchema = type({
  'api_id?': type('string').describe('The unique ID for this field.'),
  'signature_id?': type('string').describe(
    'The ID of the signature to which this response is linked.',
  ),
  'name?': type('string').describe('The name of the form field.'),
  'required?': type('boolean').describe('A boolean value denoting if this field is required.'),
  'type?': 'string',
}).describe(
  'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
)

export type SignatureRequestResponseDataBase = typeof SignatureRequestResponseDataBaseSchema.infer

export const SignatureRequestResponseSignaturesSchema = type({
  'signature_id?': type('string').describe('Signature identifier.'),
  'signer_group_guid?': type('string | null').describe('Signer Group GUID'),
  'signer_email_address?': type('string').describe('The email address of the signer.'),
  'signer_name?': type('string | null').describe('The name of the signer.'),
  'signer_role?': type('string | null').describe('The role of the signer.'),
  'order?': type('number.integer | null').describe(
    'If signer order is assigned this is the 0-based index for this signer.',
  ),
  'status_code?': type('string').describe(
    'The current status of the signature. eg: awaiting_signature, signed, declined.',
  ),
  'decline_reason?': type('string | null').describe(
    'The reason provided by the signer for declining the request.',
  ),
  'signed_at?': type('number.integer | null').describe(
    'Time that the document was signed or null.',
  ),
  'last_viewed_at?': type('number.integer | null').describe(
    'The time that the document was last viewed by this signer or null.',
  ),
  'last_reminded_at?': type('number.integer | null').describe(
    'The time the last reminder email was sent to the signer or null.',
  ),
  'has_pin?': type('boolean').describe(
    'Boolean to indicate whether this signature requires a PIN to access.',
  ),
  'has_sms_auth?': type('boolean | null').describe(
    'Boolean to indicate whether this signature has SMS authentication enabled.',
  ),
  'has_sms_delivery?': type('boolean | null').describe(
    'Boolean to indicate whether this signature has SMS delivery enabled.',
  ),
  'sms_phone_number?': type('string | null').describe(
    'The SMS phone number used for authentication or signature request delivery.',
  ),
  'reassigned_by?': type('string | null').describe(
    'Email address of original signer who reassigned to this signer.',
  ),
  'reassignment_reason?': type('string | null').describe(
    'Reason provided by original signer who reassigned to this signer.',
  ),
  'reassigned_from?': type('string | null').describe('Previous signature identifier.'),
  'error?': type('string | null').describe('Error message pertaining to this signer, or null.'),
}).describe('An array of signature objects, 1 for each signer.')

export type SignatureRequestResponseSignatures =
  typeof SignatureRequestResponseSignaturesSchema.infer

export const SignatureRequestResponseSchema = type({
  'test_mode?': type('boolean').describe(
    'Whether this is a test signature request. Test requests have no legal value. Defaults to `false`.',
  ),
  'signature_request_id?': type('string').describe('The id of the SignatureRequest.'),
  'requester_email_address?': type('string | null').describe(
    'The email address of the initiator of the SignatureRequest.',
  ),
  'title?': type('string').describe(
    'The title the specified Account uses for the SignatureRequest.',
  ),
  'original_title?': type('string').describe('Default Label for account.'),
  'subject?': type('string | null').describe(
    'The subject in the email that was initially sent to the signers.',
  ),
  'message?': type('string | null').describe(
    'The custom message in the email that was initially sent to the signers.',
  ),
  'metadata?': type({ '[string]': 'unknown' }).describe(
    'The metadata attached to the signature request.',
  ),
  'created_at?': type('number.integer').describe('Time the signature request was created.'),
  'expires_at?': type('number.integer | null').describe(
    'The time when the signature request will expire unsigned signatures. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
  ),
  'is_complete?': type('boolean').describe(
    'Whether or not the SignatureRequest has been fully executed by all signers.',
  ),
  'is_declined?': type('boolean').describe(
    'Whether or not the SignatureRequest has been declined by a signer.',
  ),
  'has_error?': type('boolean').describe(
    'Whether or not an error occurred (either during the creation of the SignatureRequest or during one of the signings).',
  ),
  'files_url?': type('string').describe(
    "The URL where a copy of the request's documents can be downloaded.",
  ),
  'signing_url?': type('string | null').describe(
    'The URL where a signer, after authenticating, can sign the documents. This should only be used by users with existing Dropbox Sign accounts as they will be required to log in before signing.',
  ),
  'details_url?': type('string').describe(
    'The URL where the requester and the signers can view the current status of the SignatureRequest.',
  ),
  'cc_email_addresses?': type('string[]').describe(
    'A list of email addresses that were CCed on the SignatureRequest. They will receive a copy of the final PDF once all the signers have signed.',
  ),
  'signing_redirect_url?': type('string | null').describe(
    'The URL you want the signer redirected to after they successfully sign.',
  ),
  'final_copy_uri?': type('string | null').describe(
    'The path where the completed document can be downloaded',
  ),
  'template_ids?': type('string[] | null').describe(
    'Templates IDs used in this SignatureRequest (if any).',
  ),
  'custom_fields?': type(type(SignatureRequestResponseCustomFieldBaseSchema).array())
    .or('null')
    .describe(
      'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
    ),
  'attachments?': type(type(SignatureRequestResponseAttachmentSchema).array())
    .or('null')
    .describe('Signer attachments.'),
  'response_data?': type(type(SignatureRequestResponseDataBaseSchema).array())
    .or('null')
    .describe(
      'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
    ),
  'signatures?': type(SignatureRequestResponseSignaturesSchema)
    .array()
    .describe('An array of signature objects, 1 for each signer.'),
  'bulk_send_job_id?': type('string | null').describe(
    'The ID of the Bulk Send job which sent the signature request, if applicable.',
  ),
}).describe('Contains information about a signature request.')

export type SignatureRequestResponse = typeof SignatureRequestResponseSchema.infer

export const BulkSendJobGetResponseSignatureRequestsSchema = type(
  SignatureRequestResponseSchema,
).and(
  type({
    'bulk_send_job_id?': type('string').describe('The id of the BulkSendJob.'),
    'metadata?': type({ '[string]': 'unknown' }).describe(
      'The metadata attached to the signature request.',
    ),
  }),
)

export type BulkSendJobGetResponseSignatureRequests =
  typeof BulkSendJobGetResponseSignatureRequestsSchema.infer

export const BulkSendJobGetResponseSchema = type({
  bulk_send_job: BulkSendJobResponseSchema,
  list_info: ListInfoResponseSchema,
  signature_requests: type(BulkSendJobGetResponseSignatureRequestsSchema)
    .array()
    .describe('Contains information about the Signature Requests sent in bulk.'),
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type BulkSendJobGetResponse = typeof BulkSendJobGetResponseSchema.infer

export const BulkSendJobListResponseSchema = type({
  bulk_send_jobs: type(BulkSendJobResponseSchema)
    .array()
    .describe('Contains a list of BulkSendJobs that the API caller has access to.'),
  list_info: ListInfoResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type BulkSendJobListResponse = typeof BulkSendJobListResponseSchema.infer

export const BulkSendJobSendResponseSchema = type({
  bulk_send_job: BulkSendJobResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type BulkSendJobSendResponse = typeof BulkSendJobSendResponseSchema.infer

export const ErrorResponseErrorSchema = type({
  error_msg: type('string').describe('Message describing an error.'),
  'error_path?': type('string').describe('Path at which an error occurred.'),
  error_name: type('string').describe(
    'Name of the error. See the `x-error-codes` catalog in openapi file for a complete list of possible error codes with detailed information including HTTP status codes, causes, remediation steps, and retry guidance.',
  ),
}).describe('Contains information about an error that occurred.')

export type ErrorResponseError = typeof ErrorResponseErrorSchema.infer

export const DocumentFieldDetectionResponseDetectionResultSchema = type({
  document_hash: type('string')
    .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
    .describe('The SHA-256 hash of the analyzed document.'),
  detection_mode: type(type('string').and(/^annotations$/))
    .or(type('string').and(/^text_tags$/))
    .describe(
      'The field detection method used to analyze the document: `annotations` or `text_tags`.',
    ),
  page_count: type('number.integer >= 0').describe('The total number of pages in the document.'),
  pages_analyzed: type('string').describe(
    'The zero-based page indexes analyzed, represented by the requested `page_range`, or `all` when every page was analyzed.',
  ),
  detected_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Unix timestamp when the field detection result was generated.'),
  form_fields_per_document: type(SubFormFieldsPerDocumentBaseSchema)
    .array()
    .describe(
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    ),
  form_field_groups: type(SubFormFieldGroupSchema)
    .array()
    .describe(
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    ),
  warnings: type(WarningResponseSchema)
    .array()
    .describe('Non-fatal issues encountered during field detection.'),
  errors: type(ErrorResponseErrorSchema)
    .array()
    .describe(
      'Errors encountered during field detection. Successfully detected fields may still be included in the response.',
    ),
  suggestions: type('string[]').describe('Suggestions for improving the field detection results.'),
})

export type DocumentFieldDetectionResponseDetectionResult =
  typeof DocumentFieldDetectionResponseDetectionResultSchema.infer

export const DocumentFieldDetectionResponseSchema = type({
  detection_result: DocumentFieldDetectionResponseDetectionResultSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type DocumentFieldDetectionResponse = typeof DocumentFieldDetectionResponseSchema.infer

export const EmbeddedEditUrlResponseEmbeddedSchema = type({
  'edit_url?': type('string').describe('A template url that can be opened in an iFrame.'),
  'expires_at?': type('number.integer').describe(
    'The specific time that the the `edit_url` link expires, in epoch.',
  ),
}).describe('An embedded template object.')

export type EmbeddedEditUrlResponseEmbedded = typeof EmbeddedEditUrlResponseEmbeddedSchema.infer

export const EmbeddedEditUrlResponseSchema = type({
  embedded: EmbeddedEditUrlResponseEmbeddedSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type EmbeddedEditUrlResponse = typeof EmbeddedEditUrlResponseSchema.infer

export const EmbeddedSignUrlResponseEmbeddedSchema = type({
  'sign_url?': type('string').describe('A signature url that can be opened in an iFrame.'),
  'expires_at?': type('number.integer').describe(
    'The specific time that the the `sign_url` link expires, in epoch.',
  ),
}).describe('An object that contains necessary information to set up embedded signing.')

export type EmbeddedSignUrlResponseEmbedded = typeof EmbeddedSignUrlResponseEmbeddedSchema.infer

export const EmbeddedSignUrlResponseSchema = type({
  embedded: EmbeddedSignUrlResponseEmbeddedSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type EmbeddedSignUrlResponse = typeof EmbeddedSignUrlResponseSchema.infer

export const ErrorResponseSchema = type({ error: ErrorResponseErrorSchema })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const FaxResponseTransmissionSchema = type({
  recipient: type('string').describe('Fax Transmission Recipient'),
  status_code: type(
    "'success' | 'transmitting' | 'error_could_not_fax' | 'error_unknown' | 'error_busy' | 'error_no_answer' | 'error_disconnected' | 'error_bad_destination'",
  ).describe('Fax Transmission Status Code'),
  'sent_at?': type('number.integer').describe('Fax Transmission Sent Timestamp'),
})

export type FaxResponseTransmission = typeof FaxResponseTransmissionSchema.infer

export const FaxResponseSchema = type({
  fax_id: type('string').describe('Fax ID'),
  title: type('string').describe('Fax Title'),
  original_title: type('string').describe('Fax Original Title'),
  'subject?': type('string | null').describe('Fax Subject'),
  'message?': type('string | null').describe('Fax Message'),
  metadata: type({ '[string]': 'unknown' }).describe('Fax Metadata'),
  created_at: type('number.integer').describe('Fax Created At Timestamp'),
  sender: type('string').describe('Fax Sender Email'),
  files_url: type('string').describe('Fax Files URL'),
  'final_copy_uri?': type('string | null').describe(
    'The path where the completed document can be downloaded',
  ),
  transmissions: type(FaxResponseTransmissionSchema).array().describe('Fax Transmissions List'),
  test_mode: type('boolean').describe(
    'Whether this is a test fax. Test faxes are not delivered to the recipient. Defaults to `false`.',
  ),
})

export type FaxResponse = typeof FaxResponseSchema.infer

export const FaxGetResponseSchema = type({
  fax: FaxResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type FaxGetResponse = typeof FaxGetResponseSchema.infer

export const FaxLineResponseFaxLineSchema = type({
  'number?': type('string').describe('Number'),
  'created_at?': type('number.integer').describe('Created at'),
  'updated_at?': type('number.integer').describe('Updated at'),
  'accounts?': type(AccountResponseSchema).array(),
})

export type FaxLineResponseFaxLine = typeof FaxLineResponseFaxLineSchema.infer

export const FaxLineResponseSchema = type({
  fax_line: FaxLineResponseFaxLineSchema,
  'warnings?': WarningResponseSchema,
})

export type FaxLineResponse = typeof FaxLineResponseSchema.infer

export const FaxLineAreaCodeGetResponseSchema = type({ area_codes: 'number.integer[]' })

export type FaxLineAreaCodeGetResponse = typeof FaxLineAreaCodeGetResponseSchema.infer

export const FaxLineListResponseSchema = type({
  list_info: ListInfoResponseSchema,
  fax_lines: type(FaxLineResponseFaxLineSchema).array(),
  'warnings?': WarningResponseSchema,
})

export type FaxLineListResponse = typeof FaxLineListResponseSchema.infer

export const FaxListResponseSchema = type({
  faxes: type(FaxResponseSchema).array(),
  list_info: ListInfoResponseSchema,
})

export type FaxListResponse = typeof FaxListResponseSchema.infer

export const FileResponseSchema = type({
  file_url: type('string').describe('URL to the file.'),
  expires_at: type('number.integer').describe('When the link expires.'),
})

export type FileResponse = typeof FileResponseSchema.infer

export const FileResponseDataUriSchema = type({
  data_uri: type('string').describe('File as base64 encoded string.'),
})

export type FileResponseDataUri = typeof FileResponseDataUriSchema.infer

export const ReportResponseSchema = type({
  'success?': type('string').describe("A message indicating the requested operation's success"),
  'start_date?': type('string').describe(
    'The (inclusive) start date for the report data in MM/DD/YYYY format.',
  ),
  'end_date?': type('string').describe(
    'The (inclusive) end date for the report data in MM/DD/YYYY format.',
  ),
  'report_type?': type("'user_activity' | 'document_status' | 'sms_activity' | 'fax_usage'")
    .array()
    .describe(
      'The type(s) of the report you are requesting. Allowed values are "user_activity" and "document_status". User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
    ),
}).describe('Contains information about the report request.')

export type ReportResponse = typeof ReportResponseSchema.infer

export const ReportCreateResponseSchema = type({
  report: ReportResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type ReportCreateResponse = typeof ReportCreateResponseSchema.infer

export const SignatureRequestGetResponseSchema = type({
  signature_request: SignatureRequestResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type SignatureRequestGetResponse = typeof SignatureRequestGetResponseSchema.infer

export const SignatureRequestListResponseSchema = type({
  signature_requests: type(SignatureRequestResponseSchema)
    .array()
    .describe('Contains information about signature requests.'),
  list_info: ListInfoResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type SignatureRequestListResponse = typeof SignatureRequestListResponseSchema.infer

export const SignatureRequestResponseCustomFieldCheckboxSchema = type(
  SignatureRequestResponseCustomFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
      ),
      'value?': type('boolean').describe('A true/false for checkbox fields'),
    }),
  )
  .describe('This class extends `SignatureRequestResponseCustomFieldBase`.')

export type SignatureRequestResponseCustomFieldCheckbox =
  typeof SignatureRequestResponseCustomFieldCheckboxSchema.infer

export const SignatureRequestResponseCustomFieldTextSchema = type(
  SignatureRequestResponseCustomFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
      ),
      'value?': type('string').describe('A text string for text fields'),
    }),
  )
  .describe('This class extends `SignatureRequestResponseCustomFieldBase`.')

export type SignatureRequestResponseCustomFieldText =
  typeof SignatureRequestResponseCustomFieldTextSchema.infer

export const SignatureRequestResponseCustomFieldTypeEnumSchema = type("'text' | 'checkbox'")

export type SignatureRequestResponseCustomFieldTypeEnum =
  typeof SignatureRequestResponseCustomFieldTypeEnumSchema.infer

export const SignatureRequestResponseDataTypeEnumSchema = type(
  "'text' | 'checkbox' | 'date_signed' | 'dropdown' | 'initials' | 'radio' | 'signature' | 'text-merge' | 'checkbox-merge'",
)

export type SignatureRequestResponseDataTypeEnum =
  typeof SignatureRequestResponseDataTypeEnumSchema.infer

export const SignatureRequestResponseDataValueCheckboxSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('A yes/no checkbox'),
    'value?': type('boolean').describe('The value of the form field.'),
  }),
)

export type SignatureRequestResponseDataValueCheckbox =
  typeof SignatureRequestResponseDataValueCheckboxSchema.infer

export const SignatureRequestResponseDataValueCheckboxMergeSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('A checkbox field that has default value set by the api'),
    'value?': type('string').describe('The value of the form field.'),
  }),
)

export type SignatureRequestResponseDataValueCheckboxMerge =
  typeof SignatureRequestResponseDataValueCheckboxMergeSchema.infer

export const SignatureRequestResponseDataValueDateSignedSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('A date'),
    'value?': type('string').describe('The value of the form field.'),
  }),
)

export type SignatureRequestResponseDataValueDateSigned =
  typeof SignatureRequestResponseDataValueDateSignedSchema.infer

export const SignatureRequestResponseDataValueDropdownSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('An input field for dropdowns'),
    'value?': type('string').describe('The value of the form field.'),
  }),
)

export type SignatureRequestResponseDataValueDropdown =
  typeof SignatureRequestResponseDataValueDropdownSchema.infer

export const SignatureRequestResponseDataValueInitialsSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('An input field for initials'),
    'value?': type('string').describe('The value of the form field.'),
    'is_signed?': type('boolean | null').describe(
      'This field contains the boolean true if the field is signed.',
    ),
  }),
)

export type SignatureRequestResponseDataValueInitials =
  typeof SignatureRequestResponseDataValueInitialsSchema.infer

export const SignatureRequestResponseDataValueRadioSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('An input field for radios'),
    'value?': type('boolean').describe('The value of the form field.'),
  }),
)

export type SignatureRequestResponseDataValueRadio =
  typeof SignatureRequestResponseDataValueRadioSchema.infer

export const SignatureRequestResponseDataValueSignatureSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('A signature input field'),
    'value?': type('string').describe('The value of the form field.'),
    'is_signed?': type('boolean | null').describe(
      'This field contains the boolean true if the field is signed.',
    ),
  }),
)

export type SignatureRequestResponseDataValueSignature =
  typeof SignatureRequestResponseDataValueSignatureSchema.infer

export const SignatureRequestResponseDataValueTextSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('A text input field'),
    'value?': type('string').describe('The value of the form field.'),
  }),
)

export type SignatureRequestResponseDataValueText =
  typeof SignatureRequestResponseDataValueTextSchema.infer

export const SignatureRequestResponseDataValueTextMergeSchema = type(
  SignatureRequestResponseDataBaseSchema,
).and(
  type({
    'type?': type('string').describe('A text field that has default text set by the api'),
    'value?': type('string').describe('The value of the form field.'),
  }),
)

export type SignatureRequestResponseDataValueTextMerge =
  typeof SignatureRequestResponseDataValueTextMergeSchema.infer

export const SignatureRequestSignerExperienceSchema = type({ form_view: 'unknown' }).describe(
  'Configuration options for modifying the settings of the signer application. Supports changing the form view behavior.',
)

export type SignatureRequestSignerExperience = typeof SignatureRequestSignerExperienceSchema.infer

export const TeamResponseSchema = type({
  'name?': type('string').describe('The name of your Team'),
  'accounts?': type(AccountResponseSchema).array(),
  'invited_accounts?': type(AccountResponseSchema)
    .array()
    .describe(
      'A list of all Accounts that have an outstanding invitation to join your Team. Note that this response is a subset of the response parameters found in `GET /account`.',
    ),
  'invited_emails?': type('string[]').describe(
    'A list of email addresses that have an outstanding invitation to join your Team and do not yet have a Dropbox Sign account.',
  ),
  'team_id?': type('string').describe('The id of a team'),
  'parent_team_id?': type('string | null').describe(
    "The id of this team's parent team. `null` when the team has no parent.",
  ),
}).describe('Contains information about your team and its members')

export type TeamResponse = typeof TeamResponseSchema.infer

export const TeamParentResponseSchema = type(
  type({
    'team_id?': type('string').describe('The id of a team'),
    'name?': type('string').describe('The name of a team'),
  }),
)
  .or('null')
  .describe('Information about the parent team if a team has one, set to `null` otherwise.')

export type TeamParentResponse = typeof TeamParentResponseSchema.infer

export const TeamInfoResponseSchema = type({
  'team_id?': type('string').describe('The id of a team'),
  'team_parent?': TeamParentResponseSchema,
  'name?': type('string').describe('The name of a team'),
  'num_members?': type('number.integer').describe('Number of members within a team'),
  'num_sub_teams?': type('number.integer').describe('Number of sub teams within a team'),
})

export type TeamInfoResponse = typeof TeamInfoResponseSchema.infer

export const TeamInviteResponseSchema = type({
  'email_address?': type('string').describe('Email address of the user invited to this team.'),
  'team_id?': type('string').describe('Id of the team.'),
  'role?': type('string').describe('Role of the user invited to this team.'),
  'sent_at?': type('number.integer').describe('Timestamp when the invitation was sent.'),
  'redeemed_at?': type('number.integer').describe('Timestamp when the invitation was redeemed.'),
  'expires_at?': type('number.integer').describe('Timestamp when the invitation is expiring.'),
})

export type TeamInviteResponse = typeof TeamInviteResponseSchema.infer

export const TeamMemberResponseSchema = type({
  'account_id?': type('string').describe('Account id of the team member.'),
  'email_address?': type('string').describe('Email address of the team member.'),
  'role?': type('string').describe('The specific role a member has on the team.'),
})

export type TeamMemberResponse = typeof TeamMemberResponseSchema.infer

export const TeamSettingsResponseSettingsSchema = type({
  company: SettingResponseSchema.describe('Company name associated with this account or team.'),
  custom_signing_redirect_enabled: SettingResponseSchema.describe(
    'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
  ),
  custom_signing_redirect_url: SettingResponseSchema.describe(
    'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
  ),
  custom_tagline: SettingResponseSchema.describe(
    'Company tagline shown with the account or team branding.',
  ),
  date_format: SettingResponseSchema.describe(
    'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  ),
  is_signature_reminders_enabled: SettingResponseSchema.describe(
    'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
  ),
  request_email_from: SettingResponseSchema.describe(
    "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
  ),
  request_email_signature: SettingResponseSchema.describe(
    'Text appended to the end of signature request emails.',
  ),
  required_signature_types: SettingResponseSchema.describe(
    'Signature creation methods a signer is allowed to use.',
  ),
  should_enable_tamper_proof: SettingResponseSchema.describe(
    'Whether a tamper-proof seal is applied to sent signature requests.',
  ),
  should_include_distinct_pdfs: SettingResponseSchema.describe(
    'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
  ),
  should_offer_signer_access_code: SettingResponseSchema.describe(
    'Whether senders can require a custom access code before a signer can open a document.',
  ),
  should_offer_signer_sms_authentication: SettingResponseSchema.describe(
    'Whether senders can require a text-message verification code before a signer can open a document.',
  ),
  should_remove_document_id: SettingResponseSchema.describe(
    'Whether the document ID is removed from all pages of sent documents.',
  ),
  data_residency: SettingResponseSchema.describe(
    "Region where the team's documents are stored at rest.",
  ),
  allow_team_delete_document_for_everyone: SettingResponseSchema.describe(
    'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
  ),
  allow_team_download_csv: SettingResponseSchema.describe(
    'Whether the sender, in addition to admins, can download document data as a CSV.',
  ),
  lock_team_template_creation: SettingResponseSchema.describe(
    'When enabled, only admins can create and edit templates and template links.',
  ),
  lock_team_template_gallery: SettingResponseSchema.describe(
    'When enabled, only admins can access and use the template gallery.',
  ),
  self_sign_message: SettingResponseSchema.describe(
    'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
  ),
  self_sign_title: SettingResponseSchema.describe(
    'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
  ),
  signature_request_message: SettingResponseSchema.describe(
    'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
  ),
  signature_request_title: SettingResponseSchema.describe(
    'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
  ),
  multifactor_auth_app: SettingResponseSchema.describe(
    'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
  ),
  multifactor_auth_sms: SettingResponseSchema.describe(
    'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
  ),
  qualified_esignature_enabled: SettingResponseSchema.describe(
    'Whether qualified electronic signatures are enabled for the team.',
  ),
  sms_signature_delivery: SettingResponseSchema.describe(
    'Whether signature requests can be delivered by SMS.',
  ),
  nom151_enabled: SettingResponseSchema.describe(
    'Whether NOM-151 compliance is enabled for the team.',
  ),
  should_enable_in_person_signing: SettingResponseSchema.describe(
    'Whether in-person signing is enabled for the team.',
  ),
  everyone_has_signed_email: SettingResponseSchema.describe(
    'Email address notified when everyone has signed.',
  ),
  timezone: SettingResponseSchema.describe("The team's time zone identifier."),
  notify_cc_recipients_setting: SettingResponseSchema.describe(
    'Events for which CC recipients receive notifications.',
  ),
  '+': 'reject',
})

export type TeamSettingsResponseSettings = typeof TeamSettingsResponseSettingsSchema.infer

export const SubTeamResponseSchema = type({
  'team_id?': type('string').describe('The id of a team'),
  'name?': type('string').describe('The name of a team'),
})

export type SubTeamResponse = typeof SubTeamResponseSchema.infer

export const TemplateResponseSignerRoleSchema = type({
  'name?': type('string').describe('The name of the Role.'),
  'order?': type('number.integer').describe(
    'If signer order is assigned this is the 0-based index for this role.',
  ),
})

export type TemplateResponseSignerRole = typeof TemplateResponseSignerRoleSchema.infer

export const TemplateResponseCCRoleSchema = type({
  'name?': type('string').describe('The name of the Role.'),
})

export type TemplateResponseCCRole = typeof TemplateResponseCCRoleSchema.infer

export const TemplateResponseDocumentFieldGroupRuleSchema = type({
  'requirement?': type('string').describe(
    'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
  ),
  'groupLabel?': type('string').describe('Name of the group'),
}).describe(
  'The rule used to validate checkboxes in the form field group. See [checkbox field grouping](/api/reference/constants/#checkbox-field-grouping).',
)

export type TemplateResponseDocumentFieldGroupRule =
  typeof TemplateResponseDocumentFieldGroupRuleSchema.infer

export const TemplateResponseDocumentFieldGroupSchema = type({
  'name?': type('string').describe('The name of the form field group.'),
  'rule?': TemplateResponseDocumentFieldGroupRuleSchema,
})

export type TemplateResponseDocumentFieldGroup =
  typeof TemplateResponseDocumentFieldGroupSchema.infer

export const TemplateResponseDocumentFormFieldBaseSchema = type({
  'api_id?': type('string').describe('A unique id for the form field.'),
  'name?': type('string').describe('The name of the form field.'),
  type: 'string',
  'signer?': type('string').describe('The signer of the Form Field.'),
  'x?': type('number.integer').describe('The horizontal offset in pixels for this form field.'),
  'y?': type('number.integer').describe('The vertical offset in pixels for this form field.'),
  'width?': type('number.integer').describe('The width in pixels of this form field.'),
  'height?': type('number.integer').describe('The height in pixels of this form field.'),
  'required?': type('boolean').describe('Boolean showing whether or not this field is required.'),
}).describe('An array of Form Field objects containing the name and type of each named field.')

export type TemplateResponseDocumentFormFieldBase =
  typeof TemplateResponseDocumentFormFieldBaseSchema.infer

export const TemplateResponseDocumentCustomFieldBaseSchema = type({
  'api_id?': type('string').describe('The unique ID for this field.'),
  'name?': type('string').describe('The name of the Custom Field.'),
  type: 'string',
  'signer?': type('string | null').describe(
    'The signer of the Custom Field. Can be `null` if field is a merge field (assigned to Sender).',
  ),
  'x?': type('number.integer').describe('The horizontal offset in pixels for this form field.'),
  'y?': type('number.integer').describe('The vertical offset in pixels for this form field.'),
  'width?': type('number.integer').describe('The width in pixels of this form field.'),
  'height?': type('number.integer').describe('The height in pixels of this form field.'),
  'required?': type('boolean').describe('Boolean showing whether or not this field is required.'),
  'group?': type('string | null').describe(
    'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
  ),
}).describe('An array of Form Field objects containing the name and type of each named field.')

export type TemplateResponseDocumentCustomFieldBase =
  typeof TemplateResponseDocumentCustomFieldBaseSchema.infer

export const TemplateResponseDocumentStaticFieldBaseSchema = type({
  'api_id?': type('string').describe('A unique id for the static field.'),
  'name?': type('string').describe('The name of the static field.'),
  type: 'string',
  'signer?': type('string').describe('The signer of the Static Field.'),
  'x?': type('number.integer').describe('The horizontal offset in pixels for this static field.'),
  'y?': type('number.integer').describe('The vertical offset in pixels for this static field.'),
  'width?': type('number.integer').describe('The width in pixels of this static field.'),
  'height?': type('number.integer').describe('The height in pixels of this static field.'),
  'required?': type('boolean').describe('Boolean showing whether or not this field is required.'),
  'group?': type('string | null').describe(
    'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
  ),
}).describe(
  'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
)

export type TemplateResponseDocumentStaticFieldBase =
  typeof TemplateResponseDocumentStaticFieldBaseSchema.infer

export const TemplateResponseDocumentSchema = type({
  'name?': type('string').describe('Name of the associated file.'),
  'index?': type('number.integer').describe(
    'Document ordering, the lowest index is displayed first and the highest last (0-based indexing).',
  ),
  'field_groups?': type(TemplateResponseDocumentFieldGroupSchema)
    .array()
    .describe('An array of Form Field Group objects.'),
  'form_fields?': type(TemplateResponseDocumentFormFieldBaseSchema)
    .array()
    .describe('An array of Form Field objects containing the name and type of each named field.'),
  'custom_fields?': type(TemplateResponseDocumentCustomFieldBaseSchema)
    .array()
    .describe('An array of Form Field objects containing the name and type of each named field.'),
  'static_fields?': type(TemplateResponseDocumentStaticFieldBaseSchema)
    .array()
    .describe(
      'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
    ),
})

export type TemplateResponseDocument = typeof TemplateResponseDocumentSchema.infer

export const TemplateResponseAccountQuotaSchema = type({
  'templates_left?': type('number.integer').describe('API templates remaining.'),
  'api_signature_requests_left?': type('number.integer').describe(
    'API signature requests remaining.',
  ),
  'documents_left?': type('number.integer').describe('Signature requests remaining.'),
  'sms_verifications_left?': type('number.integer').describe('SMS verifications remaining.'),
}).describe(
  'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
)

export type TemplateResponseAccountQuota = typeof TemplateResponseAccountQuotaSchema.infer

export const TemplateResponseAccountSchema = type({
  'account_id?': type('string').describe('The id of the Account.'),
  'email_address?': type('string').describe('The email address associated with the Account.'),
  'is_locked?': type('boolean').describe(
    'Returns `true` if the user has been locked out of their account by a team admin.',
  ),
  'is_paid_hs?': type('boolean').describe(
    'Returns `true` if the user has a paid Dropbox Sign account.',
  ),
  'is_paid_hf?': type('boolean').describe(
    'Returns `true` if the user has a paid HelloFax account.',
  ),
  'quotas?': TemplateResponseAccountQuotaSchema,
})

export type TemplateResponseAccount = typeof TemplateResponseAccountSchema.infer

export const TemplateResponseSchema = type({
  'template_id?': type('string').describe('The id of the Template.'),
  'title?': type('string').describe(
    'The title of the Template. This will also be the default subject of the message sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
  ),
  'message?': type('string').describe(
    'The default message that will be sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
  ),
  'updated_at?': type('number.integer').describe('Time the template was last updated.'),
  'is_embedded?': type('boolean | null').describe(
    '`true` if this template was created using an embedded flow, `false` if it was created on our website. Will be `null` when you are not the creator of the Template.',
  ),
  'is_creator?': type('boolean').describe(
    "`true` if you are the owner of this template, `false` if it's been shared with you by a team member.",
  ),
  'can_edit?': type('boolean').describe(
    "Indicates whether edit rights have been granted to you by the owner (always `true` if that's you).",
  ),
  'is_locked?': type('boolean').describe(
    'Indicates whether the template is locked.\nIf `true`, then the template was created outside your quota and can only be used in `test_mode`.\nIf `false`, then the template is within your quota and can be used to create signature requests.',
  ),
  'metadata?': type({ '[string]': 'unknown' }).describe('The metadata attached to the template.'),
  'signer_roles?': type(TemplateResponseSignerRoleSchema)
    .array()
    .describe(
      'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    ),
  'cc_roles?': type(TemplateResponseCCRoleSchema)
    .array()
    .describe(
      'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
    ),
  'documents?': type(TemplateResponseDocumentSchema)
    .array()
    .describe(
      'An array describing each document associated with this Template. Includes form field data for each document.',
    ),
  'custom_fields?': type(type(TemplateResponseDocumentCustomFieldBaseSchema).array())
    .or('null')
    .describe(
      'Deprecated. Use `custom_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
    ),
  'named_form_fields?': type(type(TemplateResponseDocumentFormFieldBaseSchema).array())
    .or('null')
    .describe(
      'Deprecated. Use `form_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
    ),
  'accounts?': type(TemplateResponseAccountSchema)
    .array()
    .describe('An array of the Accounts that can use this Template.'),
  'attachments?': type(SignatureRequestResponseAttachmentSchema)
    .array()
    .describe('Signer attachments.'),
}).describe('Contains information about the templates you and your team have created.')

export type TemplateResponse = typeof TemplateResponseSchema.infer

export const TemplateCreateEmbeddedDraftResponseTemplateSchema = type({
  'template_id?': type('string').describe('The id of the Template.'),
  'edit_url?': type('string').describe('Link to edit the template.'),
  'expires_at?': type('number.integer').describe('When the link expires.'),
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
}).describe('Template object with parameters: `template_id`, `edit_url`, `expires_at`.')

export type TemplateCreateEmbeddedDraftResponseTemplate =
  typeof TemplateCreateEmbeddedDraftResponseTemplateSchema.infer

export const TemplateCreateResponseTemplateSchema = type({
  'template_id?': type('string').describe('The id of the Template.'),
}).describe('Template object with parameters: `template_id`.')

export type TemplateCreateResponseTemplate = typeof TemplateCreateResponseTemplateSchema.infer

export const TemplateResponseDocumentCustomFieldCheckboxSchema = type(
  TemplateResponseDocumentCustomFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentCustomFieldBase`')

export type TemplateResponseDocumentCustomFieldCheckbox =
  typeof TemplateResponseDocumentCustomFieldCheckboxSchema.infer

export const TemplateResponseFieldAvgTextLengthSchema = type({
  'num_lines?': type('number.integer').describe('Number of lines.'),
  'num_chars_per_line?': type('number.integer').describe('Number of characters per line.'),
}).describe('Average text length in this field.')

export type TemplateResponseFieldAvgTextLength =
  typeof TemplateResponseFieldAvgTextLengthSchema.infer

export const TemplateResponseDocumentCustomFieldTextSchema = type(
  TemplateResponseDocumentCustomFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
      ),
      'avg_text_length?': TemplateResponseFieldAvgTextLengthSchema,
      'isMultiline?': type('boolean').describe('Whether this form field is multiline text.'),
      'originalFontSize?': type('number.integer').describe(
        "Original font size used in this form field's text.",
      ),
      'fontFamily?': type('string').describe("Font family used in this form field's text."),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentCustomFieldBase`')

export type TemplateResponseDocumentCustomFieldText =
  typeof TemplateResponseDocumentCustomFieldTextSchema.infer

export const TemplateResponseDocumentFormFieldCheckboxSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'group?': type('string | null').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldCheckbox =
  typeof TemplateResponseDocumentFormFieldCheckboxSchema.infer

export const TemplateResponseDocumentFormFieldDateSignedSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'group?': type('string | null').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldDateSigned =
  typeof TemplateResponseDocumentFormFieldDateSignedSchema.infer

export const TemplateResponseDocumentFormFieldDropdownSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'group?': type('string | null').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
      'options?': type('string[]').describe('The options available for this dropdown form field.'),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldDropdown =
  typeof TemplateResponseDocumentFormFieldDropdownSchema.infer

export const TemplateResponseDocumentFormFieldHyperlinkSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'avg_text_length?': TemplateResponseFieldAvgTextLengthSchema,
      'isMultiline?': type('boolean').describe('Whether this form field is multiline text.'),
      'originalFontSize?': type('number.integer').describe(
        "Original font size used in this form field's text.",
      ),
      'fontFamily?': type('string').describe("Font family used in this form field's text."),
      'group?': type('string | null').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldHyperlink =
  typeof TemplateResponseDocumentFormFieldHyperlinkSchema.infer

export const TemplateResponseDocumentFormFieldInitialsSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'group?': type('string | null').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldInitials =
  typeof TemplateResponseDocumentFormFieldInitialsSchema.infer

export const TemplateResponseDocumentFormFieldRadioSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'group?': type('string').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldRadio =
  typeof TemplateResponseDocumentFormFieldRadioSchema.infer

export const TemplateResponseDocumentFormFieldSignatureSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'group?': type('string | null').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldSignature =
  typeof TemplateResponseDocumentFormFieldSignatureSchema.infer

export const TemplateResponseDocumentFormFieldTextSchema = type(
  TemplateResponseDocumentFormFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
      ),
      'avg_text_length?': TemplateResponseFieldAvgTextLengthSchema,
      'isMultiline?': type('boolean').describe('Whether this form field is multiline text.'),
      'originalFontSize?': type('number.integer').describe(
        "Original font size used in this form field's text.",
      ),
      'fontFamily?': type('string').describe("Font family used in this form field's text."),
      'validation_type?': type(
        "'numbers_only' | 'letters_only' | 'phone_number' | 'bank_routing_number' | 'bank_account_number' | 'email_address' | 'zip_code' | 'social_security_number' | 'employer_identification_number' | 'custom_regex' | null",
      ).describe(
        'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.',
      ),
      'validation_custom_regex?': type('string | null').describe(
        'When `validation_type` is set to `custom_regex`, this specifies the custom regular expression pattern that will be used to validate the text field.',
      ),
      'validation_custom_regex_format_label?': type('string | null').describe(
        'When `validation_type` is set to `custom_regex`, this specifies the error message displayed to the signer when the text does not match the provided regex pattern.',
      ),
      'group?': type('string | null').describe(
        'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentFormFieldBase`')

export type TemplateResponseDocumentFormFieldText =
  typeof TemplateResponseDocumentFormFieldTextSchema.infer

export const TemplateResponseDocumentStaticFieldCheckboxSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldCheckbox =
  typeof TemplateResponseDocumentStaticFieldCheckboxSchema.infer

export const TemplateResponseDocumentStaticFieldDateSignedSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldDateSigned =
  typeof TemplateResponseDocumentStaticFieldDateSignedSchema.infer

export const TemplateResponseDocumentStaticFieldDropdownSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldDropdown =
  typeof TemplateResponseDocumentStaticFieldDropdownSchema.infer

export const TemplateResponseDocumentStaticFieldHyperlinkSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldHyperlink =
  typeof TemplateResponseDocumentStaticFieldHyperlinkSchema.infer

export const TemplateResponseDocumentStaticFieldInitialsSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldInitials =
  typeof TemplateResponseDocumentStaticFieldInitialsSchema.infer

export const TemplateResponseDocumentStaticFieldRadioSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldRadio =
  typeof TemplateResponseDocumentStaticFieldRadioSchema.infer

export const TemplateResponseDocumentStaticFieldSignatureSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldSignature =
  typeof TemplateResponseDocumentStaticFieldSignatureSchema.infer

export const TemplateResponseDocumentStaticFieldTextSchema = type(
  TemplateResponseDocumentStaticFieldBaseSchema,
)
  .and(
    type({
      'type?': type('string').describe(
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
      ),
    }),
  )
  .describe('This class extends `TemplateResponseDocumentStaticFieldBase`')

export type TemplateResponseDocumentStaticFieldText =
  typeof TemplateResponseDocumentStaticFieldTextSchema.infer

export const TemplateUpdateFilesResponseTemplateSchema = type({
  'template_id?': type('string').describe('The id of the Template.'),
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
}).describe('Contains template id')

export type TemplateUpdateFilesResponseTemplate =
  typeof TemplateUpdateFilesResponseTemplateSchema.infer

export const UnclaimedDraftResponseSchema = type({
  'signature_request_id?': type('string | null').describe(
    'The ID of the signature request that is represented by this UnclaimedDraft.',
  ),
  'claim_url?': type('string').describe('The URL to be used to claim this UnclaimedDraft.'),
  'signing_redirect_url?': type('string | null').describe(
    'The URL you want signers redirected to after they successfully sign.',
  ),
  'requesting_redirect_url?': type('string | null').describe(
    'The URL you want signers redirected to after they successfully request a signature (Will only be returned in the response if it is applicable to the request.).',
  ),
  'expires_at?': type('number.integer | null').describe('When the link expires.'),
  'test_mode?': type('boolean').describe(
    'Whether this is a test draft. Signature requests made from test drafts have no legal value.',
  ),
}).describe('A group of documents that a user can take ownership of via the claim URL.')

export type UnclaimedDraftResponse = typeof UnclaimedDraftResponseSchema.infer

export const TeamGetResponseSchema = type({
  team: TeamResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type TeamGetResponse = typeof TeamGetResponseSchema.infer

export const TeamGetInfoResponseSchema = type({
  team: TeamInfoResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type TeamGetInfoResponse = typeof TeamGetInfoResponseSchema.infer

export const TeamInvitesResponseSchema = type({
  team_invites: type(TeamInviteResponseSchema)
    .array()
    .describe('Contains a list of team invites and their roles.'),
  'warnings?': type(WarningResponseSchema).array(),
})

export type TeamInvitesResponse = typeof TeamInvitesResponseSchema.infer

export const TeamMembersResponseSchema = type({
  team_members: type(TeamMemberResponseSchema)
    .array()
    .describe('Contains a list of team members and their roles for a specific team.'),
  list_info: ListInfoResponseSchema,
  'warnings?': type(WarningResponseSchema).array(),
})

export type TeamMembersResponse = typeof TeamMembersResponseSchema.infer

export const TeamSettingsResponseSchema = type({
  team_id: 'string',
  settings: TeamSettingsResponseSettingsSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type TeamSettingsResponse = typeof TeamSettingsResponseSchema.infer

export const TeamSubTeamsResponseSchema = type({
  sub_teams: type(SubTeamResponseSchema).array().describe('Contains a list with sub teams.'),
  list_info: ListInfoResponseSchema,
  'warnings?': type(WarningResponseSchema).array(),
})

export type TeamSubTeamsResponse = typeof TeamSubTeamsResponseSchema.infer

export const TemplateCreateResponseSchema = type({
  template: TemplateCreateResponseTemplateSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type TemplateCreateResponse = typeof TemplateCreateResponseSchema.infer

export const TemplateCreateEmbeddedDraftResponseSchema = type({
  template: TemplateCreateEmbeddedDraftResponseTemplateSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type TemplateCreateEmbeddedDraftResponse =
  typeof TemplateCreateEmbeddedDraftResponseSchema.infer

export const TemplateGetResponseSchema = type({
  template: TemplateResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type TemplateGetResponse = typeof TemplateGetResponseSchema.infer

export const TemplateListResponseSchema = type({
  templates: type(TemplateResponseSchema)
    .array()
    .describe('List of templates that the API caller has access to.'),
  list_info: ListInfoResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type TemplateListResponse = typeof TemplateListResponseSchema.infer

export const TemplateUpdateFilesResponseSchema = type({
  template: TemplateUpdateFilesResponseTemplateSchema,
})

export type TemplateUpdateFilesResponse = typeof TemplateUpdateFilesResponseSchema.infer

export const UnclaimedDraftCreateResponseSchema = type({
  unclaimed_draft: UnclaimedDraftResponseSchema,
  'warnings?': type(WarningResponseSchema).array().describe('A list of warnings.'),
})

export type UnclaimedDraftCreateResponse = typeof UnclaimedDraftCreateResponseSchema.infer

export const EventCallbackRequestEventMetadataSchema = type({
  'related_signature_id?': type('string | null').describe(
    'Signature ID for a specific signer. Applicable to `signature_request_signed` and `signature_request_viewed` events.',
  ),
  'reported_for_account_id?': type('string | null').describe(
    'Account ID the event was reported for.',
  ),
  'reported_for_app_id?': type('string | null').describe('App ID the event was reported for.'),
  'event_message?': type('string | null').describe(
    'Message about a declined or failed (due to error) signature flow.',
  ),
}).describe('Specific metadata about the event.')

export type EventCallbackRequestEventMetadata = typeof EventCallbackRequestEventMetadataSchema.infer

export const EventCallbackRequestEventSchema = type({
  event_time: type('string').describe('Time the event was created (using Unix time).'),
  event_type: type
    .enumerated(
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
    )
    .describe('Type of callback event that was triggered.'),
  event_hash: type('string').describe('Generated hash used to verify source of event data.'),
  'event_metadata?': EventCallbackRequestEventMetadataSchema,
}).describe('Basic information about the event that occurred.')

export type EventCallbackRequestEvent = typeof EventCallbackRequestEventSchema.infer

export const EventCallbackRequestSchema = type({
  event: EventCallbackRequestEventSchema,
  'account?': AccountResponseSchema,
  'signature_request?': SignatureRequestResponseSchema,
  'template?': TemplateResponseSchema,
})

export type EventCallbackRequest = typeof EventCallbackRequestSchema.infer

export const EventCallbackSignatureRequestViewedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_viewed'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestViewed =
  typeof EventCallbackSignatureRequestViewedSchema.infer

export const EventCallbackSignatureRequestSignedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_signed'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestSigned =
  typeof EventCallbackSignatureRequestSignedSchema.infer

export const EventCallbackSignatureRequestSignerRemovedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_signer_removed'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestSignerRemoved =
  typeof EventCallbackSignatureRequestSignerRemovedSchema.infer

export const EventCallbackSignatureRequestDownloadableSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_downloadable'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestDownloadable =
  typeof EventCallbackSignatureRequestDownloadableSchema.infer

export const EventCallbackSignatureRequestSentSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_sent'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestSent = typeof EventCallbackSignatureRequestSentSchema.infer

export const EventCallbackSignatureRequestAllSignedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_all_signed'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestAllSigned =
  typeof EventCallbackSignatureRequestAllSignedSchema.infer

export const EventCallbackSignatureRequestInvalidSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_invalid'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestInvalid =
  typeof EventCallbackSignatureRequestInvalidSchema.infer

export const EventCallbackSignatureRequestEmailBounceSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_email_bounce'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestEmailBounce =
  typeof EventCallbackSignatureRequestEmailBounceSchema.infer

export const EventCallbackSignatureRequestRemindSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_remind'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestRemind =
  typeof EventCallbackSignatureRequestRemindSchema.infer

export const EventCallbackSignatureRequestIncompleteQesSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_incomplete_qes'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestIncompleteQes =
  typeof EventCallbackSignatureRequestIncompleteQesSchema.infer

export const EventCallbackSignatureRequestDestroyedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_destroyed'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestDestroyed =
  typeof EventCallbackSignatureRequestDestroyedSchema.infer

export const EventCallbackSignatureRequestCanceledSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_canceled'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestCanceled =
  typeof EventCallbackSignatureRequestCanceledSchema.infer

export const EventCallbackSignatureRequestDeclinedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_declined'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestDeclined =
  typeof EventCallbackSignatureRequestDeclinedSchema.infer

export const EventCallbackSignatureRequestExpiredSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_expired'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestExpired =
  typeof EventCallbackSignatureRequestExpiredSchema.infer

export const EventCallbackSignatureRequestReassignedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_reassigned'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestReassigned =
  typeof EventCallbackSignatureRequestReassignedSchema.infer

export const EventCallbackSignatureRequestPreparedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(
    type({ 'event_type?': "'signature_request_prepared'" }),
  ),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignatureRequestPrepared =
  typeof EventCallbackSignatureRequestPreparedSchema.infer

export const EventCallbackAccountConfirmedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'account_confirmed'" })),
  'account?': AccountResponseSchema,
})

export type EventCallbackAccountConfirmed = typeof EventCallbackAccountConfirmedSchema.infer

export const EventCallbackUnknownErrorSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'unknown_error'" })),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackUnknownError = typeof EventCallbackUnknownErrorSchema.infer

export const EventCallbackFileErrorSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'file_error'" })),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackFileError = typeof EventCallbackFileErrorSchema.infer

export const EventCallbackTemplateCreatedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'template_created'" })),
  'template?': TemplateResponseSchema,
})

export type EventCallbackTemplateCreated = typeof EventCallbackTemplateCreatedSchema.infer

export const EventCallbackTemplateErrorSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'template_error'" })),
  'template?': TemplateResponseSchema,
})

export type EventCallbackTemplateError = typeof EventCallbackTemplateErrorSchema.infer

export const EventCallbackSignUrlInvalidSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'sign_url_invalid'" })),
  'signature_request?': SignatureRequestResponseSchema,
})

export type EventCallbackSignUrlInvalid = typeof EventCallbackSignUrlInvalidSchema.infer

export const EventCallbackCallbackTestSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'callback_test'" })),
})

export type EventCallbackCallbackTest = typeof EventCallbackCallbackTestSchema.infer

export const EventCallbackFaxReceivedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'fax_received'" })),
  'transmission?': SignatureRequestResponseSchema,
})

export type EventCallbackFaxReceived = typeof EventCallbackFaxReceivedSchema.infer

export const EventCallbackFaxSentSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'fax_sent'" })),
  'transmission?': SignatureRequestResponseSchema,
})

export type EventCallbackFaxSent = typeof EventCallbackFaxSentSchema.infer

export const EventCallbackFaxOnHoldSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'fax_on_hold'" })),
  'transmission?': SignatureRequestResponseSchema,
})

export type EventCallbackFaxOnHold = typeof EventCallbackFaxOnHoldSchema.infer

export const EventCallbackFaxBusySchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'fax_busy'" })),
  'transmission?': SignatureRequestResponseSchema,
})

export type EventCallbackFaxBusy = typeof EventCallbackFaxBusySchema.infer

export const EventCallbackFaxNoAnswerSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'fax_no_answer'" })),
  'transmission?': SignatureRequestResponseSchema,
})

export type EventCallbackFaxNoAnswer = typeof EventCallbackFaxNoAnswerSchema.infer

export const EventCallbackFaxDisconnectedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'fax_disconnected'" })),
  'transmission?': SignatureRequestResponseSchema,
})

export type EventCallbackFaxDisconnected = typeof EventCallbackFaxDisconnectedSchema.infer

export const EventCallbackFaxBlacklistedSchema = type({
  event: type(EventCallbackRequestEventSchema).and(type({ 'event_type?': "'fax_blacklisted'" })),
  'transmission?': SignatureRequestResponseSchema,
})

export type EventCallbackFaxBlacklisted = typeof EventCallbackFaxBlacklistedSchema.infer

export const EventCallbackPayloadSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          EventCallbackSignatureRequestViewedSchema,
                                                        ).or(
                                                          EventCallbackSignatureRequestSignedSchema,
                                                        ),
                                                      ).or(
                                                        EventCallbackSignatureRequestSignerRemovedSchema,
                                                      ),
                                                    ).or(
                                                      EventCallbackSignatureRequestDownloadableSchema,
                                                    ),
                                                  ).or(EventCallbackSignatureRequestSentSchema),
                                                ).or(EventCallbackSignatureRequestAllSignedSchema),
                                              ).or(EventCallbackSignatureRequestInvalidSchema),
                                            ).or(EventCallbackSignatureRequestEmailBounceSchema),
                                          ).or(EventCallbackSignatureRequestRemindSchema),
                                        ).or(EventCallbackSignatureRequestIncompleteQesSchema),
                                      ).or(EventCallbackSignatureRequestDestroyedSchema),
                                    ).or(EventCallbackSignatureRequestCanceledSchema),
                                  ).or(EventCallbackSignatureRequestDeclinedSchema),
                                ).or(EventCallbackSignatureRequestExpiredSchema),
                              ).or(EventCallbackSignatureRequestReassignedSchema),
                            ).or(EventCallbackSignatureRequestPreparedSchema),
                          ).or(EventCallbackAccountConfirmedSchema),
                        ).or(EventCallbackUnknownErrorSchema),
                      ).or(EventCallbackFileErrorSchema),
                    ).or(EventCallbackTemplateCreatedSchema),
                  ).or(EventCallbackTemplateErrorSchema),
                ).or(EventCallbackSignUrlInvalidSchema),
              ).or(EventCallbackCallbackTestSchema),
            ).or(EventCallbackFaxReceivedSchema),
          ).or(EventCallbackFaxSentSchema),
        ).or(EventCallbackFaxOnHoldSchema),
      ).or(EventCallbackFaxBusySchema),
    ).or(EventCallbackFaxNoAnswerSchema),
  ).or(EventCallbackFaxDisconnectedSchema),
)
  .or(EventCallbackFaxBlacklistedSchema)
  .describe(
    'JSON payload delivered for a webhook event. The concrete shape is selected by `event.event_type`.',
  )

export type EventCallbackPayload = typeof EventCallbackPayloadSchema.infer

export const IdempotencyKeyParamsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export const XRateLimitLimitHeaderSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)
export const XRateLimitRemainingHeaderSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)
export const XRatelimitResetHeaderSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const IdempotentReplayedHeaderSchema = type('boolean')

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
  content: { 'text/plain': { schema: type('string') } },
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
  query: { '~standard': type({ 'account_id?': 'string' })['~standard'] },
  response: { '~standard': AccountApiKeyListResponseSchema['~standard'] },
})

export const postApiKeyHandler = defineHandler({
  query: { '~standard': type({ 'account_id?': 'string' })['~standard'] },
  json: { '~standard': AccountApiKeyCreateRequestSchema['~standard'] },
  response: { '~standard': AccountApiKeyCreateResponseSchema['~standard'] },
})

export const getApiKeyApiKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      api_key_id: type('string')
        .and(/^[0-9a-fA-F]{40}$/)
        .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'account_id?': 'string' })['~standard'] },
  response: { '~standard': AccountApiKeyGetResponseSchema['~standard'] },
})

export const putApiKeyApiKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      api_key_id: type('string')
        .and(/^[0-9a-fA-F]{40}$/)
        .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'account_id?': 'string' })['~standard'] },
  json: { '~standard': AccountApiKeyUpdateRequestSchema['~standard'] },
  response: { '~standard': AccountApiKeyGetResponseSchema['~standard'] },
})

export const deleteApiKeyApiKeyIdHandler = defineHandler({
  param: {
    '~standard': type({
      api_key_id: type('string')
        .and(/^[0-9a-fA-F]{40}$/)
        .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'account_id?': 'string' })['~standard'] },
})

export const postAccountCreateHandler = defineHandler({
  json: { '~standard': AccountCreateRequestSchema['~standard'] },
  response: { '~standard': AccountCreateResponseSchema['~standard'] },
})

export const getAccountHandler = defineHandler({
  query: {
    '~standard': type({ 'account_id?': 'string', 'email_address?': 'string' })['~standard'],
  },
  response: { '~standard': AccountGetResponseSchema['~standard'] },
})

export const putAccountHandler = defineHandler({
  json: { '~standard': AccountUpdateRequestSchema['~standard'] },
  response: { '~standard': AccountGetResponseSchema['~standard'] },
})

export const getAccountSettingsHandler = defineHandler({
  query: { '~standard': type({ 'account_id?': 'string' })['~standard'] },
  response: { '~standard': AccountSettingsResponseSchema['~standard'] },
})

export const postAccountSettingsHandler = defineHandler({
  query: { '~standard': type({ 'account_id?': 'string' })['~standard'] },
  json: { '~standard': AccountSettingsUpdateRequestSchema['~standard'] },
  response: { '~standard': AccountSettingsResponseSchema['~standard'] },
})

export const postAccountVerifyHandler = defineHandler({
  json: { '~standard': AccountVerifyRequestSchema['~standard'] },
  response: { '~standard': AccountVerifyResponseSchema['~standard'] },
})

export const postApiAppHandler = defineHandler({
  form: {
    '~standard': type({
      'callback_url?': type('string').describe(
        'The URL at which the ApiApp should receive event callbacks.',
      ),
      'custom_logo_file?': type('File').describe(
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      ),
      domains: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 10')),
        )
        .describe('The domain names the ApiApp will be associated with.'),
      name: type('string').describe('The name you want to assign to the ApiApp.'),
      'oauth?': type({
        'callback_url?': type('string').describe(
          'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
        ),
        'scopes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'request_signature' | 'basic_account_info' | 'account_access' | 'signature_request_access' | 'template_access' | 'team_access' | 'api_app_access' | ''",
            ).array(),
          )
          .describe(
            'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
          ),
      }).describe('OAuth related parameters.'),
      'options?': type({
        'can_insert_everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines if signers can use "Insert Everywhere" when signing a document.'),
      }).describe('Additional options supported by API App.'),
      'white_labeling_options?': type({
        'header_background_color?': 'string',
        'legal_version?': "'terms1' | 'terms2'",
        'link_color?': 'string',
        'page_background_color?': 'string',
        'primary_button_color?': 'string',
        'primary_button_color_hover?': 'string',
        'primary_button_text_color?': 'string',
        'primary_button_text_color_hover?': 'string',
        'secondary_button_color?': 'string',
        'secondary_button_color_hover?': 'string',
        'secondary_button_text_color?': 'string',
        'secondary_button_text_color_hover?': 'string',
        'text_color1?': 'string',
        'text_color2?': 'string',
        'reset_to_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Resets white labeling options to defaults. Only useful when updating an API App.',
          ),
      }).describe(
        "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
      ),
    })['~standard'],
  },
  json: { '~standard': ApiAppCreateRequestSchema['~standard'] },
  response: { '~standard': ApiAppGetResponseSchema['~standard'] },
})

export const getApiAppClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  response: { '~standard': ApiAppGetResponseSchema['~standard'] },
})

export const putApiAppClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'callback_url?': type('string').describe(
        'The URL at which the API App should receive event callbacks.',
      ),
      'custom_logo_file?': type('File').describe(
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
      ),
      'domains?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 10')),
        )
        .describe('The domain names the ApiApp will be associated with.'),
      'name?': type('string').describe('The name you want to assign to the ApiApp.'),
      'oauth?': type({
        'callback_url?': type('string').describe(
          'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
        ),
        'scopes?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              "'request_signature' | 'basic_account_info' | 'account_access' | 'signature_request_access' | 'template_access' | 'team_access' | 'api_app_access' | ''",
            ).array(),
          )
          .describe(
            'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
          ),
      }).describe('OAuth related parameters.'),
      'options?': type({
        'can_insert_everywhere?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Determines if signers can use "Insert Everywhere" when signing a document.'),
      }).describe('Additional options supported by API App.'),
      'white_labeling_options?': type({
        'header_background_color?': 'string',
        'legal_version?': "'terms1' | 'terms2'",
        'link_color?': 'string',
        'page_background_color?': 'string',
        'primary_button_color?': 'string',
        'primary_button_color_hover?': 'string',
        'primary_button_text_color?': 'string',
        'primary_button_text_color_hover?': 'string',
        'secondary_button_color?': 'string',
        'secondary_button_color_hover?': 'string',
        'secondary_button_text_color?': 'string',
        'secondary_button_text_color_hover?': 'string',
        'text_color1?': 'string',
        'text_color2?': 'string',
        'reset_to_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Resets white labeling options to defaults. Only useful when updating an API App.',
          ),
      }).describe(
        "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
      ),
    })['~standard'],
  },
  json: { '~standard': ApiAppUpdateRequestSchema['~standard'] },
  response: { '~standard': ApiAppGetResponseSchema['~standard'] },
})

export const deleteApiAppClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
})

export const getApiAppListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ApiAppListResponseSchema['~standard'] },
})

export const getBulkSendJobBulkSendJobIdHandler = defineHandler({
  param: { '~standard': type({ bulk_send_job_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BulkSendJobGetResponseSchema['~standard'] },
})

export const getBulkSendJobListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BulkSendJobListResponseSchema['~standard'] },
})

export const postDocumentDetectFieldsHandler = defineHandler({
  form: { '~standard': DocumentFieldDetectionRequestSchema['~standard'] },
  json: { '~standard': DocumentFieldDetectionRequestSchema['~standard'] },
  response: { '~standard': DocumentFieldDetectionResponseSchema['~standard'] },
})

export const postEmbeddedEditUrlTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: { '~standard': EmbeddedEditUrlRequestSchema['~standard'] },
  response: { '~standard': EmbeddedEditUrlResponseSchema['~standard'] },
})

export const getEmbeddedSignUrlSignatureIdHandler = defineHandler({
  param: { '~standard': type({ signature_id: 'string' })['~standard'] },
  response: { '~standard': EmbeddedSignUrlResponseSchema['~standard'] },
})

export const getFaxFaxIdHandler = defineHandler({
  param: { '~standard': type({ fax_id: 'string' })['~standard'] },
  response: { '~standard': FaxGetResponseSchema['~standard'] },
})

export const deleteFaxFaxIdHandler = defineHandler({
  param: { '~standard': type({ fax_id: 'string' })['~standard'] },
})

export const getFaxFilesFaxIdHandler = defineHandler({
  param: { '~standard': type({ fax_id: 'string' })['~standard'] },
})

export const getFaxListHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': FaxListResponseSchema['~standard'] },
})

export const postFaxSendHandler = defineHandler({
  form: {
    '~standard': type({
      recipient: type('string').describe(
        'Recipient of the fax \nCan be a phone number in E.164 format or email address',
      ),
      'sender?': type('string').describe('Fax Send From Sender (used only with fax number)'),
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('API Test Mode Setting'),
      'cover_page_to?': type('string').describe('Fax cover page recipient information'),
      'cover_page_from?': type('string').describe('Fax cover page sender information'),
      'cover_page_message?': type('string').describe('Fax Cover Page Message'),
      'title?': type('string').describe('Fax Title'),
    })['~standard'],
  },
  json: { '~standard': FaxSendRequestSchema['~standard'] },
  response: { '~standard': FaxGetResponseSchema['~standard'] },
})

export const putFaxLineAddUserHandler = defineHandler({
  json: { '~standard': FaxLineAddUserRequestSchema['~standard'] },
  response: { '~standard': FaxLineResponseSchema['~standard'] },
})

export const getFaxLineAreaCodesHandler = defineHandler({
  query: {
    '~standard': type({
      country: "'CA' | 'US' | 'UK'",
      'state?': type.enumerated(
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
      ),
      'province?':
        "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NT' | 'NS' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
      'city?': 'string',
    })['~standard'],
  },
  response: { '~standard': FaxLineAreaCodeGetResponseSchema['~standard'] },
})

export const postFaxLineCreateHandler = defineHandler({
  json: { '~standard': FaxLineCreateRequestSchema['~standard'] },
  response: { '~standard': FaxLineResponseSchema['~standard'] },
})

export const getFaxLineHandler = defineHandler({
  query: { '~standard': type({ number: 'string' })['~standard'] },
  response: { '~standard': FaxLineResponseSchema['~standard'] },
})

export const deleteFaxLineHandler = defineHandler({
  json: { '~standard': FaxLineDeleteRequestSchema['~standard'] },
})

export const getFaxLineListHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'show_team_lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FaxLineListResponseSchema['~standard'] },
})

export const putFaxLineRemoveUserHandler = defineHandler({
  json: { '~standard': FaxLineRemoveUserRequestSchema['~standard'] },
  response: { '~standard': FaxLineResponseSchema['~standard'] },
})

export const postOauthTokenHandler = defineHandler({
  json: { '~standard': OAuthTokenGenerateRequestSchema['~standard'] },
  response: { '~standard': OAuthTokenResponseSchema['~standard'] },
})

export const postOauthTokenRefreshHandler = defineHandler({
  json: { '~standard': OAuthTokenRefreshRequestSchema['~standard'] },
  response: { '~standard': OAuthTokenResponseSchema['~standard'] },
})

export const postReportCreateHandler = defineHandler({
  json: { '~standard': ReportCreateRequestSchema['~standard'] },
  response: { '~standard': ReportCreateResponseSchema['~standard'] },
})

export const postSignatureRequestBulkCreateEmbeddedWithTemplateHandler = defineHandler({
  form: {
    '~standard': type({
      template_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      'signer_file?': type('File').describe(
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      ),
      'signer_list?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'custom_fields?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SubBulkSignerListCustomFieldSchema).array(),
                )
                .describe('An array of custom field values.'),
              'signers?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SubSignatureRequestTemplateSignerSchema).array(),
                )
                .describe(
                  'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
                ),
              'metadata?': type({ '[string]': 'unknown' }).describe(
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
              ),
            }),
          ).array(),
        )
        .describe(
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'ccs?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubCCSchema).array(),
        )
        .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
      client_id: type('string').describe(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema['~standard'] },
  response: { '~standard': BulkSendJobSendResponseSchema['~standard'] },
})

export const postSignatureRequestBulkSendWithTemplateHandler = defineHandler({
  form: {
    '~standard': type({
      template_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      'signer_file?': type('File').describe(
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
      ),
      'signer_list?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'custom_fields?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SubBulkSignerListCustomFieldSchema).array(),
                )
                .describe('An array of custom field values.'),
              'signers?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(SubSignatureRequestTemplateSignerSchema).array(),
                )
                .describe(
                  'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
                ),
              'metadata?': type({ '[string]': 'unknown' }).describe(
                "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
              ),
            }),
          ).array(),
        )
        .describe(
          '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'ccs?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubCCSchema).array(),
        )
        .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
      'client_id?': type('string').describe(
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestBulkSendWithTemplateRequestSchema['~standard'] },
  response: { '~standard': BulkSendJobSendResponseSchema['~standard'] },
})

export const postSignatureRequestCancelSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
})

export const postSignatureRequestCreateEmbeddedHandler = defineHandler({
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              name: type('string').describe('The name of the signer.'),
              email_address: type('string.email').describe('The email address of the signer.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order the signer is required to sign in.'),
              ),
              'pin?': type('string')
                .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                )
                .describe(
                  "The 4- to 12-character access code that will secure this signer's signature page.",
                ),
              'sms_phone_number?': type('string').describe(
                "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              ),
              'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              ),
            }),
          ).array(),
        )
        .describe(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'grouped_signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              group: type('string').describe('The name of the group.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
              ),
              signers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      name: type('string').describe('The name of the signer.'),
                      email_address: type('string.email').describe(
                        'The email address of the signer.',
                      ),
                      'order?': type('unknown').pipe(
                        (data) => (data === 'null' ? null : data),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        )
                          .or('null')
                          .describe('The order the signer is required to sign in.'),
                      ),
                      'pin?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                        )
                        .describe(
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                        ),
                      'sms_phone_number?': type('string').describe(
                        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      ),
                      'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      ),
                    }),
                  ).array(),
                )
                .describe(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
            }),
          ).array(),
        )
        .describe(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
        ),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_email_addresses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]')
        .describe('The email addresses that should be CCed.'),
      client_id: type('string').describe(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'field_options?': SubFieldOptionsSchema,
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      'form_fields_per_document?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'hide_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'use_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      'populate_auto_fill_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        ),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestCreateEmbeddedRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const postSignatureRequestCreateEmbeddedWithTemplateHandler = defineHandler({
  form: {
    '~standard': type({
      template_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'ccs?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubCCSchema).array(),
        )
        .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
      client_id: type('string').describe(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      signers: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubSignatureRequestTemplateSignerSchema).array(),
        )
        .describe('Add Signers to your Templated-based Signature Request.'),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'populate_auto_fill_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        ),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestCreateEmbeddedWithTemplateRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const putSignatureRequestEditSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              name: type('string').describe('The name of the signer.'),
              email_address: type('string.email').describe('The email address of the signer.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order the signer is required to sign in.'),
              ),
              'pin?': type('string')
                .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                )
                .describe(
                  "The 4- to 12-character access code that will secure this signer's signature page.",
                ),
              'sms_phone_number?': type('string').describe(
                "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              ),
              'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              ),
            }),
          ).array(),
        )
        .describe(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'grouped_signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              group: type('string').describe('The name of the group.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
              ),
              signers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      name: type('string').describe('The name of the signer.'),
                      email_address: type('string.email').describe(
                        'The email address of the signer.',
                      ),
                      'order?': type('unknown').pipe(
                        (data) => (data === 'null' ? null : data),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        )
                          .or('null')
                          .describe('The order the signer is required to sign in.'),
                      ),
                      'pin?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                        )
                        .describe(
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                        ),
                      'sms_phone_number?': type('string').describe(
                        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      ),
                      'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      ),
                    }),
                  ).array(),
                )
                .describe(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
            }),
          ).array(),
        )
        .describe(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        ),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_email_addresses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]')
        .describe('The email addresses that should be CCed.'),
      'client_id?': type('string').describe(
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'field_options?': SubFieldOptionsSchema,
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      'form_fields_per_document?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'hide_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        ),
      'is_eid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'use_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestEditRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const putSignatureRequestEditEmbeddedSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              name: type('string').describe('The name of the signer.'),
              email_address: type('string.email').describe('The email address of the signer.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order the signer is required to sign in.'),
              ),
              'pin?': type('string')
                .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                )
                .describe(
                  "The 4- to 12-character access code that will secure this signer's signature page.",
                ),
              'sms_phone_number?': type('string').describe(
                "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              ),
              'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              ),
            }),
          ).array(),
        )
        .describe(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'grouped_signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              group: type('string').describe('The name of the group.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
              ),
              signers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      name: type('string').describe('The name of the signer.'),
                      email_address: type('string.email').describe(
                        'The email address of the signer.',
                      ),
                      'order?': type('unknown').pipe(
                        (data) => (data === 'null' ? null : data),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        )
                          .or('null')
                          .describe('The order the signer is required to sign in.'),
                      ),
                      'pin?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                        )
                        .describe(
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                        ),
                      'sms_phone_number?': type('string').describe(
                        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      ),
                      'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      ),
                    }),
                  ).array(),
                )
                .describe(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
            }),
          ).array(),
        )
        .describe(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
        ),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_email_addresses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]')
        .describe('The email addresses that should be CCed.'),
      client_id: type('string').describe(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'field_options?': SubFieldOptionsSchema,
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      'form_fields_per_document?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'hide_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'use_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      'populate_auto_fill_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        ),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestEditEmbeddedRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const putSignatureRequestEditEmbeddedWithTemplateSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      template_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'ccs?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubCCSchema).array(),
        )
        .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
      client_id: type('string').describe(
        "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      signers: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubSignatureRequestTemplateSignerSchema).array(),
        )
        .describe('Add Signers to your Templated-based Signature Request.'),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'populate_auto_fill_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestEditEmbeddedWithTemplateRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const putSignatureRequestEditWithTemplateSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      template_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'ccs?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubCCSchema).array(),
        )
        .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
      'client_id?': type('string').describe(
        'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'is_eid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      signers: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubSignatureRequestTemplateSignerSchema).array(),
        )
        .describe('Add Signers to your Templated-based Signature Request.'),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
    }).describe('')['~standard'],
  },
  json: { '~standard': SignatureRequestEditWithTemplateRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const getSignatureRequestFilesSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'file_type?': "'pdf' | 'zip'" })['~standard'] },
})

export const getSignatureRequestFilesAsDataUriSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  response: { '~standard': FileResponseDataUriSchema['~standard'] },
})

export const getSignatureRequestFilesAsFileUrlSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force_download?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FileResponseSchema['~standard'] },
})

export const getSignatureRequestSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const getSignatureRequestListHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': SignatureRequestListResponseSchema['~standard'] },
})

export const postSignatureRequestReleaseHoldSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const postSignatureRequestRemindSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  json: { '~standard': SignatureRequestRemindRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const postSignatureRequestRemoveSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
})

export const postSignatureRequestSendHandler = defineHandler({
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              name: type('string').describe('The name of the signer.'),
              email_address: type('string.email').describe('The email address of the signer.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order the signer is required to sign in.'),
              ),
              'pin?': type('string')
                .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
                .narrow(
                  (data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                )
                .describe(
                  "The 4- to 12-character access code that will secure this signer's signature page.",
                ),
              'sms_phone_number?': type('string').describe(
                "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
              ),
              'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
              ),
            }),
          ).array(),
        )
        .describe(
          'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'grouped_signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              group: type('string').describe('The name of the group.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'The order the group is required to sign in. Use this instead of Signer-level `order`.',
                  ),
              ),
              signers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      name: type('string').describe('The name of the signer.'),
                      email_address: type('string.email').describe(
                        'The email address of the signer.',
                      ),
                      'order?': type('unknown').pipe(
                        (data) => (data === 'null' ? null : data),
                        type(
                          type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                        )
                          .or('null')
                          .describe('The order the signer is required to sign in.'),
                      ),
                      'pin?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
                        )
                        .describe(
                          "The 4- to 12-character access code that will secure this signer's signature page.",
                        ),
                      'sms_phone_number?': type('string').describe(
                        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
                      ),
                      'sms_phone_number_type?': type("'authentication' | 'delivery'").describe(
                        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
                      ),
                    }),
                  ).array(),
                )
                .describe(
                  'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
                ),
            }),
          ).array(),
        )
        .describe(
          'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        ),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_email_addresses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]')
        .describe('The email addresses that should be CCed.'),
      'client_id?': type('string').describe(
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'field_options?': SubFieldOptionsSchema,
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      'form_fields_per_document?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'hide_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
        ),
      'is_eid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'use_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    })['~standard'],
  },
  json: { '~standard': SignatureRequestSendRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const postSignatureRequestSendWithTemplateHandler = defineHandler({
  form: {
    '~standard': type({
      template_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'ccs?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubCCSchema).array(),
        )
        .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
      'client_id?': type('string').describe(
        'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'is_eid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      signers: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubSignatureRequestTemplateSignerSchema).array(),
        )
        .describe('Add Signers to your Templated-based Signature Request.'),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
          ),
      ),
    }).describe('')['~standard'],
  },
  json: { '~standard': SignatureRequestSendWithTemplateRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const postSignatureRequestUpdateSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  json: { '~standard': SignatureRequestUpdateRequestSchema['~standard'] },
  response: { '~standard': SignatureRequestGetResponseSchema['~standard'] },
})

export const putTeamAddMemberHandler = defineHandler({
  query: { '~standard': type({ 'team_id?': 'string' })['~standard'] },
  json: { '~standard': TeamAddMemberRequestSchema['~standard'] },
  response: { '~standard': TeamGetResponseSchema['~standard'] },
})

export const postTeamCreateHandler = defineHandler({
  json: { '~standard': TeamCreateRequestSchema['~standard'] },
  response: { '~standard': TeamGetResponseSchema['~standard'] },
})

export const deleteTeamDestroyHandler = defineHandler({})

export const getTeamHandler = defineHandler({
  response: { '~standard': TeamGetResponseSchema['~standard'] },
})

export const putTeamHandler = defineHandler({
  json: { '~standard': TeamUpdateRequestSchema['~standard'] },
  response: { '~standard': TeamGetResponseSchema['~standard'] },
})

export const getTeamInfoHandler = defineHandler({
  query: { '~standard': type({ 'team_id?': 'string' })['~standard'] },
  response: { '~standard': TeamGetInfoResponseSchema['~standard'] },
})

export const getTeamInvitesHandler = defineHandler({
  query: { '~standard': type({ 'email_address?': 'string' })['~standard'] },
  response: { '~standard': TeamInvitesResponseSchema['~standard'] },
})

export const getTeamMembersTeamIdHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': TeamMembersResponseSchema['~standard'] },
})

export const postTeamRemoveMemberHandler = defineHandler({
  json: { '~standard': TeamRemoveMemberRequestSchema['~standard'] },
  response: { '~standard': TeamGetResponseSchema['~standard'] },
})

export const getTeamSettingsHandler = defineHandler({
  query: { '~standard': type({ 'team_id?': 'string' })['~standard'] },
  response: { '~standard': TeamSettingsResponseSchema['~standard'] },
})

export const postTeamSettingsHandler = defineHandler({
  query: { '~standard': type({ 'team_id?': 'string' })['~standard'] },
  json: { '~standard': TeamSettingsUpdateRequestSchema['~standard'] },
  response: { '~standard': TeamSettingsResponseSchema['~standard'] },
})

export const getTeamSubTeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ team_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': TeamSubTeamsResponseSchema['~standard'] },
})

export const postTemplateAddUserTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: { '~standard': TemplateAddUserRequestSchema['~standard'] },
  response: { '~standard': TemplateGetResponseSchema['~standard'] },
})

export const postTemplateCreateHandler = defineHandler({
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        ),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_roles?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'The CC roles that must be assigned when using the template to send a signature request',
        ),
      'client_id?': type('string').describe(
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
      ),
      'field_options?': SubFieldOptionsSchema,
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      form_fields_per_document: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'merge_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubMergeFieldSchema).array(),
        )
        .describe(
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The default template email message.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      signer_roles: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'name?': type('string').describe(
                'The role name of the signer that will be displayed when the template is used to create a signature request.',
              ),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order in which this signer role is required to sign.'),
              ),
            }),
          ).array(),
        )
        .describe(
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
        ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The template title (alias).'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string').describe('The title you want to assign to the SignatureRequest.'),
      'use_preexisting_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
    })['~standard'],
  },
  json: { '~standard': TemplateCreateRequestSchema['~standard'] },
  response: { '~standard': TemplateCreateResponseSchema['~standard'] },
})

export const postTemplateCreateEmbeddedDraftHandler = defineHandler({
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'allow_ccs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
        ),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        ),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_roles?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'The CC roles that must be assigned when using the template to send a signature request',
        ),
      client_id: type('string').describe(
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
      ),
      'editor_options?': type({
        'allow_edit_signers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows requesters to edit the list of signers'),
        'allow_edit_documents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows requesters to edit documents, including delete and add'),
      }).describe(
        'This allows the requester to specify editor options when a preparing a document',
      ),
      'field_options?': SubFieldOptionsSchema,
      'force_signer_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Provide users the ability to review/edit the template signer roles.'),
      'force_subject_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Provide users the ability to review/edit the template subject and message.'),
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      'form_fields_per_document?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'merge_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubMergeFieldSchema).array(),
        )
        .describe(
          'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The default template email message.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'show_preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
        ),
      'show_progress_stepper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
      'signer_roles?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'name?': type('string').describe(
                'The role name of the signer that will be displayed when the template is used to create a signature request.',
              ),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order in which this signer role is required to sign.'),
              ),
            }),
          ).array(),
        )
        .describe(
          'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
        ),
      'skip_me_now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The template title (alias).'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string').describe('The title you want to assign to the SignatureRequest.'),
      'use_preexisting_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
    })['~standard'],
  },
  json: { '~standard': TemplateCreateEmbeddedDraftRequestSchema['~standard'] },
  response: { '~standard': TemplateCreateEmbeddedDraftResponseSchema['~standard'] },
})

export const postTemplateDeleteTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
})

export const getTemplateFilesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'file_type?': "'pdf' | 'zip'" })['~standard'] },
})

export const getTemplateFilesAsDataUriTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: { '~standard': FileResponseDataUriSchema['~standard'] },
})

export const getTemplateFilesAsFileUrlTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'force_download?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FileResponseSchema['~standard'] },
})

export const getTemplateTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  response: { '~standard': TemplateGetResponseSchema['~standard'] },
})

export const getTemplateListHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'query?': 'string',
    })['~standard'],
  },
  response: { '~standard': TemplateListResponseSchema['~standard'] },
})

export const postTemplateRemoveUserTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: { '~standard': TemplateRemoveUserRequestSchema['~standard'] },
  response: { '~standard': TemplateGetResponseSchema['~standard'] },
})

export const postTemplateUpdateFilesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'client_id?': type('string').describe(
        "Client id of the app you're using to update this template.",
      ),
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The new default template email message.'),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The new default template email subject.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
    })['~standard'],
  },
  json: { '~standard': TemplateUpdateFilesRequestSchema['~standard'] },
  response: { '~standard': TemplateUpdateFilesResponseSchema['~standard'] },
})

export const postUnclaimedDraftCreateHandler = defineHandler({
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_email_addresses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]')
        .describe('The email addresses that should be CCed.'),
      'client_id?': type('string').describe(
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'field_options?': SubFieldOptionsSchema,
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      'form_fields_per_document?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'hide_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'show_progress_stepper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
      'signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              email_address: type('string.email').describe('The email address of the signer.'),
              name: type('string').describe('The name of the signer.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order the signer is required to sign in.'),
              ),
            }),
          ).array(),
        )
        .describe('Add Signers to your Unclaimed Draft Signature Request.'),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      type: type("'send_document' | 'request_signature'").describe(
        'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
      ),
      'use_preexisting_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      'use_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
          ),
      ),
    }).describe('')['~standard'],
  },
  json: { '~standard': UnclaimedDraftCreateRequestSchema['~standard'] },
  response: { '~standard': UnclaimedDraftCreateResponseSchema['~standard'] },
})

export const postUnclaimedDraftCreateEmbeddedHandler = defineHandler({
  form: {
    '~standard': type({
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
      'allow_ccs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
        ),
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        ),
      'attachments?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'instructions?': type('string').describe(
                'The instructions for uploading the attachment.',
              ),
              name: type('string').describe('The name of attachment.'),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determines if the attachment must be uploaded.'),
              signer_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                ),
            }),
          ).array(),
        )
        .describe('A list describing the attachments'),
      'cc_email_addresses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]')
        .describe('The email addresses that should be CCed.'),
      client_id: type('string').describe(
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
        ),
      'editor_options?': type({
        'allow_edit_signers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows requesters to edit the list of signers'),
        'allow_edit_documents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows requesters to edit documents, including delete and add'),
      }).describe(
        'This allows the requester to specify editor options when a preparing a document',
      ),
      'field_options?': SubFieldOptionsSchema,
      'force_signer_page?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Provide users the ability to review/edit the signers.'),
      'force_subject_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Provide users the ability to review/edit the subject and message.'),
      'form_field_groups?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubFormFieldGroupSchema).array(),
        )
        .describe(
          'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
        ),
      'form_field_rules?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              id: type('string').describe('Must be unique across all defined rules.'),
              trigger_operator: type('string').describe(
                'Currently only `AND` is supported. Support for `OR` is being worked on.',
              ),
              triggers: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        id: type('string').describe(
                          'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        operator: type("'any' | 'is' | 'match' | 'none' | 'not'").describe(
                          'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                        ),
                        'value?': type('string').describe(
                          '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                        ),
                        'values?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]')
                          .describe(
                            '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                          ),
                      }),
                    ).array(),
                  ).and(type('unknown[] == 1')),
                )
                .describe(
                  'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                ),
              actions: type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'field_id?': type('string').describe(
                          '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
                        ),
                        'group_id?': type('string').describe(
                          '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
                        ),
                        hidden: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                          ),
                        type: "'change-field-visibility' | 'change-group-visibility'",
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                )
                .describe(
                  'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                ),
            }),
          ).array(),
        )
        .describe('Conditional Logic rules for fields defined in `form_fields_per_document`.'),
      'form_fields_per_document?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              document_index: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                ),
              api_id: type('string').describe(
                'An identifier for the field that is unique across all documents in the request.',
              ),
              height: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              'name?': type('string').describe('Display name for the field.'),
              'page?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe(
                    'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                  ),
              ),
              required: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Whether this field is required.'),
              signer: type('string').describe(
                'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
              ),
              type: 'string',
              width: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Size of the field in pixels.'),
              x: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
              y: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('Location coordinates of the field in pixels.'),
            }).describe(
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            ),
          ).array(),
        )
        .describe(
          'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
        ),
      'hide_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
        ),
      'hold_request?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
        ),
      'is_for_embedded_signing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      requester_email_address: type('string.email').describe(
        'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
      ),
      'requesting_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully request a signature.',
      ),
      'show_preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
        ),
      'show_progress_stepper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
      'signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              email_address: type('string.email').describe('The email address of the signer.'),
              name: type('string').describe('The name of the signer.'),
              'order?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The order the signer is required to sign in.'),
              ),
            }),
          ).array(),
        )
        .describe('Add Signers to your Unclaimed Draft Signature Request.'),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'skip_me_now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'type?': type("'send_document' | 'request_signature'").describe(
        'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
      ),
      'use_preexisting_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      'use_text_tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
        ),
      'ignore_text_tags_extraction_errors?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
        ),
      'populate_auto_fill_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        ),
      'expires_at?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        )
          .or('null')
          .describe(
            'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
          ),
      ),
    }).describe('')['~standard'],
  },
  json: { '~standard': UnclaimedDraftCreateEmbeddedRequestSchema['~standard'] },
  response: { '~standard': UnclaimedDraftCreateResponseSchema['~standard'] },
})

export const postUnclaimedDraftCreateEmbeddedWithTemplateHandler = defineHandler({
  form: {
    '~standard': type({
      'allow_decline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allows signers to decline to sign a document if `true`. Defaults to `false`.'),
      'allow_reassign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
        ),
      'ccs?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubCCSchema).array(),
        )
        .describe('Add CC email recipients. Required when a CC role exists for the Template.'),
      client_id: type('string').describe(
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
      ),
      'custom_fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'editor?': type('string').describe(
                "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
              ),
              name: type('string').describe(
                "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
              ),
              'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
                ),
              'value?': type('string').describe(
                'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
              ),
            }).describe(
              'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
            ),
          ).array(),
        )
        .describe(
          'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
        ),
      'editor_options?': type({
        'allow_edit_signers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows requesters to edit the list of signers'),
        'allow_edit_documents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows requesters to edit documents, including delete and add'),
      }).describe(
        'This allows the requester to specify editor options when a preparing a document',
      ),
      'field_options?': SubFieldOptionsSchema,
      'files?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe(
          'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
        ),
      'file_urls?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
        ),
      'force_signer_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Provide users the ability to review/edit the template signer roles.'),
      'force_subject_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Provide users the ability to review/edit the template subject and message.'),
      'hold_request?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
        ),
      'is_for_embedded_signing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
        ),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
        .describe('The custom message in the email that will be sent to the signers.'),
      'metadata?': type({ '[string]': 'unknown' }).describe(
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
      ),
      'preview_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
        ),
      requester_email_address: type('string.email').describe(
        'The email address of the user that should be designated as the requester of this draft.',
      ),
      'requesting_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully request a signature.',
      ),
      'show_preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
        ),
      'show_progress_stepper?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
      'signers?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SubUnclaimedDraftTemplateSignerSchema).array(),
        )
        .describe('Add Signers to your Templated-based Signature Request.'),
      'signing_options?': type({
        default_type: type("'draw' | 'phone' | 'type' | 'upload'").describe(
          'The default type shown (limited to the listed types)',
        ),
        'draw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows drawing the signature'),
        'phone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows using a smartphone to email the signature'),
        'type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows typing the signature'),
        'upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allows uploading the signature'),
        'force_advanced_signature_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Turning on advanced signature details for the signature request'),
      }).describe(
        'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
      ),
      'signing_redirect_url?': type('string').describe(
        'The URL you want signers redirected to after they successfully sign.',
      ),
      'skip_me_now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
        ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The subject in the email that will be sent to the signers.'),
      template_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
        ),
      'test_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The title you want to assign to the SignatureRequest.'),
      'populate_auto_fill_fields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
        ),
      'allow_ccs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
        ),
    })['~standard'],
  },
  json: { '~standard': UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema['~standard'] },
  response: { '~standard': UnclaimedDraftCreateResponseSchema['~standard'] },
})

export const postUnclaimedDraftEditAndResendSignatureRequestIdHandler = defineHandler({
  param: { '~standard': type({ signature_request_id: 'string' })['~standard'] },
  json: { '~standard': UnclaimedDraftEditAndResendRequestSchema['~standard'] },
  response: { '~standard': UnclaimedDraftCreateResponseSchema['~standard'] },
})
