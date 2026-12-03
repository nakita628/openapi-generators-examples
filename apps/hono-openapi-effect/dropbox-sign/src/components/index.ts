import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountApiKeyCreateRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ).annotate({
    description: 'Name for the API key. Must be unique on the account and at most 25 characters.',
  }),
}).annotate({ identifier: 'AccountApiKeyCreateRequest' })

export type AccountApiKeyCreateRequest = Schema.Schema.Type<typeof AccountApiKeyCreateRequestSchema>

export const AccountApiKeyUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({
      description:
        'New name for the API key. Must be unique on the account and at most 25 characters.',
    }),
  ),
  is_primary: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Set to `true` to make this key the account's primary API key. The previous primary key remains on the account and is no longer primary.",
    }),
  ),
}).annotate({ identifier: 'AccountApiKeyUpdateRequest' })

export type AccountApiKeyUpdateRequest = Schema.Schema.Type<typeof AccountApiKeyUpdateRequestSchema>

export const AccountCreateRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used when creating a new account with OAuth authorization.\n\nSee [OAuth 2.0 Authorization](https://app.hellosign.com/api/oauthWalkthrough#OAuthAuthorization)',
    }),
  ),
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address which will be associated with the new Account.' }),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    }),
  ),
}).annotate({ identifier: 'AccountCreateRequest' })

export type AccountCreateRequest = Schema.Schema.Type<typeof AccountCreateRequestSchema>

export const DateFormatSchema = Schema.Literals(['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY/MM/DD'])
  .annotate({
    description:
      'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
  })
  .annotate({ identifier: 'DateFormat' })

export type DateFormat = Schema.Schema.Type<typeof DateFormatSchema>

export const RequiredSignatureTypeSchema = Schema.Literals(['draw', 'phone', 'type', 'upload'])
  .annotate({ description: 'A signature creation method a signer may use.' })
  .annotate({ identifier: 'RequiredSignatureType' })

export type RequiredSignatureType = Schema.Schema.Type<typeof RequiredSignatureTypeSchema>

export const AccountSettingsUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    set: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          company: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Company name associated with this account or team.',
            }),
          ),
          custom_signing_redirect_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }),
          ),
          custom_signing_redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }),
          ),
          custom_tagline: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Company tagline shown with the account or team branding.',
            }),
          ),
          date_format: Schema.optionalKey(
            DateFormatSchema.annotate({
              description:
                'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
            }),
          ),
          is_signature_reminders_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }),
          ),
          request_email_from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }),
          ),
          request_email_signature: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text appended to the end of signature request emails.',
            }),
          ),
          required_signature_types: Schema.optionalKey(
            Schema.Array(RequiredSignatureTypeSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Signature creation methods a signer is allowed to use.' }),
          ),
          should_enable_tamper_proof: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }),
          ),
          should_include_distinct_pdfs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }),
          ),
          should_offer_signer_access_code: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }),
          ),
          should_offer_signer_sms_authentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }),
          ),
          should_remove_document_id: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }),
          ),
          is_notify_on_sign_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to notify the account when someone signs a document it sent.',
            }),
          ),
          is_notify_on_view_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to notify the account when someone opens a document it sent.',
            }),
          ),
          should_autocomplete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether values entered in text fields are saved and suggested for future signature requests.',
            }),
          ),
          should_include_requested_pdfs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to email the account a PDF copy when a signature request it sent is completed.',
            }),
          ),
          should_include_requested_pdfs_for_others: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
            }),
          ),
          should_include_sent_doc_pdfs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to email the account a PDF copy when it sends a document.',
            }),
          ),
          should_include_sent_doc_pdfs_for_others: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
            }),
          ),
          should_send_daily_summary: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to send the account a daily email summarizing outstanding signature requests.',
            }),
          ),
          should_send_embedded_signature_conf_emails: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to notify the account when it signs a document on a third-party site.',
            }),
          ),
          should_send_ordered_sr_email: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to notify all parties when an ordered signature request starts.',
            }),
          ),
          should_send_outbound_conf_emails: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to notify the account when it signs and sends a document.',
            }),
          ),
          template_link_signature_emails_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to notify the account when someone signs a document sent by its team through a template link.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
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
                ].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
            ),
          ),
        )
        .annotate({
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        }),
    ),
    unset: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description:
          'Any setting that can be set can also be unset. Unset clears the stored value so it is inherited. A listed name cannot also be set or locked in the same request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['set', 'unset'].includes(key))),
  )
  .annotate({ identifier: 'AccountSettingsUpdateRequest' })

export type AccountSettingsUpdateRequest = Schema.Schema.Type<
  typeof AccountSettingsUpdateRequestSchema
>

export const AccountUpdateRequestSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The ID of the Account' }),
  ),
  callback_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL that Dropbox Sign should POST events to.' }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    }),
  ),
}).annotate({ identifier: 'AccountUpdateRequest' })

export type AccountUpdateRequest = Schema.Schema.Type<typeof AccountUpdateRequestSchema>

export const AccountVerifyRequestSchema = Schema.Struct({
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'Email address to run the verification for.' }),
}).annotate({ identifier: 'AccountVerifyRequest' })

export type AccountVerifyRequest = Schema.Schema.Type<typeof AccountVerifyRequestSchema>

export const SubOAuthSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The callback URL to be used for OAuth flows. (Required if `oauth[scopes]` is provided)',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'request_signature',
        'basic_account_info',
        'account_access',
        'signature_request_access',
        'template_access',
        'team_access',
        'api_app_access',
        '',
      ]),
    ).annotate({
      description:
        'A list of [OAuth scopes](/api/reference/tag/OAuth) to be granted to the app. (Required if `oauth[callback_url]` is provided).',
    }),
  ),
})
  .annotate({ description: 'OAuth related parameters.' })
  .annotate({ identifier: 'SubOAuth' })

export type SubOAuth = Schema.Schema.Type<typeof SubOAuthSchema>

export const SubOptionsSchema = Schema.Struct({
  can_insert_everywhere: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Determines if signers can use "Insert Everywhere" when signing a document.',
  }),
})
  .annotate({ description: 'Additional options supported by API App.' })
  .annotate({ identifier: 'SubOptions' })

export type SubOptions = Schema.Schema.Type<typeof SubOptionsSchema>

export const SubWhiteLabelingOptionsSchema = Schema.Struct({
  header_background_color: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('#1a1a1a')),
  ),
  legal_version: Schema.Literals(['terms1', 'terms2']).pipe(
    Schema.withDecodingDefault(Effect.succeed('terms1')),
  ),
  link_color: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('#0061FE'))),
  page_background_color: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('#f7f8f9'))),
  primary_button_color: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('#0061FE'))),
  primary_button_color_hover: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('#0061FE')),
  ),
  primary_button_text_color: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('#ffffff')),
  ),
  primary_button_text_color_hover: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('#ffffff')),
  ),
  secondary_button_color: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('#ffffff'))),
  secondary_button_color_hover: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('#ffffff')),
  ),
  secondary_button_text_color: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('#0061FE')),
  ),
  secondary_button_text_color_hover: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('#0061FE')),
  ),
  text_color1: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('#808080'))),
  text_color2: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('#ffffff'))),
  reset_to_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Resets white labeling options to defaults. Only useful when updating an API App.',
    }),
  ),
})
  .annotate({
    description:
      "An array of elements and values serialized to a string, to be used to customize the app's signer page. (Only applies to some API plans)\n\nTake a look at our [white labeling guide](https://developers.hellosign.com/api/reference/premium-branding/) to learn more.",
  })
  .annotate({ identifier: 'SubWhiteLabelingOptions' })

export type SubWhiteLabelingOptions = Schema.Schema.Type<typeof SubWhiteLabelingOptionsSchema>

export const ApiAppCreateRequestSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL at which the ApiApp should receive event callbacks.',
    }),
  ),
  custom_logo_file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
    }),
  ),
  domains: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({ description: 'The domain names the ApiApp will be associated with.' }),
  name: Schema.String.annotate({ description: 'The name you want to assign to the ApiApp.' }),
  oauth: Schema.optionalKey(SubOAuthSchema),
  options: Schema.optionalKey(SubOptionsSchema),
  white_labeling_options: Schema.optionalKey(SubWhiteLabelingOptionsSchema),
}).annotate({ identifier: 'ApiAppCreateRequest' })

export type ApiAppCreateRequest = Schema.Schema.Type<typeof ApiAppCreateRequestSchema>

export const ApiAppUpdateRequestSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL at which the API App should receive event callbacks.',
    }),
  ),
  custom_logo_file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'The domain names the ApiApp will be associated with.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name you want to assign to the ApiApp.' }),
  ),
  oauth: Schema.optionalKey(SubOAuthSchema),
  options: Schema.optionalKey(SubOptionsSchema),
  white_labeling_options: Schema.optionalKey(SubWhiteLabelingOptionsSchema),
}).annotate({ identifier: 'ApiAppUpdateRequest' })

export type ApiAppUpdateRequest = Schema.Schema.Type<typeof ApiAppUpdateRequestSchema>

export const DocumentFieldDetectionRequestSchema = Schema.Struct({
  file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
    }),
  ),
  file_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
    }),
  ),
  detection_mode: Schema.Union([
    Schema.String.check(Schema.isPattern(/^annotations$/)).annotate({
      jsonSchemaExamples: ['annotations'],
    }),
    Schema.String.check(Schema.isPattern(/^text_tags$/)).annotate({
      jsonSchemaExamples: ['text_tags'],
    }),
  ]).annotate({
    description:
      'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
  }),
  page_range: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^(?:all|\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)$/)).annotate({
      description:
        'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
      jsonSchemaExamples: ['0-2,5,7-9'],
    }),
  ),
}).annotate({ identifier: 'DocumentFieldDetectionRequest' })

export type DocumentFieldDetectionRequest = Schema.Schema.Type<
  typeof DocumentFieldDetectionRequestSchema
>

export const SubEditorOptionsSchema = Schema.Struct({
  allow_edit_signers: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Allows requesters to edit the list of signers' }),
  allow_edit_documents: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Allows requesters to edit documents, including delete and add' }),
})
  .annotate({
    description: 'This allows the requester to specify editor options when a preparing a document',
  })
  .annotate({ identifier: 'SubEditorOptions' })

export type SubEditorOptions = Schema.Schema.Type<typeof SubEditorOptionsSchema>

export const SubMergeFieldSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the merge field. Must be unique.' }),
  type: Schema.Literals(['text', 'checkbox']).annotate({ description: 'The type of merge field.' }),
}).annotate({ identifier: 'SubMergeField' })

export type SubMergeField = Schema.Schema.Type<typeof SubMergeFieldSchema>

export const EmbeddedEditUrlRequestSchema = Schema.Struct({
  allow_edit_ccs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'This allows the requester to enable/disable to add or change CC roles when editing the template.',
  }),
  cc_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
    }),
  ),
  editor_options: Schema.optionalKey(SubEditorOptionsSchema),
  force_signer_roles: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Provide users the ability to review/edit the template signer roles.',
  }),
  force_subject_message: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Provide users the ability to review/edit the template subject and message.',
  }),
  merge_fields: Schema.optionalKey(
    Schema.Array(SubMergeFieldSchema).annotate({
      description:
        'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
    }),
  ),
  preview_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
  }),
  show_preview: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'This allows the requester to enable the editor/preview experience.',
  }),
  show_progress_stepper: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  }),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
  }),
}).annotate({ identifier: 'EmbeddedEditUrlRequest' })

export type EmbeddedEditUrlRequest = Schema.Schema.Type<typeof EmbeddedEditUrlRequestSchema>

export const FaxLineAddUserRequestSchema = Schema.Struct({
  number: Schema.String.annotate({ description: 'The Fax Line number' }),
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID',
      jsonSchemaExamples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
    }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address' }),
  ),
}).annotate({ identifier: 'FaxLineAddUserRequest' })

export type FaxLineAddUserRequest = Schema.Schema.Type<typeof FaxLineAddUserRequestSchema>

export const FaxLineAreaCodeGetStateEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'FaxLineAreaCodeGetStateEnum' })

export type FaxLineAreaCodeGetStateEnum = Schema.Schema.Type<
  typeof FaxLineAreaCodeGetStateEnumSchema
>

export const FaxLineAreaCodeGetProvinceEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'FaxLineAreaCodeGetProvinceEnum' })

export type FaxLineAreaCodeGetProvinceEnum = Schema.Schema.Type<
  typeof FaxLineAreaCodeGetProvinceEnumSchema
>

export const FaxLineAreaCodeGetCountryEnumSchema = Schema.Literals(['CA', 'US', 'UK']).annotate({
  identifier: 'FaxLineAreaCodeGetCountryEnum',
})

export type FaxLineAreaCodeGetCountryEnum = Schema.Schema.Type<
  typeof FaxLineAreaCodeGetCountryEnumSchema
>

export const FaxLineCreateRequestSchema = Schema.Struct({
  area_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Area code of the new Fax Line',
  }),
  country: Schema.Literals(['CA', 'US', 'UK']).annotate({
    description: 'Country of the area code',
  }),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the area code' })),
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID of the account that will be assigned this new Fax Line',
      jsonSchemaExamples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
    }),
  ),
}).annotate({ identifier: 'FaxLineCreateRequest' })

export type FaxLineCreateRequest = Schema.Schema.Type<typeof FaxLineCreateRequestSchema>

export const FaxLineDeleteRequestSchema = Schema.Struct({
  number: Schema.String.annotate({ description: 'The Fax Line number' }),
}).annotate({ identifier: 'FaxLineDeleteRequest' })

export type FaxLineDeleteRequest = Schema.Schema.Type<typeof FaxLineDeleteRequestSchema>

export const FaxLineRemoveUserRequestSchema = Schema.Struct({
  number: Schema.String.annotate({ description: 'The Fax Line number' }),
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID of the user to remove access',
      jsonSchemaExamples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
    }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address of the user to remove access' }),
  ),
}).annotate({ identifier: 'FaxLineRemoveUserRequest' })

export type FaxLineRemoveUserRequest = Schema.Schema.Type<typeof FaxLineRemoveUserRequestSchema>

export const FaxSendRequestSchema = Schema.Struct({
  recipient: Schema.String.annotate({
    description: 'Recipient of the fax \nCan be a phone number in E.164 format or email address',
    jsonSchemaExamples: ['recipient@example.com'],
  }),
  sender: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fax Send From Sender (used only with fax number)',
      jsonSchemaExamples: ['sender@example.com'],
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Fax download the file(s) to fax\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'API Test Mode Setting',
  }),
  cover_page_to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fax cover page recipient information',
      jsonSchemaExamples: ['Recipient Name'],
    }),
  ),
  cover_page_from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fax cover page sender information',
      jsonSchemaExamples: ['Sender Name'],
    }),
  ),
  cover_page_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fax Cover Page Message',
      jsonSchemaExamples: ['Please find the attached documents.'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fax Title', jsonSchemaExamples: ['Fax Title'] }),
  ),
}).annotate({ identifier: 'FaxSendRequest' })

export type FaxSendRequest = Schema.Schema.Type<typeof FaxSendRequestSchema>

export const OAuthTokenGenerateRequestSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description: 'The client id of the app requesting authorization.',
  }),
  client_secret: Schema.String.annotate({ description: 'The secret token of your app.' }),
  code: Schema.String.annotate({
    description: 'The code passed to your callback when the user granted access.',
  }),
  grant_type: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('authorization_code')),
  ).annotate({ description: 'When generating a new token use `authorization_code`.' }),
  state: Schema.String.annotate({ description: 'Same as the state you specified earlier.' }),
}).annotate({ identifier: 'OAuthTokenGenerateRequest' })

export type OAuthTokenGenerateRequest = Schema.Schema.Type<typeof OAuthTokenGenerateRequestSchema>

export const OAuthTokenRefreshRequestSchema = Schema.Struct({
  grant_type: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('refresh_token')),
  ).annotate({ description: 'When refreshing an existing token use `refresh_token`.' }),
  refresh_token: Schema.String.annotate({
    description: 'The token provided when you got the expired access token.',
  }),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client ID for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client secret for your API app. Required for new API apps. To enhance security, we recommend making it required for existing apps in your app settings.',
    }),
  ),
}).annotate({ identifier: 'OAuthTokenRefreshRequest' })

export type OAuthTokenRefreshRequest = Schema.Schema.Type<typeof OAuthTokenRefreshRequestSchema>

export const ReportCreateRequestSchema = Schema.Struct({
  end_date: Schema.String.annotate({
    description: 'The (inclusive) end date for the report data in `MM/DD/YYYY` format.',
  }),
  report_type: Schema.Array(
    Schema.Literals(['user_activity', 'document_status', 'sms_activity', 'fax_usage']),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(2))
    .annotate({
      description:
        'The type(s) of the report you are requesting. Allowed values are `user_activity` and `document_status`. User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
    }),
  start_date: Schema.String.annotate({
    description: 'The (inclusive) start date for the report data in `MM/DD/YYYY` format.',
  }),
}).annotate({ identifier: 'ReportCreateRequest' })

export type ReportCreateRequest = Schema.Schema.Type<typeof ReportCreateRequestSchema>

export const SubBulkSignerListCustomFieldSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: "The name of the custom field. Must be the field's `name` or `api_id`.",
  }),
  value: Schema.String.annotate({ description: 'The value of the custom field.' }),
}).annotate({ identifier: 'SubBulkSignerListCustomField' })

export type SubBulkSignerListCustomField = Schema.Schema.Type<
  typeof SubBulkSignerListCustomFieldSchema
>

export const SubSignatureRequestTemplateSignerSchema = Schema.Struct({
  role: Schema.String.annotate({
    description: "Must match an existing role in chosen Template(s). It's case-sensitive.",
  }),
  name: Schema.String.annotate({ description: 'The name of the signer.' }),
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address of the signer.' }),
  pin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description:
        "The 4- to 12-character access code that will secure this signer's signature page.",
    }),
  ),
  sms_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
    }),
  ),
  sms_phone_number_type: Schema.optionalKey(
    Schema.Literals(['authentication', 'delivery']).annotate({
      description:
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
    }),
  ),
}).annotate({ identifier: 'SubSignatureRequestTemplateSigner' })

export type SubSignatureRequestTemplateSigner = Schema.Schema.Type<
  typeof SubSignatureRequestTemplateSignerSchema
>

export const SubBulkSignerListSchema = Schema.Struct({
  custom_fields: Schema.optionalKey(
    Schema.Array(SubBulkSignerListCustomFieldSchema).annotate({
      description: 'An array of custom field values.',
    }),
  ),
  signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestTemplateSignerSchema).annotate({
      description:
        'Add Signers to your Templated-based Signature Request. Allows the requester to specify editor options when a preparing a document.\n\nCurrently only templates with a single role are supported. All signers must have the same `role` value.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
}).annotate({ identifier: 'SubBulkSignerList' })

export type SubBulkSignerList = Schema.Schema.Type<typeof SubBulkSignerListSchema>

export const SubCCSchema = Schema.Struct({
  role: Schema.String.annotate({
    description:
      'Must match an existing CC role in chosen Template(s). Multiple CC recipients cannot share the same CC role.',
  }),
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address of the CC recipient.' }),
}).annotate({ identifier: 'SubCC' })

export type SubCC = Schema.Schema.Type<typeof SubCCSchema>

export const SubCustomFieldSchema = Schema.Struct({
  editor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used to create editable merge fields. When the value matches a role passed in with `signers`, that role can edit the data that was pre-filled to that field. This field is optional, but required when this custom field object is set to `required = true`.\n\n**NOTE:** Editable merge fields are only supported for single signer requests (or the first signer in ordered signature requests). If used when there are multiple signers in an unordered signature request, the editor value is ignored and the field won't be editable.",
    }),
  ),
  name: Schema.String.annotate({
    description:
      "The name of a custom field. When working with pre-filled data, the custom field's name must have a matching merge field name or the field will remain empty on the document during signing.",
  }),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Used to set an editable merge field when working with pre-filled data. When `true`, the custom field must specify a signer role in `editor`.',
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string that resolves (aka "pre-fills") to the merge field on the final document(s) used for signing.',
    }),
  ),
})
  .annotate({
    description:
      'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
  })
  .annotate({ identifier: 'SubCustomField' })

export type SubCustomField = Schema.Schema.Type<typeof SubCustomFieldSchema>

export const SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema = Schema.Struct({
  template_ids: Schema.Array(Schema.String).annotate({
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  signer_file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
    }),
  ),
  signer_list: Schema.optionalKey(
    Schema.Array(SubBulkSignerListSchema).annotate({
      description:
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    }),
  ),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  ccs: Schema.optionalKey(
    Schema.Array(SubCCSchema).annotate({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: Schema.String.annotate({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestBulkCreateEmbeddedWithTemplateRequest' })

export type SignatureRequestBulkCreateEmbeddedWithTemplateRequest = Schema.Schema.Type<
  typeof SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestBulkSendWithTemplateRequestSchema = Schema.Struct({
  template_ids: Schema.Array(Schema.String).annotate({
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  signer_file: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        "`signer_file` is a CSV file defining values and options for signer fields. Required unless a `signer_list` is used, you may not use both. The CSV can have the following columns:\n\n- `name`: the name of the signer filling the role of RoleName\n- `email_address`: email address of the signer filling the role of RoleName\n- `pin`: the 4- to 12-character access code that will secure this signer's signature page (optional)\n- `sms_phone_number`: An E.164 formatted phone number that will receive a code via SMS to access this signer's signature page. (optional)\n\n    By using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n    **NOTE:** Not available in test mode and requires a Standard plan or higher.\n- `*_field`: any column with a _field\" suffix will be treated as a custom field (optional)\n\n    You may only specify field values here, any other options should be set in the custom_fields request parameter.\n\nExample CSV:\n\n```\nname, email_address, pin, company_field\nGeorge, george@example.com, d79a3td, ABC Corp\nMary, mary@example.com, gd9as5b, 123 LLC\n```",
    }),
  ),
  signer_list: Schema.optionalKey(
    Schema.Array(SubBulkSignerListSchema).annotate({
      description:
        '`signer_list` is an array defining values and options for signer fields. Required unless a `signer_file` is used, you may not use both.',
    }),
  ),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  ccs: Schema.optionalKey(
    Schema.Array(SubCCSchema).annotate({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestBulkSendWithTemplateRequest' })

export type SignatureRequestBulkSendWithTemplateRequest = Schema.Schema.Type<
  typeof SignatureRequestBulkSendWithTemplateRequestSchema
>

export const SubSignatureRequestSignerSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the signer.' }),
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address of the signer.' }),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The order the signer is required to sign in.',
    }),
  ),
  pin: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 4, {
        expected: 'a string of at least 4 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description:
        "The 4- to 12-character access code that will secure this signer's signature page.",
    }),
  ),
  sms_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An E.164 formatted phone number.\n\nBy using the feature, you agree you are responsible for obtaining a signer's consent to receive text messages from Dropbox Sign related to this signature request and confirm you have obtained such consent from all signers prior to enabling SMS delivery for this signature request. [Learn more](https://faq.hellosign.com/hc/en-us/articles/15815316468877-Dropbox-Sign-SMS-tools-add-on).\n\n**NOTE:** Not available in test mode and requires a Standard plan or higher.",
    }),
  ),
  sms_phone_number_type: Schema.optionalKey(
    Schema.Literals(['authentication', 'delivery']).annotate({
      description:
        'Specifies the feature used with the `sms_phone_number`. Default `authentication`.\n\nIf `authentication`, signer is sent a verification code via SMS that is required to access the document.\n\nIf `delivery`, a link to complete the signature request is delivered via SMS (_and_ email).',
    }),
  ),
}).annotate({ identifier: 'SubSignatureRequestSigner' })

export type SubSignatureRequestSigner = Schema.Schema.Type<typeof SubSignatureRequestSignerSchema>

export const SubSignatureRequestGroupedSignersSchema = Schema.Struct({
  group: Schema.String.annotate({ description: 'The name of the group.' }),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The order the group is required to sign in. Use this instead of Signer-level `order`.',
    }),
  ),
  signers: Schema.Array(SubSignatureRequestSignerSchema).annotate({
    description:
      'Signers belonging to this Group.\n\n**NOTE:** Only `name`, `email_address`, and `pin` are available to Grouped Signers. We will ignore all other properties, even though they are listed below.',
  }),
}).annotate({ identifier: 'SubSignatureRequestGroupedSigners' })

export type SubSignatureRequestGroupedSigners = Schema.Schema.Type<
  typeof SubSignatureRequestGroupedSignersSchema
>

export const SubAttachmentSchema = Schema.Struct({
  instructions: Schema.optionalKey(
    Schema.String.annotate({ description: 'The instructions for uploading the attachment.' }),
  ),
  name: Schema.String.annotate({ description: 'The name of attachment.' }),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Determines if the attachment must be uploaded.',
  }),
  signer_index: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
  }),
}).annotate({ identifier: 'SubAttachment' })

export type SubAttachment = Schema.Schema.Type<typeof SubAttachmentSchema>

export const SubFieldOptionsSchema = Schema.Struct({
  date_format: Schema.Literals([
    'MM / DD / YYYY',
    'MM - DD - YYYY',
    'DD / MM / YYYY',
    'DD - MM - YYYY',
    'YYYY / MM / DD',
    'YYYY - MM - DD',
  ]).annotate({
    description:
      'Allows requester to specify the date format (see list of allowed [formats](/api/reference/constants/#date-formats))\n\n**NOTE:** Only available for Premium and higher.',
  }),
})
  .annotate({
    description: 'This allows the requester to specify field options for a signature request.',
  })
  .annotate({ identifier: 'SubFieldOptions' })

export type SubFieldOptions = Schema.Schema.Type<typeof SubFieldOptionsSchema>

export const SubFormFieldGroupSchema = Schema.Struct({
  group_id: Schema.String.annotate({
    description:
      'ID of group. Use this to reference a specific group from the `group` value in `form_fields_per_document`.',
  }),
  group_label: Schema.String.annotate({ description: 'Name of the group' }),
  requirement: Schema.String.annotate({
    description:
      'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
  }),
}).annotate({ identifier: 'SubFormFieldGroup' })

export type SubFormFieldGroup = Schema.Schema.Type<typeof SubFormFieldGroupSchema>

export const SubFormFieldRuleTriggerSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
  }),
  operator: Schema.Literals(['any', 'is', 'match', 'none', 'not']).annotate({
    description:
      'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
  }),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
    }),
  ),
}).annotate({ identifier: 'SubFormFieldRuleTrigger' })

export type SubFormFieldRuleTrigger = Schema.Schema.Type<typeof SubFormFieldRuleTriggerSchema>

export const SubFormFieldRuleActionSchema = Schema.Struct({
  field_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**field_id** or **group_id** is required, but not both.\n\nMust reference the `api_id` of an existing field defined within `form_fields_per_document`.\n\nCannot use with `group_id`. Trigger and action fields must belong to the same signer.',
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**group_id** or **field_id** is required, but not both.\n\nMust reference the ID of an existing group defined within `form_field_groups`.\n\nCannot use with `field_id`. Trigger and action fields and groups must belong to the same signer.',
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description: '`true` to hide the target field when rule is satisfied, otherwise `false`.',
  }),
  type: Schema.Literals(['change-field-visibility', 'change-group-visibility']),
}).annotate({ identifier: 'SubFormFieldRuleAction' })

export type SubFormFieldRuleAction = Schema.Schema.Type<typeof SubFormFieldRuleActionSchema>

export const SubFormFieldRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Must be unique across all defined rules.' }),
  trigger_operator: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('AND'))).annotate({
    description: 'Currently only `AND` is supported. Support for `OR` is being worked on.',
  }),
  triggers: Schema.Array(SubFormFieldRuleTriggerSchema)
    .check(Schema.isBetweenLength(1, 1))
    .annotate({
      description:
        'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
    }),
  actions: Schema.Array(SubFormFieldRuleActionSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
    }),
}).annotate({ identifier: 'SubFormFieldRule' })

export type SubFormFieldRule = Schema.Schema.Type<typeof SubFormFieldRuleSchema>

export const SubFormFieldsPerDocumentBaseSchema = Schema.Struct({
  document_index: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
  }),
  api_id: Schema.String.annotate({
    description: 'An identifier for the field that is unique across all documents in the request.',
  }),
  height: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Size of the field in pixels.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Display name for the field.' })),
  page: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
    }),
  ),
  required: Schema.Boolean.annotate({ description: 'Whether this field is required.' }),
  signer: Schema.String.annotate({
    description:
      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
  }),
  type: Schema.String,
  width: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Size of the field in pixels.',
  }),
  x: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Location coordinates of the field in pixels.',
  }),
  y: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Location coordinates of the field in pixels.',
  }),
})
  .annotate({
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  })
  .annotate({ identifier: 'SubFormFieldsPerDocumentBase' })

export type SubFormFieldsPerDocumentBase = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentBaseSchema
>

export const SubSigningOptionsSchema = Schema.Struct({
  default_type: Schema.Literals(['draw', 'phone', 'type', 'upload']).annotate({
    description: 'The default type shown (limited to the listed types)',
  }),
  draw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows drawing the signature',
  }),
  phone: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows using a smartphone to email the signature',
  }),
  type: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows typing the signature',
  }),
  upload: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows uploading the signature',
  }),
  force_advanced_signature_details: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Turning on advanced signature details for the signature request' }),
})
  .annotate({
    description:
      'This allows the requester to specify the types allowed for creating a signature and specify another signing options.\n\n**NOTE:** If `signing_options` are not defined in the request, the allowed types will default to those specified in the account settings.\n\n**NOTE:** If `force_advanced_signature_details` is set, allowed types has to be defined too.',
  })
  .annotate({ identifier: 'SubSigningOptions' })

export type SubSigningOptions = Schema.Schema.Type<typeof SubSigningOptionsSchema>

export const SignatureRequestCreateEmbeddedRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestSignerSchema).annotate({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestGroupedSignersSchema).annotate({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_email_addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: 'The email addresses that should be CCed.' }),
  ),
  client_id: Schema.String.annotate({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.optionalKey(
    Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  use_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
  populate_auto_fill_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestCreateEmbeddedRequest' })

export type SignatureRequestCreateEmbeddedRequest = Schema.Schema.Type<
  typeof SignatureRequestCreateEmbeddedRequestSchema
>

export const SignatureRequestCreateEmbeddedWithTemplateRequestSchema = Schema.Struct({
  template_ids: Schema.Array(Schema.String).annotate({
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  ccs: Schema.optionalKey(
    Schema.Array(SubCCSchema).annotate({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: Schema.String.annotate({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signers: Schema.Array(SubSignatureRequestTemplateSignerSchema).annotate({
    description: 'Add Signers to your Templated-based Signature Request.',
  }),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  populate_auto_fill_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestCreateEmbeddedWithTemplateRequest' })

export type SignatureRequestCreateEmbeddedWithTemplateRequest = Schema.Schema.Type<
  typeof SignatureRequestCreateEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestSignerSchema).annotate({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestGroupedSignersSchema).annotate({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_email_addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: 'The email addresses that should be CCed.' }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.optionalKey(
    Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  }),
  is_eid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  use_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestEditRequest' })

export type SignatureRequestEditRequest = Schema.Schema.Type<
  typeof SignatureRequestEditRequestSchema
>

export const SignatureRequestEditEmbeddedRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestSignerSchema).annotate({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestGroupedSignersSchema).annotate({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_email_addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: 'The email addresses that should be CCed.' }),
  ),
  client_id: Schema.String.annotate({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.optionalKey(
    Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  use_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
  populate_auto_fill_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestEditEmbeddedRequest' })

export type SignatureRequestEditEmbeddedRequest = Schema.Schema.Type<
  typeof SignatureRequestEditEmbeddedRequestSchema
>

export const SignatureRequestEditEmbeddedWithTemplateRequestSchema = Schema.Struct({
  template_ids: Schema.Array(Schema.String).annotate({
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  ccs: Schema.optionalKey(
    Schema.Array(SubCCSchema).annotate({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: Schema.String.annotate({
    description:
      "Client id of the app you're using to create this embedded signature request. Used for security purposes.",
  }),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signers: Schema.Array(SubSignatureRequestTemplateSignerSchema).annotate({
    description: 'Add Signers to your Templated-based Signature Request.',
  }),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  populate_auto_fill_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  }),
}).annotate({ identifier: 'SignatureRequestEditEmbeddedWithTemplateRequest' })

export type SignatureRequestEditEmbeddedWithTemplateRequest = Schema.Schema.Type<
  typeof SignatureRequestEditEmbeddedWithTemplateRequestSchema
>

export const SignatureRequestEditWithTemplateRequestSchema = Schema.Struct({
  template_ids: Schema.Array(Schema.String).annotate({
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  ccs: Schema.optionalKey(
    Schema.Array(SubCCSchema).annotate({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  is_eid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signers: Schema.Array(SubSignatureRequestTemplateSignerSchema).annotate({
    description: 'Add Signers to your Templated-based Signature Request.',
  }),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'SignatureRequestEditWithTemplateRequest' })

export type SignatureRequestEditWithTemplateRequest = Schema.Schema.Type<
  typeof SignatureRequestEditWithTemplateRequestSchema
>

export const SignatureRequestRemindRequestSchema = Schema.Struct({
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address of the signer to send a reminder to.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the signer to send a reminder to. Include if two or more signers share an email address.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestRemindRequest' })

export type SignatureRequestRemindRequest = Schema.Schema.Type<
  typeof SignatureRequestRemindRequestSchema
>

export const SignatureRequestSendRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestSignerSchema).annotate({
      description:
        'Add Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  grouped_signers: Schema.optionalKey(
    Schema.Array(SubSignatureRequestGroupedSignersSchema).annotate({
      description:
        'Add Grouped Signers to your Signature Request.\n\nThis endpoint requires either **signers** or **grouped_signers**, but not both.',
    }),
  ),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_email_addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: 'The email addresses that should be CCed.' }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client id of the API App you want to associate with this request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.optionalKey(
    Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Enables automatic Text Tag removal when set to true.\n\n**NOTE:** Removing text tags this way can cause unwanted clipping. We recommend leaving this setting on `false` and instead hiding your text tags using white text or a similar approach. See the [Text Tags Walkthrough](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) for more information.',
  }),
  is_eid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  use_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document. Defaults to disabled, or `false`.',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestSendRequest' })

export type SignatureRequestSendRequest = Schema.Schema.Type<
  typeof SignatureRequestSendRequestSchema
>

export const SignatureRequestSendWithTemplateRequestSchema = Schema.Struct({
  template_ids: Schema.Array(Schema.String).annotate({
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the template will be used.',
  }),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  ccs: Schema.optionalKey(
    Schema.Array(SubCCSchema).annotate({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client id of the app to associate with the signature request. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  is_eid: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable\n[electronic identification (eID)](https://sign.dropbox.com/features/electronic-id),\nwhich requires the signer to verify their identity with an eID provider to sign a document.<br>\n**NOTE:** You need the eID add-on to use this feature. Please [contact sales](https://sign.dropbox.com/form/contact-sales) for more information. Cannot be used in `test_mode`. Only works on requests with one signer.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signers: Schema.Array(SubSignatureRequestTemplateSignerSchema).annotate({
    description: 'Add Signers to your Templated-based Signature Request.',
  }),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'SignatureRequestSendWithTemplateRequest' })

export type SignatureRequestSendWithTemplateRequest = Schema.Schema.Type<
  typeof SignatureRequestSendWithTemplateRequestSchema
>

export const SignatureRequestUpdateRequestSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The new email address for the recipient.\n\nThis will generate a new `signature_id` value.\n\n**NOTE:** Optional if `name` is provided.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The new name for the recipient.\n\n**NOTE:** Optional if `email_address` is provided.',
    }),
  ),
  signature_id: Schema.String.annotate({ description: 'The signature ID for the recipient.' }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The new time when the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
}).annotate({ identifier: 'SignatureRequestUpdateRequest' })

export type SignatureRequestUpdateRequest = Schema.Schema.Type<
  typeof SignatureRequestUpdateRequestSchema
>

export const DataResidencySchema = Schema.Literals(['us', 'eu', 'au', 'jp', 'uk', 'ca'])
  .annotate({ description: "Region where the team's documents are stored at rest." })
  .annotate({ identifier: 'DataResidency' })

export type DataResidency = Schema.Schema.Type<typeof DataResidencySchema>

export const SubFormFieldsPerDocumentCheckboxSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox'))).annotate({
      description: 'A yes/no checkbox. Use the `SubFormFieldsPerDocumentCheckbox` class.',
    }),
    group: Schema.optionalKey(
      Schema.String.annotate({
        description: 'String referencing group defined in `form_field_groups` parameter.',
      }),
    ),
    is_checked: Schema.Boolean.annotate({
      description: '`true` for checking the checkbox field by default, otherwise `false`.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentCheckbox' })

export type SubFormFieldsPerDocumentCheckbox = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentCheckboxSchema
>

export const SubFormFieldsPerDocumentCheckboxMergeSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox-merge'))).annotate(
      {
        description:
          'A checkbox field that has default value set using pre-filled data. Use the `SubFormFieldsPerDocumentCheckboxMerge` class.',
      },
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentCheckboxMerge' })

export type SubFormFieldsPerDocumentCheckboxMerge = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentCheckboxMergeSchema
>

export const SubFormFieldsPerDocumentDateSignedSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date_signed'))).annotate({
      description: 'A date. Use the `SubFormFieldsPerDocumentDateSigned` class.',
    }),
    font_family: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Font family for the field.' }),
    ),
    font_size: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
      .annotate({
        description:
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentDateSigned' })

export type SubFormFieldsPerDocumentDateSigned = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentDateSignedSchema
>

export const SubFormFieldsPerDocumentDropdownSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dropdown'))).annotate({
      description:
        'An input field for dropdowns. Use the `SubFormFieldsPerDocumentDropdown` class.',
    }),
    options: Schema.Array(Schema.String)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Array of string values representing dropdown values.' }),
    content: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Selected value in `options` array. Value must exist in array.',
      }),
    ),
    font_family: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Font family for the field.' }),
    ),
    font_size: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
      .annotate({
        description:
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentDropdown' })

export type SubFormFieldsPerDocumentDropdown = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentDropdownSchema
>

export const SubFormFieldsPerDocumentHyperlinkSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('hyperlink'))).annotate({
      description: 'A hyperlink field. Use the `SubFormFieldsPerDocumentHyperlink` class.',
    }),
    content: Schema.String.annotate({ description: 'Link Text.' }),
    content_url: Schema.String.annotate({ description: 'Link URL.' }),
    font_family: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Font family for the field.' }),
    ),
    font_size: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
      .annotate({
        description:
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentHyperlink' })

export type SubFormFieldsPerDocumentHyperlink = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentHyperlinkSchema
>

export const SubFormFieldsPerDocumentInitialsSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('initials'))).annotate({
      description: 'An input field for initials. Use the `SubFormFieldsPerDocumentInitials` class.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentInitials' })

export type SubFormFieldsPerDocumentInitials = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentInitialsSchema
>

export const SubFormFieldsPerDocumentRadioSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('radio'))).annotate({
      description: 'An input field for radios. Use the `SubFormFieldsPerDocumentRadio` class.',
    }),
    group: Schema.String.annotate({
      description: 'String referencing group defined in `form_field_groups` parameter.',
    }),
    is_checked: Schema.Boolean.annotate({
      description:
        '`true` for checking the radio field by default, otherwise `false`. Only one radio field per group can be `true`.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentRadio' })

export type SubFormFieldsPerDocumentRadio = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentRadioSchema
>

export const SubFormFieldsPerDocumentSignatureSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('signature'))).annotate({
      description: 'A signature input field. Use the `SubFormFieldsPerDocumentSignature` class.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentSignature' })

export type SubFormFieldsPerDocumentSignature = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentSignatureSchema
>

export const SubFormFieldsPerDocumentTextSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
        description: 'A text input field. Use the `SubFormFieldsPerDocumentText` class.',
      }),
      placeholder: Schema.optionalKey(
        Schema.String.annotate({ description: 'Placeholder value for text field.' }),
      ),
      auto_fill_type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Auto fill type for populating fields automatically. Check out the list of [auto fill types](/api/reference/constants/#auto-fill-types) to learn more about the possible values.',
        }),
      ),
      link_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Link two or more text fields. Enter data into one linked text field, which automatically fill all other linked text fields.',
        }),
      ),
      masked: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Masks entered data. For more information see [Masking sensitive information](https://faq.hellosign.com/hc/en-us/articles/360040742811-Masking-sensitive-information). `true` for masking the data in a text field, otherwise `false`.',
        }),
      ),
      validation_type: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({
          description:
            'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.\n\n**NOTE:** When using `custom_regex` you are required to pass a second parameter `validation_custom_regex` and you can optionally provide `validation_custom_regex_format_label` for the error message the user will see in case of an invalid value.',
        }),
      ),
      validation_custom_regex: Schema.optionalKey(Schema.String),
      validation_custom_regex_format_label: Schema.optionalKey(Schema.String),
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'Content of a `me_now` text field' }),
      ),
      font_family: Schema.optionalKey(
        Schema.Literals([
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
        ]).annotate({ description: 'Font family for the field.' }),
      ),
      font_size: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
        .annotate({
          description:
            'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['options'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentText' })

export type SubFormFieldsPerDocumentText = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentTextSchema
>

export const SubFormFieldsPerDocumentTextMergeSchema = (() => {
  const M0 = SubFormFieldsPerDocumentBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text-merge'))).annotate({
      description:
        'A text field that has default text set using pre-filled data. Use the `SubFormFieldsPerDocumentTextMerge` class.',
    }),
    font_family: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Font family for the field.' }),
    ),
    font_size: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
      .annotate({
        description:
          'The initial px font size for the field contents. Can be any integer value between `7` and `49`.\n\n**NOTE:** Font size may be reduced during processing in order to fit the contents within the dimensions of the field.',
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SubFormFieldsPerDocumentBase`.' })
  .annotate({ identifier: 'SubFormFieldsPerDocumentTextMerge' })

export type SubFormFieldsPerDocumentTextMerge = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentTextMergeSchema
>

export const SubFormFieldsPerDocumentTypeEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'SubFormFieldsPerDocumentTypeEnum' })

export type SubFormFieldsPerDocumentTypeEnum = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentTypeEnumSchema
>

export const SubFormFieldsPerDocumentFontEnumSchema = Schema.Literals([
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
]).annotate({ identifier: 'SubFormFieldsPerDocumentFontEnum' })

export type SubFormFieldsPerDocumentFontEnum = Schema.Schema.Type<
  typeof SubFormFieldsPerDocumentFontEnumSchema
>

export const NotifyCCRecipientEventSchema = Schema.Literals([
  'send',
  'complete',
  'view',
  'decline',
  'delegate',
])
  .annotate({ description: 'An event for which CC recipients can receive notifications.' })
  .annotate({ identifier: 'NotifyCCRecipientEvent' })

export type NotifyCCRecipientEvent = Schema.Schema.Type<typeof NotifyCCRecipientEventSchema>

export const SubUnclaimedDraftSignerSchema = Schema.Struct({
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address of the signer.' }),
  name: Schema.String.annotate({ description: 'The name of the signer.' }),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The order the signer is required to sign in.',
    }),
  ),
}).annotate({ identifier: 'SubUnclaimedDraftSigner' })

export type SubUnclaimedDraftSigner = Schema.Schema.Type<typeof SubUnclaimedDraftSignerSchema>

export const SubUnclaimedDraftTemplateSignerSchema = Schema.Struct({
  role: Schema.String.annotate({
    description: 'Must match an existing role in chosen Template(s).',
  }),
  name: Schema.String.annotate({
    description: 'The name of the signer filling the role of `role`.',
  }),
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address of the signer filling the role of `role`.' }),
}).annotate({ identifier: 'SubUnclaimedDraftTemplateSigner' })

export type SubUnclaimedDraftTemplateSigner = Schema.Schema.Type<
  typeof SubUnclaimedDraftTemplateSignerSchema
>

export const SubTemplateRoleSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The role name of the signer that will be displayed when the template is used to create a signature request.',
    }),
  ),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The order in which this signer role is required to sign.',
    }),
  ),
}).annotate({ identifier: 'SubTemplateRole' })

export type SubTemplateRole = Schema.Schema.Type<typeof SubTemplateRoleSchema>

export const TeamSettingLockSchema = Schema.Literals([
  'organization_admins',
  'team_admins',
  'members',
])
  .annotate({
    description:
      'Who can change a locked team setting. Every property in `lock` accepts these values. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value.',
  })
  .annotate({ identifier: 'TeamSettingLock' })

export type TeamSettingLock = Schema.Schema.Type<typeof TeamSettingLockSchema>

export const TeamAddMemberRequestSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`account_id` or `email_address` is required. If both are provided, the account id prevails.\n\nAccount id of the user to invite to your Team.',
    }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        '`account_id` or `email_address` is required, If both are provided, the account id prevails.\n\nEmail address of the user to invite to your Team.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals(['Member', 'Developer', 'Team Manager', 'Admin']).annotate({
      description:
        'A role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `team_id` is provided.',
    }),
  ),
}).annotate({ identifier: 'TeamAddMemberRequest' })

export type TeamAddMemberRequest = Schema.Schema.Type<typeof TeamAddMemberRequestSchema>

export const TeamCreateRequestSchema = Schema.Struct({
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Untitled Team'))).annotate({
    description: 'The name of your Team.',
  }),
  parent_team_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of an existing team to create this team under. Omit it to create a root team. Creating a subteam requires an organization admin.',
      jsonSchemaExamples: ['4fea99bfcf2b26bfccf6cea3e127fb8bb74d8d9c'],
    }),
  ),
}).annotate({ identifier: 'TeamCreateRequest' })

export type TeamCreateRequest = Schema.Schema.Type<typeof TeamCreateRequestSchema>

export const TeamRemoveMemberRequestSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nAccount id to remove from your Team.',
    }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        '**account_id** or **email_address** is required. If both are provided, the account id prevails.\n\nEmail address of the Account to remove from your Team.',
    }),
  ),
  new_owner_email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The email address of an Account on this Team to receive all documents, templates, and API apps (if applicable) from the removed Account. If not provided, and on an Enterprise plan, this data will remain with the removed Account.\n\n**NOTE:** Only available for Enterprise plans.',
    }),
  ),
  new_team_id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the new Team.' })),
  new_role: Schema.optionalKey(
    Schema.Literals(['Member', 'Developer', 'Team Manager', 'Admin']).annotate({
      description:
        'A new role member will take in a new Team.\n\n**NOTE:** This parameter is used only if `new_team_id` is provided.',
    }),
  ),
}).annotate({ identifier: 'TeamRemoveMemberRequest' })

export type TeamRemoveMemberRequest = Schema.Schema.Type<typeof TeamRemoveMemberRequestSchema>

export const TeamSettingsUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    set: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          company: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Company name associated with this account or team.',
            }),
          ),
          custom_signing_redirect_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }),
          ),
          custom_signing_redirect_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }),
          ),
          custom_tagline: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Company tagline shown with the account or team branding.',
            }),
          ),
          date_format: Schema.optionalKey(
            DateFormatSchema.annotate({
              description:
                'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
            }),
          ),
          is_signature_reminders_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }),
          ),
          request_email_from: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }),
          ),
          request_email_signature: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Text appended to the end of signature request emails.',
            }),
          ),
          required_signature_types: Schema.optionalKey(
            Schema.Array(RequiredSignatureTypeSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Signature creation methods a signer is allowed to use.' }),
          ),
          should_enable_tamper_proof: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }),
          ),
          should_include_distinct_pdfs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }),
          ),
          should_offer_signer_access_code: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }),
          ),
          should_offer_signer_sms_authentication: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }),
          ),
          should_remove_document_id: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }),
          ),
          data_residency: Schema.optionalKey(
            DataResidencySchema.annotate({
              description: "Region where the team's documents are stored at rest.",
            }),
          ),
          allow_team_delete_document_for_everyone: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
            }),
          ),
          allow_team_download_csv: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the sender, in addition to admins, can download document data as a CSV.',
            }),
          ),
          lock_team_template_creation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When enabled, only admins can create and edit templates and template links.',
            }),
          ),
          lock_team_template_gallery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'When enabled, only admins can access and use the template gallery.',
            }),
          ),
          self_sign_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          self_sign_title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          multifactor_auth_app: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
            }),
          ),
          multifactor_auth_sms: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
            }),
          ),
          qualified_esignature_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether qualified electronic signatures are enabled for the team.',
            }),
          ),
          sms_signature_delivery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether signature requests can be delivered by SMS.',
            }),
          ),
          nom151_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether NOM-151 compliance is enabled for the team.',
            }),
          ),
          should_enable_in_person_signing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether in-person signing is enabled for the team.',
            }),
          ),
          everyone_has_signed_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email address notified when everyone has signed.',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: "The team's time zone identifier." }),
          ),
          notify_cc_recipients_setting: Schema.optionalKey(
            Schema.Array(NotifyCCRecipientEventSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Events for which CC recipients receive notifications.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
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
                ].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
            ),
          ),
        )
        .annotate({
          description:
            'Values to store, keyed by setting name. A name in `set` cannot also appear in `unset`.',
        }),
    ),
    lock: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          company: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Company name associated with this account or team.',
            }),
          ),
          custom_signing_redirect_enabled: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
            }),
          ),
          custom_signing_redirect_url: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
            }),
          ),
          custom_tagline: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Company tagline shown with the account or team branding.',
            }),
          ),
          date_format: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
            }),
          ),
          is_signature_reminders_enabled: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
            }),
          ),
          request_email_from: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
            }),
          ),
          request_email_signature: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Text appended to the end of signature request emails.',
            }),
          ),
          required_signature_types: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Signature creation methods a signer is allowed to use.',
            }),
          ),
          should_enable_tamper_proof: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Whether a tamper-proof seal is applied to sent signature requests.',
            }),
          ),
          should_include_distinct_pdfs: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
            }),
          ),
          should_offer_signer_access_code: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether senders can require a custom access code before a signer can open a document.',
            }),
          ),
          should_offer_signer_sms_authentication: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether senders can require a text-message verification code before a signer can open a document.',
            }),
          ),
          should_remove_document_id: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Whether the document ID is removed from all pages of sent documents.',
            }),
          ),
          data_residency: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: "Region where the team's documents are stored at rest.",
            }),
          ),
          allow_team_delete_document_for_everyone: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
            }),
          ),
          allow_team_download_csv: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether the sender, in addition to admins, can download document data as a CSV.',
            }),
          ),
          lock_team_template_creation: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'When enabled, only admins can create and edit templates and template links.',
            }),
          ),
          lock_team_template_gallery: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'When enabled, only admins can access and use the template gallery.',
            }),
          ),
          self_sign_message: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          self_sign_title: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_message: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          signature_request_title: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
            }),
          ),
          multifactor_auth_app: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
            }),
          ),
          multifactor_auth_sms: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description:
                'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
            }),
          ),
          qualified_esignature_enabled: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Whether qualified electronic signatures are enabled for the team.',
            }),
          ),
          sms_signature_delivery: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Whether signature requests can be delivered by SMS.',
            }),
          ),
          nom151_enabled: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Whether NOM-151 compliance is enabled for the team.',
            }),
          ),
          should_enable_in_person_signing: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Whether in-person signing is enabled for the team.',
            }),
          ),
          everyone_has_signed_email: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Email address notified when everyone has signed.',
            }),
          ),
          timezone: Schema.optionalKey(
            TeamSettingLockSchema.annotate({ description: "The team's time zone identifier." }),
          ),
          notify_cc_recipients_setting: Schema.optionalKey(
            TeamSettingLockSchema.annotate({
              description: 'Events for which CC recipients receive notifications.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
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
                ].includes(key) || Schema.is(Schema.toEncoded(TeamSettingLockSchema))(value),
            ),
          ),
        )
        .annotate({
          description:
            'Lock a setting to prevent subteams or accounts from overriding it. A team admin can set a lock on their own team. An organization admin can set a lock on the organization or on a subteam. `organization_admins` prevents subteams and accounts from overriding the value. `team_admins` lets admins of that team and its subteams set their own value. `members` lets each account set its own value. A name in `lock` cannot also appear in `unset`.',
        }),
    ),
    unset: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
      ).annotate({
        description:
          'Any setting that can be set can also be unset. Unset clears the stored value and its lock so both are inherited. A listed name cannot also be set or locked in the same request.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 1),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['set', 'lock', 'unset'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TeamSettingsUpdateRequest' })

export type TeamSettingsUpdateRequest = Schema.Schema.Type<typeof TeamSettingsUpdateRequestSchema>

export const TeamUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of your Team.' })),
}).annotate({ identifier: 'TeamUpdateRequest' })

export type TeamUpdateRequest = Schema.Schema.Type<typeof TeamUpdateRequestSchema>

export const TemplateAddUserRequestSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
    }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
    }),
  ),
  skip_notification: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
  }),
}).annotate({ identifier: 'TemplateAddUserRequest' })

export type TemplateAddUserRequest = Schema.Schema.Type<typeof TemplateAddUserRequestSchema>

export const TemplateCreateRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The CC roles that must be assigned when using the template to send a signature request',
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
    }),
  ),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  }),
  merge_fields: Schema.optionalKey(
    Schema.Array(SubMergeFieldSchema).annotate({
      description:
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({ description: 'The default template email message.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  signer_roles: Schema.Array(SubTemplateRoleSchema).annotate({
    description:
      'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
  }),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The template title (alias).' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  use_preexisting_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
}).annotate({ identifier: 'TemplateCreateRequest' })

export type TemplateCreateRequest = Schema.Schema.Type<typeof TemplateCreateRequestSchema>

export const TemplateCreateEmbeddedDraftRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  allow_ccs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
  }),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_roles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The CC roles that must be assigned when using the template to send a signature request',
    }),
  ),
  client_id: Schema.String.annotate({
    description:
      "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
  }),
  editor_options: Schema.optionalKey(SubEditorOptionsSchema),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  force_signer_roles: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Provide users the ability to review/edit the template signer roles.',
  }),
  force_subject_message: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Provide users the ability to review/edit the template subject and message.',
  }),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.optionalKey(
    Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  merge_fields: Schema.optionalKey(
    Schema.Array(SubMergeFieldSchema).annotate({
      description:
        'Add merge fields to the template. Merge fields are placed by the user creating the template and used to pre-fill data by passing values into signature requests with the `custom_fields` parameter.\nIf the signature request using that template *does not* pass a value into a merge field, then an empty field remains in the document.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({ description: 'The default template email message.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  show_preview: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
  }),
  show_progress_stepper: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  }),
  signer_roles: Schema.optionalKey(
    Schema.Array(SubTemplateRoleSchema).annotate({
      description:
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    }),
  ),
  skip_me_now: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
  }),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The template title (alias).' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title you want to assign to the SignatureRequest.',
    }),
  ),
  use_preexisting_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
}).annotate({ identifier: 'TemplateCreateEmbeddedDraftRequest' })

export type TemplateCreateEmbeddedDraftRequest = Schema.Schema.Type<
  typeof TemplateCreateEmbeddedDraftRequestSchema
>

export const TemplateRemoveUserRequestSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
    }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
    }),
  ),
}).annotate({ identifier: 'TemplateRemoveUserRequest' })

export type TemplateRemoveUserRequest = Schema.Schema.Type<typeof TemplateRemoveUserRequestSchema>

export const TemplateUpdateFilesRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Client id of the app you're using to update this template.",
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({ description: 'The new default template email message.' }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The new default template email subject.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  }),
}).annotate({ identifier: 'TemplateUpdateFilesRequest' })

export type TemplateUpdateFilesRequest = Schema.Schema.Type<typeof TemplateUpdateFilesRequestSchema>

export const UnclaimedDraftCreateRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_email_addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: 'The email addresses that should be CCed.' }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.optionalKey(
    Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  show_progress_stepper: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  }),
  signers: Schema.optionalKey(
    Schema.Array(SubUnclaimedDraftSignerSchema).annotate({
      description: 'Add Signers to your Unclaimed Draft Signature Request.',
    }),
  ),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  type: Schema.Literals(['send_document', 'request_signature']).annotate({
    description:
      'The type of unclaimed draft to create. Use `send_document` to create a claimable file, and `request_signature` for a claimable signature request. If the type is `request_signature` then signers name and email_address are not optional.',
  }),
  use_preexisting_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  }),
  use_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UnclaimedDraftCreateRequest' })

export type UnclaimedDraftCreateRequest = Schema.Schema.Type<
  typeof UnclaimedDraftCreateRequestSchema
>

export const UnclaimedDraftCreateEmbeddedRequestSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
    }),
  ),
  allow_ccs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
  }),
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  }),
  attachments: Schema.optionalKey(
    Schema.Array(SubAttachmentSchema).annotate({
      description: 'A list describing the attachments',
    }),
  ),
  cc_email_addresses: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: 'The email addresses that should be CCed.' }),
  ),
  client_id: Schema.String.annotate({
    description:
      'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  }),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'When used together with merge fields, `custom_fields` allows users to add pre-filled data to their signature requests.\n\nPre-filled data can be used with "send-once" signature requests by adding merge fields with `form_fields_per_document` or [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) while passing values back with `custom_fields` together in one API call.\n\nFor using pre-filled on repeatable signature requests, merge fields are added to templates in the Dropbox Sign UI or by calling [/template/create_embedded_draft](/api/reference/operation/templateCreateEmbeddedDraft) and then passing `custom_fields` on subsequent signature requests referencing that template.',
    }),
  ),
  editor_options: Schema.optionalKey(SubEditorOptionsSchema),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  force_signer_page: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Provide users the ability to review/edit the signers.' }),
  force_subject_message: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Provide users the ability to review/edit the subject and message.' }),
  form_field_groups: Schema.optionalKey(
    Schema.Array(SubFormFieldGroupSchema).annotate({
      description:
        'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
    }),
  ),
  form_field_rules: Schema.optionalKey(
    Schema.Array(SubFormFieldRuleSchema).annotate({
      description: 'Conditional Logic rules for fields defined in `form_fields_per_document`.',
    }),
  ),
  form_fields_per_document: Schema.optionalKey(
    Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
      description:
        'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
    }),
  ),
  hide_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Send with a value of `true` if you wish to enable automatic Text Tag removal. Defaults to `false`. When using Text Tags it is preferred that you set this to `false` and hide your tags with white text or something similar because the automatic removal system can cause unwanted clipping. See the [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) walkthrough for more details.',
  }),
  hold_request: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'The request from this draft will not automatically send to signers post-claim if set to `true`. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
  }),
  is_for_embedded_signing: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  requester_email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      'The email address of the user that should be designated as the requester of this draft, if the draft type is `request_signature`.',
  }),
  requesting_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL you want signers redirected to after they successfully request a signature.',
    }),
  ),
  show_preview: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
    }),
  ),
  show_progress_stepper: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  }),
  signers: Schema.optionalKey(
    Schema.Array(SubUnclaimedDraftSignerSchema).annotate({
      description: 'Add Signers to your Unclaimed Draft Signature Request.',
    }),
  ),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  skip_me_now: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
  }),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  type: Schema.Literals(['send_document', 'request_signature'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('request_signature')))
    .annotate({
      description:
        'The type of the draft. By default this is `request_signature`, but you can set it to `send_document` if you want to self sign a document and download it.',
    }),
  use_preexisting_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  }),
  use_text_tags: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Set `use_text_tags` to `true` to enable [Text Tags](https://app.hellosign.com/api/textTagsWalkthrough#TextTagIntro) parsing in your document (defaults to disabled, or `false`). Alternatively, if your PDF contains pre-defined fields, enable the detection of these fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`). Currently we only support use of either `use_text_tags` or `use_preexisting_fields` parameter, not both.',
  }),
  ignore_text_tags_extraction_errors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
  }),
  populate_auto_fill_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  }),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the signature request will expire. Unsigned signatures will be moved to the expired status, and no longer signable. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.\n\n**NOTE:** This does not correspond to the **expires_at** returned in the response.',
    }),
  ),
})
  .annotate({ description: '' })
  .annotate({ identifier: 'UnclaimedDraftCreateEmbeddedRequest' })

export type UnclaimedDraftCreateEmbeddedRequest = Schema.Schema.Type<
  typeof UnclaimedDraftCreateEmbeddedRequestSchema
>

export const UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema = Schema.Struct({
  allow_decline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allows signers to decline to sign a document if `true`. Defaults to `false`.',
  }),
  allow_reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
  }),
  ccs: Schema.optionalKey(
    Schema.Array(SubCCSchema).annotate({
      description: 'Add CC email recipients. Required when a CC role exists for the Template.',
    }),
  ),
  client_id: Schema.String.annotate({
    description:
      'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  }),
  custom_fields: Schema.optionalKey(
    Schema.Array(SubCustomFieldSchema).annotate({
      description:
        'An array defining values and options for custom fields. Required when a custom field exists in the Template.',
    }),
  ),
  editor_options: Schema.optionalKey(SubEditorOptionsSchema),
  field_options: Schema.optionalKey(SubFieldOptionsSchema),
  files: Schema.optionalKey(
    Schema.Array(Schema.instanceOf(File)).annotate({
      description:
        'Use `files[]` to append additional files to the signature request being created from the template. Dropbox Sign will parse the files for [text tags](https://app.hellosign.com/api/textTagsWalkthrough) and append it to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
    }),
  ),
  file_urls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use file_urls[] to append additional files to the signature request being created from the template. Dropbox Sign will download the file, then parse it for [text tags](https://app.hellosign.com/api/textTagsWalkthrough), and append to the signature request. Text tags for signers not on the template(s) will be ignored.\n\n**files** or **file_urls[]** is required, but not both.',
    }),
  ),
  force_signer_roles: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Provide users the ability to review/edit the template signer roles.',
  }),
  force_subject_message: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Provide users the ability to review/edit the template subject and message.',
  }),
  hold_request: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'The request from this draft will not automatically send to signers post-claim if set to 1. Requester must [release](/api/reference/operation/signatureRequestReleaseHold/) the request from hold when ready to send. Defaults to `false`.',
  }),
  is_for_embedded_signing: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'The request created from this draft will also be signable in embedded mode if set to `true`. Defaults to `false`.',
  }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description: 'The custom message in the email that will be sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "Key-value data that should be attached to the signature request. This metadata is included in all API responses and events involving the signature request. For example, use the metadata field to store a signer's order number for look up when receiving events for the signature request.\n\nEach request can include up to 10 metadata keys (or 50 nested metadata keys), with key names up to 40 characters long and values up to 1000 characters long.",
    }),
  ),
  preview_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n- `preview_only=true`: Allows requesters to enable the preview only experience.\n- `preview_only=false`: Allows requesters to disable the preview only experience.\n\n**NOTE:** This parameter overwrites `show_preview=1` (if set).",
  }),
  requester_email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({
    description:
      'The email address of the user that should be designated as the requester of this draft.',
  }),
  requesting_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL you want signers redirected to after they successfully request a signature.',
    }),
  ),
  show_preview: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
  }),
  show_progress_stepper: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  }),
  signers: Schema.optionalKey(
    Schema.Array(SubUnclaimedDraftTemplateSignerSchema).annotate({
      description: 'Add Signers to your Templated-based Signature Request.',
    }),
  ),
  signing_options: Schema.optionalKey(SubSigningOptionsSchema),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  skip_me_now: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Disables the "Me (Now)" option for the person preparing the document. Does not work with type `send_document`. Defaults to `false`.',
  }),
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The subject in the email that will be sent to the signers.' }),
  ),
  template_ids: Schema.Array(Schema.String).annotate({
    description:
      'Use `template_ids` to create a SignatureRequest from one or more templates, in the order in which the templates will be used.',
  }),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The title you want to assign to the SignatureRequest.' }),
  ),
  populate_auto_fill_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
  }),
  allow_ccs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
  }),
}).annotate({ identifier: 'UnclaimedDraftCreateEmbeddedWithTemplateRequest' })

export type UnclaimedDraftCreateEmbeddedWithTemplateRequest = Schema.Schema.Type<
  typeof UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema
>

export const UnclaimedDraftEditAndResendRequestSchema = Schema.Struct({
  client_id: Schema.String.annotate({
    description:
      'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
  }),
  editor_options: Schema.optionalKey(SubEditorOptionsSchema),
  is_for_embedded_signing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The request created from this draft will also be signable in embedded mode if set to `true`.',
    }),
  ),
  requester_email_address: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description:
        "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
    }),
  ),
  requesting_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL you want signers redirected to after they successfully request a signature.',
    }),
  ),
  show_progress_stepper: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
  }),
  signing_redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
  }),
}).annotate({ identifier: 'UnclaimedDraftEditAndResendRequest' })

export type UnclaimedDraftEditAndResendRequest = Schema.Schema.Type<
  typeof UnclaimedDraftEditAndResendRequestSchema
>

export const AccountApiKeyResponseSchema = Schema.Struct({
  api_key_id: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]{40}$/),
    Schema.makeFilter((input) => [...input].length === 40, {
      expected: 'a string of 40 characters',
    }),
  ).annotate({ description: 'The ID of the API key.' }),
  account_id: Schema.String.annotate({
    description: 'The ID of the account that owns the API key.',
  }),
  name: Schema.String.annotate({ description: 'The name of the API key.' }),
  secret: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 64, {
      expected: 'a string of 64 characters',
    }),
  ).annotate({
    description: 'The API key secret. Returned only when the key is created.',
    readOnly: true,
  }),
  is_primary: Schema.Boolean.annotate({
    description: "Whether this is the account's primary API key.",
  }),
  last_used_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
    }),
  ),
  created_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'When the API key was created, as a Unix timestamp.',
  }),
  updated_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'When the API key was last updated, as a Unix timestamp.',
  }),
}).annotate({ identifier: 'AccountApiKeyResponse' })

export type AccountApiKeyResponse = Schema.Schema.Type<typeof AccountApiKeyResponseSchema>

export const WarningResponseSchema = Schema.Struct({
  warning_msg: Schema.String.annotate({ description: 'Warning message' }),
  warning_name: Schema.String.annotate({ description: 'Warning name' }),
})
  .annotate({ description: 'A list of warnings.' })
  .annotate({ identifier: 'WarningResponse' })

export type WarningResponse = Schema.Schema.Type<typeof WarningResponseSchema>

export const AccountApiKeyCreateResponseSchema = Schema.Struct({
  api_key: AccountApiKeyResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'AccountApiKeyCreateResponse' })

export type AccountApiKeyCreateResponse = Schema.Schema.Type<
  typeof AccountApiKeyCreateResponseSchema
>

export const AccountApiKeySummaryResponseSchema = Schema.Struct({
  api_key_id: Schema.String.check(
    Schema.isPattern(/^[0-9a-fA-F]{40}$/),
    Schema.makeFilter((input) => [...input].length === 40, {
      expected: 'a string of 40 characters',
    }),
  ).annotate({ description: 'The ID of the API key.' }),
  account_id: Schema.String.annotate({
    description: 'The ID of the account that owns the API key.',
  }),
  name: Schema.NullOr(Schema.String).annotate({ description: 'The name of the API key.' }),
  is_primary: Schema.Boolean.annotate({
    description: "Whether this is the account's primary API key.",
  }),
  last_used_at: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'When the API key was last used, as a Unix timestamp. `null` if the key has not been used.',
  }),
  created_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'When the API key was created, as a Unix timestamp.',
  }),
  updated_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'When the API key was last updated, as a Unix timestamp.',
  }),
}).annotate({ identifier: 'AccountApiKeySummaryResponse' })

export type AccountApiKeySummaryResponse = Schema.Schema.Type<
  typeof AccountApiKeySummaryResponseSchema
>

export const AccountApiKeyGetResponseSchema = Schema.Struct({
  api_key: AccountApiKeySummaryResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'AccountApiKeyGetResponse' })

export type AccountApiKeyGetResponse = Schema.Schema.Type<typeof AccountApiKeyGetResponseSchema>

export const AccountApiKeyListResponseSchema = Schema.Struct({
  api_keys: Schema.Array(AccountApiKeySummaryResponseSchema).annotate({
    description: 'The API keys on the account.',
  }),
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'AccountApiKeyListResponse' })

export type AccountApiKeyListResponse = Schema.Schema.Type<typeof AccountApiKeyListResponseSchema>

export const AccountResponseQuotasSchema = Schema.Struct({
  api_signature_requests_left: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'API signature requests remaining.',
    }),
  ),
  documents_left: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Signature requests remaining.',
    }),
  ),
  templates_total: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Total API templates allowed.',
    }),
  ),
  templates_left: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'API templates remaining.',
    }),
  ),
  sms_verifications_left: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'SMS verifications remaining.',
    }),
  ),
  num_fax_pages_left: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of fax pages left',
    }),
  ),
})
  .annotate({ description: 'Details concerning remaining monthly quotas.' })
  .annotate({ identifier: 'AccountResponseQuotas' })

export type AccountResponseQuotas = Schema.Schema.Type<typeof AccountResponseQuotasSchema>

export const AccountResponseUsageSchema = Schema.Struct({
  fax_pages_sent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of fax pages sent',
    }),
  ),
})
  .annotate({ description: 'Details concerning monthly usage' })
  .annotate({ identifier: 'AccountResponseUsage' })

export type AccountResponseUsage = Schema.Schema.Type<typeof AccountResponseUsageSchema>

export const AccountResponseSettingsSchema = Schema.Struct({
  signer_access_codes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns `true` if _Custom access codes_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
    }),
  ),
  sms_delivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns `true` if _Text message_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
    }),
  ),
  sms_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns `true` if _Signer authentication_ is enabled in Admin Console. [Read more](https://developers.hellosign.com/docs/sms-tools/walkthrough).',
    }),
  ),
})
  .annotate({ description: 'Subset of configured settings' })
  .annotate({ identifier: 'AccountResponseSettings' })

export type AccountResponseSettings = Schema.Schema.Type<typeof AccountResponseSettingsSchema>

export const AccountResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the Account' })),
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address associated with the Account.' }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns `true` if the user has been locked out of their account by a team admin.',
    }),
  ),
  is_paid_hs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns `true` if the user has a paid Dropbox Sign account.',
    }),
  ),
  is_paid_hf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns `true` if the user has a paid HelloFax account.',
    }),
  ),
  quotas: Schema.optionalKey(AccountResponseQuotasSchema),
  callback_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The URL that Dropbox Sign events will `POST` to.',
    }),
  ),
  role_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The membership role for the team.' }),
  ),
  team_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The id of the team account belongs to.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The locale used in this Account. Check out the list of [supported locales](/api/reference/constants/#supported-locales) to learn more about the possible values.',
    }),
  ),
  usage: Schema.optionalKey(AccountResponseUsageSchema),
  settings: Schema.optionalKey(AccountResponseSettingsSchema),
}).annotate({ identifier: 'AccountResponse' })

export type AccountResponse = Schema.Schema.Type<typeof AccountResponseSchema>

export const OAuthTokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  token_type: Schema.optionalKey(Schema.String),
  refresh_token: Schema.optionalKey(Schema.String),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of seconds until the `access_token` expires. Uses epoch time.',
    }),
  ),
  state: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'OAuthTokenResponse' })

export type OAuthTokenResponse = Schema.Schema.Type<typeof OAuthTokenResponseSchema>

export const AccountCreateResponseSchema = Schema.Struct({
  account: AccountResponseSchema,
  oauth_data: Schema.optionalKey(OAuthTokenResponseSchema),
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'AccountCreateResponse' })

export type AccountCreateResponse = Schema.Schema.Type<typeof AccountCreateResponseSchema>

export const AccountGetResponseSchema = Schema.Struct({
  account: AccountResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'AccountGetResponse' })

export type AccountGetResponse = Schema.Schema.Type<typeof AccountGetResponseSchema>

export const SettingLockResponseSchema = Schema.Struct({
  mode: TeamSettingLockSchema,
  source: Schema.Literals(['team', 'parent_team', 'default']),
}).annotate({ identifier: 'SettingLockResponse' })

export type SettingLockResponse = Schema.Schema.Type<typeof SettingLockResponseSchema>

export const SettingResponseSchema = Schema.Struct({
  value: Schema.NullOr(Schema.Unknown).annotate({
    description: 'Current value of the setting. Null when the setting has no value.',
  }),
  is_inherited: Schema.Boolean,
  source: Schema.Literals(['account', 'team', 'parent_team', 'default']),
  type: Schema.Literals(['boolean', 'integer', 'string', 'array']),
  writable: Schema.Boolean,
  lock: SettingLockResponseSchema,
}).annotate({ identifier: 'SettingResponse' })

export type SettingResponse = Schema.Schema.Type<typeof SettingResponseSchema>

export const AccountSettingsResponseSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    company: SettingResponseSchema.annotate({
      description: 'Company name associated with this account or team.',
    }),
    custom_signing_redirect_enabled: SettingResponseSchema.annotate({
      description:
        'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
    }),
    custom_signing_redirect_url: SettingResponseSchema.annotate({
      description:
        'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
    }),
    custom_tagline: SettingResponseSchema.annotate({
      description: 'Company tagline shown with the account or team branding.',
    }),
    date_format: SettingResponseSchema.annotate({
      description:
        'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
    }),
    is_signature_reminders_enabled: SettingResponseSchema.annotate({
      description:
        'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
    }),
    request_email_from: SettingResponseSchema.annotate({
      description:
        "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
    }),
    request_email_signature: SettingResponseSchema.annotate({
      description: 'Text appended to the end of signature request emails.',
    }),
    required_signature_types: SettingResponseSchema.annotate({
      description: 'Signature creation methods a signer is allowed to use.',
    }),
    should_enable_tamper_proof: SettingResponseSchema.annotate({
      description: 'Whether a tamper-proof seal is applied to sent signature requests.',
    }),
    should_include_distinct_pdfs: SettingResponseSchema.annotate({
      description:
        'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
    }),
    should_offer_signer_access_code: SettingResponseSchema.annotate({
      description:
        'Whether senders can require a custom access code before a signer can open a document.',
    }),
    should_offer_signer_sms_authentication: SettingResponseSchema.annotate({
      description:
        'Whether senders can require a text-message verification code before a signer can open a document.',
    }),
    should_remove_document_id: SettingResponseSchema.annotate({
      description: 'Whether the document ID is removed from all pages of sent documents.',
    }),
    is_notify_on_sign_enabled: SettingResponseSchema.annotate({
      description: 'Whether to notify the account when someone signs a document it sent.',
    }),
    is_notify_on_view_enabled: SettingResponseSchema.annotate({
      description: 'Whether to notify the account when someone opens a document it sent.',
    }),
    should_autocomplete: SettingResponseSchema.annotate({
      description:
        'Whether values entered in text fields are saved and suggested for future signature requests.',
    }),
    should_include_requested_pdfs: SettingResponseSchema.annotate({
      description:
        'Whether to email the account a PDF copy when a signature request it sent is completed.',
    }),
    should_include_requested_pdfs_for_others: SettingResponseSchema.annotate({
      description:
        'Whether to email a PDF copy to the other signers and CC recipients when a signature request is completed.',
    }),
    should_include_sent_doc_pdfs: SettingResponseSchema.annotate({
      description: 'Whether to email the account a PDF copy when it sends a document.',
    }),
    should_include_sent_doc_pdfs_for_others: SettingResponseSchema.annotate({
      description:
        'Whether to email recipients a PDF copy, instead of only a link, when the account sends a document.',
    }),
    should_send_daily_summary: SettingResponseSchema.annotate({
      description:
        'Whether to send the account a daily email summarizing outstanding signature requests.',
    }),
    should_send_embedded_signature_conf_emails: SettingResponseSchema.annotate({
      description: 'Whether to notify the account when it signs a document on a third-party site.',
    }),
    should_send_ordered_sr_email: SettingResponseSchema.annotate({
      description: 'Whether to notify all parties when an ordered signature request starts.',
    }),
    should_send_outbound_conf_emails: SettingResponseSchema.annotate({
      description: 'Whether to notify the account when it signs and sends a document.',
    }),
    template_link_signature_emails_enabled: SettingResponseSchema.annotate({
      description:
        'Whether to notify the account when someone signs a document sent by its team through a template link.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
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
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AccountSettingsResponseSettings' })

export type AccountSettingsResponseSettings = Schema.Schema.Type<
  typeof AccountSettingsResponseSettingsSchema
>

export const AccountSettingsResponseSchema = Schema.Struct({
  account_id: Schema.String,
  settings: AccountSettingsResponseSettingsSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'AccountSettingsResponse' })

export type AccountSettingsResponse = Schema.Schema.Type<typeof AccountSettingsResponseSchema>

export const AccountVerifyResponseAccountSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address associated with the Account.' }),
  ),
}).annotate({ identifier: 'AccountVerifyResponseAccount' })

export type AccountVerifyResponseAccount = Schema.Schema.Type<
  typeof AccountVerifyResponseAccountSchema
>

export const AccountVerifyResponseSchema = Schema.Struct({
  account: Schema.optionalKey(AccountVerifyResponseAccountSchema),
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'AccountVerifyResponse' })

export type AccountVerifyResponse = Schema.Schema.Type<typeof AccountVerifyResponseSchema>

export const ApiAppResponseOAuthSchema = Schema.NullOr(
  Schema.Struct({
    callback_url: Schema.optionalKey(
      Schema.String.annotate({ description: "The app's OAuth callback URL." }),
    ),
    secret: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The app's OAuth secret, or null if the app does not belong to user.",
      }),
    ),
    scopes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Array of OAuth scopes used by the app.',
      }),
    ),
    charges_users: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean indicating whether the app owner or the account granting permission is billed for OAuth requests.',
      }),
    ),
  }),
)
  .annotate({
    description:
      "An object describing the app's OAuth properties, or null if OAuth is not configured for the app.",
  })
  .annotate({ identifier: 'ApiAppResponseOAuth' })

export type ApiAppResponseOAuth = Schema.Schema.Type<typeof ApiAppResponseOAuthSchema>

export const ApiAppResponseOptionsSchema = Schema.NullOr(
  Schema.Struct({
    can_insert_everywhere: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean denoting if signers can "Insert Everywhere" in one click while signing a document',
      }),
    ),
  }),
)
  .annotate({ description: 'An object with options that override account settings.' })
  .annotate({ identifier: 'ApiAppResponseOptions' })

export type ApiAppResponseOptions = Schema.Schema.Type<typeof ApiAppResponseOptionsSchema>

export const ApiAppResponseOwnerAccountSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.annotate({ description: "The owner account's ID" })),
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: "The owner account's email address" }),
  ),
})
  .annotate({ description: "An object describing the app's owner" })
  .annotate({ identifier: 'ApiAppResponseOwnerAccount' })

export type ApiAppResponseOwnerAccount = Schema.Schema.Type<typeof ApiAppResponseOwnerAccountSchema>

export const ApiAppResponseWhiteLabelingOptionsSchema = Schema.NullOr(
  Schema.Struct({
    header_background_color: Schema.optionalKey(Schema.String),
    legal_version: Schema.optionalKey(Schema.String),
    link_color: Schema.optionalKey(Schema.String),
    page_background_color: Schema.optionalKey(Schema.String),
    primary_button_color: Schema.optionalKey(Schema.String),
    primary_button_color_hover: Schema.optionalKey(Schema.String),
    primary_button_text_color: Schema.optionalKey(Schema.String),
    primary_button_text_color_hover: Schema.optionalKey(Schema.String),
    secondary_button_color: Schema.optionalKey(Schema.String),
    secondary_button_color_hover: Schema.optionalKey(Schema.String),
    secondary_button_text_color: Schema.optionalKey(Schema.String),
    secondary_button_text_color_hover: Schema.optionalKey(Schema.String),
    text_color1: Schema.optionalKey(Schema.String),
    text_color2: Schema.optionalKey(Schema.String),
  }),
)
  .annotate({ description: "An object with options to customize the app's signer page" })
  .annotate({ identifier: 'ApiAppResponseWhiteLabelingOptions' })

export type ApiAppResponseWhiteLabelingOptions = Schema.Schema.Type<
  typeof ApiAppResponseWhiteLabelingOptionsSchema
>

export const ApiAppResponseSchema = Schema.Struct({
  callback_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The app's callback URL (for events)" }),
  ),
  client_id: Schema.optionalKey(Schema.String.annotate({ description: "The app's client id" })),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time that the app was created',
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The domain name(s) associated with the app',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the app' })),
  is_approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean to indicate if the app has been approved' }),
  ),
  oauth: Schema.optionalKey(ApiAppResponseOAuthSchema),
  options: Schema.optionalKey(ApiAppResponseOptionsSchema),
  owner_account: Schema.optionalKey(ApiAppResponseOwnerAccountSchema),
  white_labeling_options: Schema.optionalKey(ApiAppResponseWhiteLabelingOptionsSchema),
})
  .annotate({ description: 'Contains information about an API App.' })
  .annotate({ identifier: 'ApiAppResponse' })

export type ApiAppResponse = Schema.Schema.Type<typeof ApiAppResponseSchema>

export const ApiAppGetResponseSchema = Schema.Struct({
  api_app: ApiAppResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'ApiAppGetResponse' })

export type ApiAppGetResponse = Schema.Schema.Type<typeof ApiAppGetResponseSchema>

export const ListInfoResponseSchema = Schema.Struct({
  num_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages available.',
    }),
  ),
  num_results: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Total number of objects available.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of the page being returned.',
    }),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Objects returned per page.' }),
  ),
})
  .annotate({ description: 'Contains pagination information about the data returned.' })
  .annotate({ identifier: 'ListInfoResponse' })

export type ListInfoResponse = Schema.Schema.Type<typeof ListInfoResponseSchema>

export const ApiAppListResponseSchema = Schema.Struct({
  api_apps: Schema.Array(ApiAppResponseSchema).annotate({
    description: 'Contains information about API Apps.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'ApiAppListResponse' })

export type ApiAppListResponse = Schema.Schema.Type<typeof ApiAppListResponseSchema>

export const BulkSendJobResponseSchema = Schema.Struct({
  bulk_send_job_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The id of the BulkSendJob.' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total amount of Signature Requests queued for sending.',
    }),
  ),
  is_creator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if you are the owner of this BulkSendJob, false if it's been shared with you by a team member.",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time that the BulkSendJob was created.',
    }),
  ),
})
  .annotate({
    description:
      'Contains information about the BulkSendJob such as when it was created and how many signature requests are queued.',
  })
  .annotate({ identifier: 'BulkSendJobResponse' })

export type BulkSendJobResponse = Schema.Schema.Type<typeof BulkSendJobResponseSchema>

export const SignatureRequestResponseCustomFieldBaseSchema = Schema.Struct({
  type: Schema.String.annotate({
    description:
      "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
  }),
  name: Schema.String.annotate({ description: 'The name of the Custom Field.' }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'A boolean value denoting if this field is required.' }),
  ),
  api_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID for this field.' }),
  ),
  editor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the Role that is able to edit this field.',
    }),
  ),
})
  .annotate({
    description:
      'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
  })
  .annotate({ identifier: 'SignatureRequestResponseCustomFieldBase' })

export type SignatureRequestResponseCustomFieldBase = Schema.Schema.Type<
  typeof SignatureRequestResponseCustomFieldBaseSchema
>

export const SignatureRequestResponseAttachmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique ID for this attachment.' }),
  signer: Schema.String.annotate({ description: 'The Signer this attachment is assigned to.' }),
  name: Schema.String.annotate({ description: 'The name of this attachment.' }),
  required: Schema.Boolean.annotate({
    description: 'A boolean value denoting if this attachment is required.',
  }),
  instructions: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Instructions for Signer.' }),
  ),
  uploaded_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Timestamp when attachment was uploaded by Signer.',
    }),
  ),
})
  .annotate({ description: 'Signer attachments.' })
  .annotate({ identifier: 'SignatureRequestResponseAttachment' })

export type SignatureRequestResponseAttachment = Schema.Schema.Type<
  typeof SignatureRequestResponseAttachmentSchema
>

export const SignatureRequestResponseDataBaseSchema = Schema.Struct({
  api_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID for this field.' }),
  ),
  signature_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the signature to which this response is linked.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the form field.' })),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'A boolean value denoting if this field is required.' }),
  ),
  type: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
  })
  .annotate({ identifier: 'SignatureRequestResponseDataBase' })

export type SignatureRequestResponseDataBase = Schema.Schema.Type<
  typeof SignatureRequestResponseDataBaseSchema
>

export const SignatureRequestResponseSignaturesSchema = Schema.Struct({
  signature_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signature identifier.' }),
  ),
  signer_group_guid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Signer Group GUID' }),
  ),
  signer_email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the signer.' }),
  ),
  signer_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The name of the signer.' }),
  ),
  signer_role: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The role of the signer.' }),
  ),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'If signer order is assigned this is the 0-based index for this signer.',
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current status of the signature. eg: awaiting_signature, signed, declined.',
    }),
  ),
  decline_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The reason provided by the signer for declining the request.',
    }),
  ),
  signed_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Time that the document was signed or null.',
    }),
  ),
  last_viewed_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The time that the document was last viewed by this signer or null.',
    }),
  ),
  last_reminded_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The time the last reminder email was sent to the signer or null.',
    }),
  ),
  has_pin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean to indicate whether this signature requires a PIN to access.',
    }),
  ),
  has_sms_auth: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean to indicate whether this signature has SMS authentication enabled.',
    }),
  ),
  has_sms_delivery: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean to indicate whether this signature has SMS delivery enabled.',
    }),
  ),
  sms_phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The SMS phone number used for authentication or signature request delivery.',
    }),
  ),
  reassigned_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Email address of original signer who reassigned to this signer.',
    }),
  ),
  reassignment_reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Reason provided by original signer who reassigned to this signer.',
    }),
  ),
  reassigned_from: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Previous signature identifier.' }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Error message pertaining to this signer, or null.',
    }),
  ),
})
  .annotate({ description: 'An array of signature objects, 1 for each signer.' })
  .annotate({ identifier: 'SignatureRequestResponseSignatures' })

export type SignatureRequestResponseSignatures = Schema.Schema.Type<
  typeof SignatureRequestResponseSignaturesSchema
>

export const SignatureRequestResponseSchema = Schema.Struct({
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test signature request. Test requests have no legal value. Defaults to `false`.',
  }),
  signature_request_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the SignatureRequest.' }),
  ),
  requester_email_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The email address of the initiator of the SignatureRequest.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title the specified Account uses for the SignatureRequest.',
    }),
  ),
  original_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default Label for account.' }),
  ),
  subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The subject in the email that was initially sent to the signers.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The custom message in the email that was initially sent to the signers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'The metadata attached to the signature request.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time the signature request was created.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The time when the signature request will expire unsigned signatures. See [Signature Request Expiration Date](https://developers.hellosign.com/docs/signature-request/expiration/) for details.',
    }),
  ),
  is_complete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the SignatureRequest has been fully executed by all signers.',
    }),
  ),
  is_declined: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the SignatureRequest has been declined by a signer.',
    }),
  ),
  has_error: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not an error occurred (either during the creation of the SignatureRequest or during one of the signings).',
    }),
  ),
  files_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL where a copy of the request's documents can be downloaded.",
    }),
  ),
  signing_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL where a signer, after authenticating, can sign the documents. This should only be used by users with existing Dropbox Sign accounts as they will be required to log in before signing.',
    }),
  ),
  details_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL where the requester and the signers can view the current status of the SignatureRequest.',
    }),
  ),
  cc_email_addresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of email addresses that were CCed on the SignatureRequest. They will receive a copy of the final PDF once all the signers have signed.',
    }),
  ),
  signing_redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The URL you want the signer redirected to after they successfully sign.',
    }),
  ),
  final_copy_uri: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The path where the completed document can be downloaded',
    }),
  ),
  template_ids: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Templates IDs used in this SignatureRequest (if any).',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SignatureRequestResponseCustomFieldBaseSchema)).annotate({
      description:
        'An array of Custom Field objects containing the name and type of each custom field.\n\n* Text Field uses `SignatureRequestResponseCustomFieldText`\n* Checkbox Field uses `SignatureRequestResponseCustomFieldCheckbox`',
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SignatureRequestResponseAttachmentSchema)).annotate({
      description: 'Signer attachments.',
    }),
  ),
  response_data: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SignatureRequestResponseDataBaseSchema)).annotate({
      description:
        'An array of form field objects containing the name, value, and type of each textbox or checkmark field filled in by the signers.',
    }),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(SignatureRequestResponseSignaturesSchema).annotate({
      description: 'An array of signature objects, 1 for each signer.',
    }),
  ),
  bulk_send_job_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the Bulk Send job which sent the signature request, if applicable.',
    }),
  ),
})
  .annotate({ description: 'Contains information about a signature request.' })
  .annotate({ identifier: 'SignatureRequestResponse' })

export type SignatureRequestResponse = Schema.Schema.Type<typeof SignatureRequestResponseSchema>

export const BulkSendJobGetResponseSignatureRequestsSchema = (() => {
  const M0 = SignatureRequestResponseSchema
  const M1 = Schema.Struct({
    bulk_send_job_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The id of the BulkSendJob.' }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description: 'The metadata attached to the signature request.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BulkSendJobGetResponseSignatureRequests' })

export type BulkSendJobGetResponseSignatureRequests = Schema.Schema.Type<
  typeof BulkSendJobGetResponseSignatureRequestsSchema
>

export const BulkSendJobGetResponseSchema = Schema.Struct({
  bulk_send_job: BulkSendJobResponseSchema,
  list_info: ListInfoResponseSchema,
  signature_requests: Schema.Array(BulkSendJobGetResponseSignatureRequestsSchema).annotate({
    description: 'Contains information about the Signature Requests sent in bulk.',
  }),
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'BulkSendJobGetResponse' })

export type BulkSendJobGetResponse = Schema.Schema.Type<typeof BulkSendJobGetResponseSchema>

export const BulkSendJobListResponseSchema = Schema.Struct({
  bulk_send_jobs: Schema.Array(BulkSendJobResponseSchema).annotate({
    description: 'Contains a list of BulkSendJobs that the API caller has access to.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'BulkSendJobListResponse' })

export type BulkSendJobListResponse = Schema.Schema.Type<typeof BulkSendJobListResponseSchema>

export const BulkSendJobSendResponseSchema = Schema.Struct({
  bulk_send_job: BulkSendJobResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'BulkSendJobSendResponse' })

export type BulkSendJobSendResponse = Schema.Schema.Type<typeof BulkSendJobSendResponseSchema>

export const ErrorResponseErrorSchema = Schema.Struct({
  error_msg: Schema.String.annotate({ description: 'Message describing an error.' }),
  error_path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path at which an error occurred.' }),
  ),
  error_name: Schema.String.annotate({
    description:
      'Name of the error. See the `x-error-codes` catalog in openapi file for a complete list of possible error codes with detailed information including HTTP status codes, causes, remediation steps, and retry guidance.',
  }),
})
  .annotate({ description: 'Contains information about an error that occurred.' })
  .annotate({ identifier: 'ErrorResponseError' })

export type ErrorResponseError = Schema.Schema.Type<typeof ErrorResponseErrorSchema>

export const DocumentFieldDetectionResponseDetectionResultSchema = Schema.Struct({
  document_hash: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 64, {
      expected: 'a string of 64 characters',
    }),
  ).annotate({ description: 'The SHA-256 hash of the analyzed document.' }),
  detection_mode: Schema.Union([
    Schema.String.check(Schema.isPattern(/^annotations$/)).annotate({
      jsonSchemaExamples: ['annotations'],
    }),
    Schema.String.check(Schema.isPattern(/^text_tags$/)).annotate({
      jsonSchemaExamples: ['text_tags'],
    }),
  ]).annotate({
    description:
      'The field detection method used to analyze the document: `annotations` or `text_tags`.',
  }),
  page_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The total number of pages in the document.',
  }),
  pages_analyzed: Schema.String.annotate({
    description:
      'The zero-based page indexes analyzed, represented by the requested `page_range`, or `all` when every page was analyzed.',
    jsonSchemaExamples: ['all'],
  }),
  detected_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The Unix timestamp when the field detection result was generated.' }),
  form_fields_per_document: Schema.Array(SubFormFieldsPerDocumentBaseSchema).annotate({
    description:
      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
  }),
  form_field_groups: Schema.Array(SubFormFieldGroupSchema).annotate({
    description:
      'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
  }),
  warnings: Schema.Array(WarningResponseSchema).annotate({
    description: 'Non-fatal issues encountered during field detection.',
  }),
  errors: Schema.Array(ErrorResponseErrorSchema).annotate({
    description:
      'Errors encountered during field detection. Successfully detected fields may still be included in the response.',
  }),
  suggestions: Schema.Array(Schema.String).annotate({
    description: 'Suggestions for improving the field detection results.',
  }),
}).annotate({ identifier: 'DocumentFieldDetectionResponseDetectionResult' })

export type DocumentFieldDetectionResponseDetectionResult = Schema.Schema.Type<
  typeof DocumentFieldDetectionResponseDetectionResultSchema
>

export const DocumentFieldDetectionResponseSchema = Schema.Struct({
  detection_result: DocumentFieldDetectionResponseDetectionResultSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'DocumentFieldDetectionResponse' })

export type DocumentFieldDetectionResponse = Schema.Schema.Type<
  typeof DocumentFieldDetectionResponseSchema
>

export const EmbeddedEditUrlResponseEmbeddedSchema = Schema.Struct({
  edit_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A template url that can be opened in an iFrame.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The specific time that the the `edit_url` link expires, in epoch.',
    }),
  ),
})
  .annotate({ description: 'An embedded template object.' })
  .annotate({ identifier: 'EmbeddedEditUrlResponseEmbedded' })

export type EmbeddedEditUrlResponseEmbedded = Schema.Schema.Type<
  typeof EmbeddedEditUrlResponseEmbeddedSchema
>

export const EmbeddedEditUrlResponseSchema = Schema.Struct({
  embedded: EmbeddedEditUrlResponseEmbeddedSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'EmbeddedEditUrlResponse' })

export type EmbeddedEditUrlResponse = Schema.Schema.Type<typeof EmbeddedEditUrlResponseSchema>

export const EmbeddedSignUrlResponseEmbeddedSchema = Schema.Struct({
  sign_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A signature url that can be opened in an iFrame.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The specific time that the the `sign_url` link expires, in epoch.',
    }),
  ),
})
  .annotate({
    description: 'An object that contains necessary information to set up embedded signing.',
  })
  .annotate({ identifier: 'EmbeddedSignUrlResponseEmbedded' })

export type EmbeddedSignUrlResponseEmbedded = Schema.Schema.Type<
  typeof EmbeddedSignUrlResponseEmbeddedSchema
>

export const EmbeddedSignUrlResponseSchema = Schema.Struct({
  embedded: EmbeddedSignUrlResponseEmbeddedSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'EmbeddedSignUrlResponse' })

export type EmbeddedSignUrlResponse = Schema.Schema.Type<typeof EmbeddedSignUrlResponseSchema>

export const ErrorResponseSchema = Schema.Struct({ error: ErrorResponseErrorSchema }).annotate({
  identifier: 'ErrorResponse',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const FaxResponseTransmissionSchema = Schema.Struct({
  recipient: Schema.String.annotate({ description: 'Fax Transmission Recipient' }),
  status_code: Schema.Literals([
    'success',
    'transmitting',
    'error_could_not_fax',
    'error_unknown',
    'error_busy',
    'error_no_answer',
    'error_disconnected',
    'error_bad_destination',
  ]).annotate({ description: 'Fax Transmission Status Code' }),
  sent_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Fax Transmission Sent Timestamp',
    }),
  ),
}).annotate({ identifier: 'FaxResponseTransmission' })

export type FaxResponseTransmission = Schema.Schema.Type<typeof FaxResponseTransmissionSchema>

export const FaxResponseSchema = Schema.Struct({
  fax_id: Schema.String.annotate({ description: 'Fax ID' }),
  title: Schema.String.annotate({ description: 'Fax Title' }),
  original_title: Schema.String.annotate({ description: 'Fax Original Title' }),
  subject: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Fax Subject' }),
  ),
  message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Fax Message' }),
  ),
  metadata: Schema.Record(Schema.String, Schema.Unknown).annotate({ description: 'Fax Metadata' }),
  created_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Fax Created At Timestamp',
  }),
  sender: Schema.String.annotate({ description: 'Fax Sender Email' }),
  files_url: Schema.String.annotate({ description: 'Fax Files URL' }),
  final_copy_uri: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The path where the completed document can be downloaded',
    }),
  ),
  transmissions: Schema.Array(FaxResponseTransmissionSchema).annotate({
    description: 'Fax Transmissions List',
  }),
  test_mode: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this is a test fax. Test faxes are not delivered to the recipient. Defaults to `false`.',
  }),
}).annotate({ identifier: 'FaxResponse' })

export type FaxResponse = Schema.Schema.Type<typeof FaxResponseSchema>

export const FaxGetResponseSchema = Schema.Struct({
  fax: FaxResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'FaxGetResponse' })

export type FaxGetResponse = Schema.Schema.Type<typeof FaxGetResponseSchema>

export const FaxLineResponseFaxLineSchema = Schema.Struct({
  number: Schema.optionalKey(Schema.String.annotate({ description: 'Number' })),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Created at' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Updated at' }),
  ),
  accounts: Schema.optionalKey(Schema.Array(AccountResponseSchema)),
}).annotate({ identifier: 'FaxLineResponseFaxLine' })

export type FaxLineResponseFaxLine = Schema.Schema.Type<typeof FaxLineResponseFaxLineSchema>

export const FaxLineResponseSchema = Schema.Struct({
  fax_line: FaxLineResponseFaxLineSchema,
  warnings: Schema.optionalKey(WarningResponseSchema),
}).annotate({ identifier: 'FaxLineResponse' })

export type FaxLineResponse = Schema.Schema.Type<typeof FaxLineResponseSchema>

export const FaxLineAreaCodeGetResponseSchema = Schema.Struct({
  area_codes: Schema.Array(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'FaxLineAreaCodeGetResponse' })

export type FaxLineAreaCodeGetResponse = Schema.Schema.Type<typeof FaxLineAreaCodeGetResponseSchema>

export const FaxLineListResponseSchema = Schema.Struct({
  list_info: ListInfoResponseSchema,
  fax_lines: Schema.Array(FaxLineResponseFaxLineSchema),
  warnings: Schema.optionalKey(WarningResponseSchema),
}).annotate({ identifier: 'FaxLineListResponse' })

export type FaxLineListResponse = Schema.Schema.Type<typeof FaxLineListResponseSchema>

export const FaxListResponseSchema = Schema.Struct({
  faxes: Schema.Array(FaxResponseSchema),
  list_info: ListInfoResponseSchema,
}).annotate({ identifier: 'FaxListResponse' })

export type FaxListResponse = Schema.Schema.Type<typeof FaxListResponseSchema>

export const FileResponseSchema = Schema.Struct({
  file_url: Schema.String.annotate({ description: 'URL to the file.' }),
  expires_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'When the link expires.',
  }),
}).annotate({ identifier: 'FileResponse' })

export type FileResponse = Schema.Schema.Type<typeof FileResponseSchema>

export const FileResponseDataUriSchema = Schema.Struct({
  data_uri: Schema.String.annotate({ description: 'File as base64 encoded string.' }),
}).annotate({ identifier: 'FileResponseDataUri' })

export type FileResponseDataUri = Schema.Schema.Type<typeof FileResponseDataUriSchema>

export const ReportResponseSchema = Schema.Struct({
  success: Schema.optionalKey(
    Schema.String.annotate({
      description: "A message indicating the requested operation's success",
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The (inclusive) start date for the report data in MM/DD/YYYY format.',
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The (inclusive) end date for the report data in MM/DD/YYYY format.',
    }),
  ),
  report_type: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['user_activity', 'document_status', 'sms_activity', 'fax_usage']),
    ).annotate({
      description:
        'The type(s) of the report you are requesting. Allowed values are "user_activity" and "document_status". User activity reports contain list of all users and their activity during the specified date range. Document status report contain a list of signature requests created in the specified time range (and their status).',
    }),
  ),
})
  .annotate({ description: 'Contains information about the report request.' })
  .annotate({ identifier: 'ReportResponse' })

export type ReportResponse = Schema.Schema.Type<typeof ReportResponseSchema>

export const ReportCreateResponseSchema = Schema.Struct({
  report: ReportResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'ReportCreateResponse' })

export type ReportCreateResponse = Schema.Schema.Type<typeof ReportCreateResponseSchema>

export const SignatureRequestGetResponseSchema = Schema.Struct({
  signature_request: SignatureRequestResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'SignatureRequestGetResponse' })

export type SignatureRequestGetResponse = Schema.Schema.Type<
  typeof SignatureRequestGetResponseSchema
>

export const SignatureRequestListResponseSchema = Schema.Struct({
  signature_requests: Schema.Array(SignatureRequestResponseSchema).annotate({
    description: 'Contains information about signature requests.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'SignatureRequestListResponse' })

export type SignatureRequestListResponse = Schema.Schema.Type<
  typeof SignatureRequestListResponseSchema
>

export const SignatureRequestResponseCustomFieldCheckboxSchema = (() => {
  const M0 = SignatureRequestResponseCustomFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox'))).annotate({
      description:
        "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
    }),
    value: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'A true/false for checkbox fields' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SignatureRequestResponseCustomFieldBase`.' })
  .annotate({ identifier: 'SignatureRequestResponseCustomFieldCheckbox' })

export type SignatureRequestResponseCustomFieldCheckbox = Schema.Schema.Type<
  typeof SignatureRequestResponseCustomFieldCheckboxSchema
>

export const SignatureRequestResponseCustomFieldTextSchema = (() => {
  const M0 = SignatureRequestResponseCustomFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
      description:
        "The type of this Custom Field. Only 'text' and 'checkbox' are currently supported.",
    }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'A text string for text fields' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `SignatureRequestResponseCustomFieldBase`.' })
  .annotate({ identifier: 'SignatureRequestResponseCustomFieldText' })

export type SignatureRequestResponseCustomFieldText = Schema.Schema.Type<
  typeof SignatureRequestResponseCustomFieldTextSchema
>

export const SignatureRequestResponseCustomFieldTypeEnumSchema = Schema.Literals([
  'text',
  'checkbox',
]).annotate({ identifier: 'SignatureRequestResponseCustomFieldTypeEnum' })

export type SignatureRequestResponseCustomFieldTypeEnum = Schema.Schema.Type<
  typeof SignatureRequestResponseCustomFieldTypeEnumSchema
>

export const SignatureRequestResponseDataTypeEnumSchema = Schema.Literals([
  'text',
  'checkbox',
  'date_signed',
  'dropdown',
  'initials',
  'radio',
  'signature',
  'text-merge',
  'checkbox-merge',
]).annotate({ identifier: 'SignatureRequestResponseDataTypeEnum' })

export type SignatureRequestResponseDataTypeEnum = Schema.Schema.Type<
  typeof SignatureRequestResponseDataTypeEnumSchema
>

export const SignatureRequestResponseDataValueCheckboxSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox'))).annotate({
      description: 'A yes/no checkbox',
    }),
    value: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The value of the form field.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueCheckbox' })

export type SignatureRequestResponseDataValueCheckbox = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueCheckboxSchema
>

export const SignatureRequestResponseDataValueCheckboxMergeSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox-merge'))).annotate(
      { description: 'A checkbox field that has default value set by the api' },
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the form field.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueCheckboxMerge' })

export type SignatureRequestResponseDataValueCheckboxMerge = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueCheckboxMergeSchema
>

export const SignatureRequestResponseDataValueDateSignedSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date_signed'))).annotate({
      description: 'A date',
    }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the form field.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueDateSigned' })

export type SignatureRequestResponseDataValueDateSigned = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueDateSignedSchema
>

export const SignatureRequestResponseDataValueDropdownSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dropdown'))).annotate({
      description: 'An input field for dropdowns',
    }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the form field.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueDropdown' })

export type SignatureRequestResponseDataValueDropdown = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueDropdownSchema
>

export const SignatureRequestResponseDataValueInitialsSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('initials'))).annotate({
      description: 'An input field for initials',
    }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the form field.' }),
    ),
    is_signed: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'This field contains the boolean true if the field is signed.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueInitials' })

export type SignatureRequestResponseDataValueInitials = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueInitialsSchema
>

export const SignatureRequestResponseDataValueRadioSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('radio'))).annotate({
      description: 'An input field for radios',
    }),
    value: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'The value of the form field.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueRadio' })

export type SignatureRequestResponseDataValueRadio = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueRadioSchema
>

export const SignatureRequestResponseDataValueSignatureSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('signature'))).annotate({
      description: 'A signature input field',
    }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the form field.' }),
    ),
    is_signed: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'This field contains the boolean true if the field is signed.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueSignature' })

export type SignatureRequestResponseDataValueSignature = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueSignatureSchema
>

export const SignatureRequestResponseDataValueTextSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
      description: 'A text input field',
    }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the form field.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueText' })

export type SignatureRequestResponseDataValueText = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueTextSchema
>

export const SignatureRequestResponseDataValueTextMergeSchema = (() => {
  const M0 = SignatureRequestResponseDataBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text-merge'))).annotate({
      description: 'A text field that has default text set by the api',
    }),
    value: Schema.optionalKey(
      Schema.String.annotate({ description: 'The value of the form field.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SignatureRequestResponseDataValueTextMerge' })

export type SignatureRequestResponseDataValueTextMerge = Schema.Schema.Type<
  typeof SignatureRequestResponseDataValueTextMergeSchema
>

export const SignatureRequestSignerExperienceSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => ['form_view'].every((key) => key in input)))
  .annotate({
    description:
      'Configuration options for modifying the settings of the signer application. Supports changing the form view behavior.',
  })
  .annotate({ identifier: 'SignatureRequestSignerExperience' })

export type SignatureRequestSignerExperience = Schema.Schema.Type<
  typeof SignatureRequestSignerExperienceSchema
>

export const TeamResponseSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of your Team' })),
  accounts: Schema.optionalKey(Schema.Array(AccountResponseSchema)),
  invited_accounts: Schema.optionalKey(
    Schema.Array(AccountResponseSchema).annotate({
      description:
        'A list of all Accounts that have an outstanding invitation to join your Team. Note that this response is a subset of the response parameters found in `GET /account`.',
    }),
  ),
  invited_emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of email addresses that have an outstanding invitation to join your Team and do not yet have a Dropbox Sign account.',
    }),
  ),
  team_id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of a team' })),
  parent_team_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The id of this team's parent team. `null` when the team has no parent.",
    }),
  ),
})
  .annotate({ description: 'Contains information about your team and its members' })
  .annotate({ identifier: 'TeamResponse' })

export type TeamResponse = Schema.Schema.Type<typeof TeamResponseSchema>

export const TeamParentResponseSchema = Schema.NullOr(
  Schema.Struct({
    team_id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of a team' })),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of a team' })),
  }),
)
  .annotate({
    description: 'Information about the parent team if a team has one, set to `null` otherwise.',
  })
  .annotate({ identifier: 'TeamParentResponse' })

export type TeamParentResponse = Schema.Schema.Type<typeof TeamParentResponseSchema>

export const TeamInfoResponseSchema = Schema.Struct({
  team_id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of a team' })),
  team_parent: Schema.optionalKey(TeamParentResponseSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of a team' })),
  num_members: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of members within a team',
    }),
  ),
  num_sub_teams: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of sub teams within a team',
    }),
  ),
}).annotate({ identifier: 'TeamInfoResponse' })

export type TeamInfoResponse = Schema.Schema.Type<typeof TeamInfoResponseSchema>

export const TeamInviteResponseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the user invited to this team.' }),
  ),
  team_id: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the team.' })),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'Role of the user invited to this team.' }),
  ),
  sent_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when the invitation was sent.',
    }),
  ),
  redeemed_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when the invitation was redeemed.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when the invitation is expiring.',
    }),
  ),
}).annotate({ identifier: 'TeamInviteResponse' })

export type TeamInviteResponse = Schema.Schema.Type<typeof TeamInviteResponseSchema>

export const TeamMemberResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account id of the team member.' }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the team member.' }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The specific role a member has on the team.' }),
  ),
}).annotate({ identifier: 'TeamMemberResponse' })

export type TeamMemberResponse = Schema.Schema.Type<typeof TeamMemberResponseSchema>

export const TeamSettingsResponseSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    company: SettingResponseSchema.annotate({
      description: 'Company name associated with this account or team.',
    }),
    custom_signing_redirect_enabled: SettingResponseSchema.annotate({
      description:
        'Whether signers are redirected to a custom webpage after they sign. Setting this to `false` clears the stored custom signing redirect URL override, reverting it to the inherited value. A URL supplied in the same update is ignored.',
    }),
    custom_signing_redirect_url: SettingResponseSchema.annotate({
      description:
        'Webpage where signers are redirected after they sign, when custom redirects are enabled.',
    }),
    custom_tagline: SettingResponseSchema.annotate({
      description: 'Company tagline shown with the account or team branding.',
    }),
    date_format: SettingResponseSchema.annotate({
      description:
        'Default date format in the editor and in the audit trail. Senders can still choose a different format for an individual date field.',
    }),
    is_signature_reminders_enabled: SettingResponseSchema.annotate({
      description:
        'Whether reminder emails are sent to signers 3 days and 7 days after a signature request is sent.',
    }),
    request_email_from: SettingResponseSchema.annotate({
      description:
        "Name shown in the From field of signature request emails. When unset, each user's first and last name is shown.",
    }),
    request_email_signature: SettingResponseSchema.annotate({
      description: 'Text appended to the end of signature request emails.',
    }),
    required_signature_types: SettingResponseSchema.annotate({
      description: 'Signature creation methods a signer is allowed to use.',
    }),
    should_enable_tamper_proof: SettingResponseSchema.annotate({
      description: 'Whether a tamper-proof seal is applied to sent signature requests.',
    }),
    should_include_distinct_pdfs: SettingResponseSchema.annotate({
      description:
        'Whether completed documents remain as separate PDF files instead of being merged into one PDF.',
    }),
    should_offer_signer_access_code: SettingResponseSchema.annotate({
      description:
        'Whether senders can require a custom access code before a signer can open a document.',
    }),
    should_offer_signer_sms_authentication: SettingResponseSchema.annotate({
      description:
        'Whether senders can require a text-message verification code before a signer can open a document.',
    }),
    should_remove_document_id: SettingResponseSchema.annotate({
      description: 'Whether the document ID is removed from all pages of sent documents.',
    }),
    data_residency: SettingResponseSchema.annotate({
      description: "Region where the team's documents are stored at rest.",
    }),
    allow_team_delete_document_for_everyone: SettingResponseSchema.annotate({
      description:
        'Whether the sender, in addition to admins, can permanently delete a document from Dropbox Sign and from every participant account.',
    }),
    allow_team_download_csv: SettingResponseSchema.annotate({
      description:
        'Whether the sender, in addition to admins, can download document data as a CSV.',
    }),
    lock_team_template_creation: SettingResponseSchema.annotate({
      description: 'When enabled, only admins can create and edit templates and template links.',
    }),
    lock_team_template_gallery: SettingResponseSchema.annotate({
      description: 'When enabled, only admins can access and use the template gallery.',
    }),
    self_sign_message: SettingResponseSchema.annotate({
      description:
        'Default message for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    }),
    self_sign_title: SettingResponseSchema.annotate({
      description:
        'Default document title for self-signed documents created by team members. Lock this setting to prevent members from changing it.',
    }),
    signature_request_message: SettingResponseSchema.annotate({
      description:
        'Default email message for signature requests created by team members. Lock this setting to prevent members from changing it.',
    }),
    signature_request_title: SettingResponseSchema.annotate({
      description:
        'Default document title for signature requests created by team members. Lock this setting to prevent members from changing it.',
    }),
    multifactor_auth_app: SettingResponseSchema.annotate({
      description:
        'Whether an authenticator app is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in.',
    }),
    multifactor_auth_sms: SettingResponseSchema.annotate({
      description:
        'Whether SMS verification is an allowed multifactor authentication method for the team. Enabling either method requires members to set it up at their next sign-in. SMS is the fallback when an authenticator app is also enabled.',
    }),
    qualified_esignature_enabled: SettingResponseSchema.annotate({
      description: 'Whether qualified electronic signatures are enabled for the team.',
    }),
    sms_signature_delivery: SettingResponseSchema.annotate({
      description: 'Whether signature requests can be delivered by SMS.',
    }),
    nom151_enabled: SettingResponseSchema.annotate({
      description: 'Whether NOM-151 compliance is enabled for the team.',
    }),
    should_enable_in_person_signing: SettingResponseSchema.annotate({
      description: 'Whether in-person signing is enabled for the team.',
    }),
    everyone_has_signed_email: SettingResponseSchema.annotate({
      description: 'Email address notified when everyone has signed.',
    }),
    timezone: SettingResponseSchema.annotate({ description: "The team's time zone identifier." }),
    notify_cc_recipients_setting: SettingResponseSchema.annotate({
      description: 'Events for which CC recipients receive notifications.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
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
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TeamSettingsResponseSettings' })

export type TeamSettingsResponseSettings = Schema.Schema.Type<
  typeof TeamSettingsResponseSettingsSchema
>

export const SubTeamResponseSchema = Schema.Struct({
  team_id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of a team' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of a team' })),
}).annotate({ identifier: 'SubTeamResponse' })

export type SubTeamResponse = Schema.Schema.Type<typeof SubTeamResponseSchema>

export const TemplateResponseSignerRoleSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Role.' })),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'If signer order is assigned this is the 0-based index for this role.',
    }),
  ),
}).annotate({ identifier: 'TemplateResponseSignerRole' })

export type TemplateResponseSignerRole = Schema.Schema.Type<typeof TemplateResponseSignerRoleSchema>

export const TemplateResponseCCRoleSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Role.' })),
}).annotate({ identifier: 'TemplateResponseCCRole' })

export type TemplateResponseCCRole = Schema.Schema.Type<typeof TemplateResponseCCRoleSchema>

export const TemplateResponseDocumentFieldGroupRuleSchema = Schema.Struct({
  requirement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Examples: `require_0-1` `require_1` `require_1-ormore`\n\n- Check out the list of [acceptable `requirement` checkbox type values](/api/reference/constants/#checkbox-field-grouping).\n- Check out the list of [acceptable `requirement` radio type fields](/api/reference/constants/#radio-field-grouping).\n- Radio groups require **at least** two fields per group.',
    }),
  ),
  groupLabel: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the group' })),
})
  .annotate({
    description:
      'The rule used to validate checkboxes in the form field group. See [checkbox field grouping](/api/reference/constants/#checkbox-field-grouping).',
  })
  .annotate({ identifier: 'TemplateResponseDocumentFieldGroupRule' })

export type TemplateResponseDocumentFieldGroupRule = Schema.Schema.Type<
  typeof TemplateResponseDocumentFieldGroupRuleSchema
>

export const TemplateResponseDocumentFieldGroupSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the form field group.' }),
  ),
  rule: Schema.optionalKey(TemplateResponseDocumentFieldGroupRuleSchema),
}).annotate({ identifier: 'TemplateResponseDocumentFieldGroup' })

export type TemplateResponseDocumentFieldGroup = Schema.Schema.Type<
  typeof TemplateResponseDocumentFieldGroupSchema
>

export const TemplateResponseDocumentFormFieldBaseSchema = Schema.Struct({
  api_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique id for the form field.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the form field.' })),
  type: Schema.String,
  signer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The signer of the Form Field.' }),
  ),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The horizontal offset in pixels for this form field.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The vertical offset in pixels for this form field.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width in pixels of this form field.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The height in pixels of this form field.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean showing whether or not this field is required.',
    }),
  ),
})
  .annotate({
    description: 'An array of Form Field objects containing the name and type of each named field.',
  })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldBase' })

export type TemplateResponseDocumentFormFieldBase = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldBaseSchema
>

export const TemplateResponseDocumentCustomFieldBaseSchema = Schema.Struct({
  api_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID for this field.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the Custom Field.' }),
  ),
  type: Schema.String,
  signer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The signer of the Custom Field. Can be `null` if field is a merge field (assigned to Sender).',
    }),
  ),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The horizontal offset in pixels for this form field.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The vertical offset in pixels for this form field.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width in pixels of this form field.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The height in pixels of this form field.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean showing whether or not this field is required.',
    }),
  ),
  group: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
    }),
  ),
})
  .annotate({
    description: 'An array of Form Field objects containing the name and type of each named field.',
  })
  .annotate({ identifier: 'TemplateResponseDocumentCustomFieldBase' })

export type TemplateResponseDocumentCustomFieldBase = Schema.Schema.Type<
  typeof TemplateResponseDocumentCustomFieldBaseSchema
>

export const TemplateResponseDocumentStaticFieldBaseSchema = Schema.Struct({
  api_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique id for the static field.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the static field.' }),
  ),
  type: Schema.String,
  signer: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('me_now'))).annotate({
    description: 'The signer of the Static Field.',
  }),
  x: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The horizontal offset in pixels for this static field.',
    }),
  ),
  y: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The vertical offset in pixels for this static field.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width in pixels of this static field.',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The height in pixels of this static field.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean showing whether or not this field is required.',
    }),
  ),
  group: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the group this field is in. If this field is not a group, this defaults to `null`.',
    }),
  ),
})
  .annotate({
    description:
      'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
  })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldBase' })

export type TemplateResponseDocumentStaticFieldBase = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldBaseSchema
>

export const TemplateResponseDocumentSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the associated file.' })),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Document ordering, the lowest index is displayed first and the highest last (0-based indexing).',
    }),
  ),
  field_groups: Schema.optionalKey(
    Schema.Array(TemplateResponseDocumentFieldGroupSchema).annotate({
      description: 'An array of Form Field Group objects.',
    }),
  ),
  form_fields: Schema.optionalKey(
    Schema.Array(TemplateResponseDocumentFormFieldBaseSchema).annotate({
      description:
        'An array of Form Field objects containing the name and type of each named field.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(TemplateResponseDocumentCustomFieldBaseSchema).annotate({
      description:
        'An array of Form Field objects containing the name and type of each named field.',
    }),
  ),
  static_fields: Schema.optionalKey(
    Schema.Array(TemplateResponseDocumentStaticFieldBaseSchema).annotate({
      description:
        'An array describing static overlay fields. **NOTE:** Only available for certain subscriptions.',
    }),
  ),
}).annotate({ identifier: 'TemplateResponseDocument' })

export type TemplateResponseDocument = Schema.Schema.Type<typeof TemplateResponseDocumentSchema>

export const TemplateResponseAccountQuotaSchema = Schema.Struct({
  templates_left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'API templates remaining.' }),
  ),
  api_signature_requests_left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'API signature requests remaining.',
    }),
  ),
  documents_left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Signature requests remaining.' }),
  ),
  sms_verifications_left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'SMS verifications remaining.' }),
  ),
})
  .annotate({
    description:
      'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
  })
  .annotate({ identifier: 'TemplateResponseAccountQuota' })

export type TemplateResponseAccountQuota = Schema.Schema.Type<
  typeof TemplateResponseAccountQuotaSchema
>

export const TemplateResponseAccountSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the Account.' })),
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address associated with the Account.' }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns `true` if the user has been locked out of their account by a team admin.',
    }),
  ),
  is_paid_hs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns `true` if the user has a paid Dropbox Sign account.',
    }),
  ),
  is_paid_hf: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns `true` if the user has a paid HelloFax account.',
    }),
  ),
  quotas: Schema.optionalKey(TemplateResponseAccountQuotaSchema),
}).annotate({ identifier: 'TemplateResponseAccount' })

export type TemplateResponseAccount = Schema.Schema.Type<typeof TemplateResponseAccountSchema>

export const TemplateResponseSchema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the Template.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the Template. This will also be the default subject of the message sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default message that will be sent to signers when using this Template to send a SignatureRequest. This can be overridden when sending the SignatureRequest.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time the template was last updated.',
    }),
  ),
  is_embedded: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '`true` if this template was created using an embedded flow, `false` if it was created on our website. Will be `null` when you are not the creator of the Template.',
    }),
  ),
  is_creator: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "`true` if you are the owner of this template, `false` if it's been shared with you by a team member.",
    }),
  ),
  can_edit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether edit rights have been granted to you by the owner (always `true` if that's you).",
    }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the template is locked.\nIf `true`, then the template was created outside your quota and can only be used in `test_mode`.\nIf `false`, then the template is within your quota and can be used to create signature requests.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'The metadata attached to the template.',
    }),
  ),
  signer_roles: Schema.optionalKey(
    Schema.Array(TemplateResponseSignerRoleSchema).annotate({
      description:
        'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
    }),
  ),
  cc_roles: Schema.optionalKey(
    Schema.Array(TemplateResponseCCRoleSchema).annotate({
      description:
        'An array of the designated CC roles that must be specified when sending a SignatureRequest using this Template.',
    }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(TemplateResponseDocumentSchema).annotate({
      description:
        'An array describing each document associated with this Template. Includes form field data for each document.',
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.NullOr(Schema.Array(TemplateResponseDocumentCustomFieldBaseSchema)).annotate({
      description:
        'Deprecated. Use `custom_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  named_form_fields: Schema.optionalKey(
    Schema.NullOr(Schema.Array(TemplateResponseDocumentFormFieldBaseSchema)).annotate({
      description:
        'Deprecated. Use `form_fields` inside the [documents](https://developers.hellosign.com/api/reference/operation/templateGet/#!c=200&path=template/documents&t=response) array instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  accounts: Schema.optionalKey(
    Schema.Array(TemplateResponseAccountSchema).annotate({
      description: 'An array of the Accounts that can use this Template.',
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.Array(SignatureRequestResponseAttachmentSchema).annotate({
      description: 'Signer attachments.',
    }),
  ),
})
  .annotate({
    description: 'Contains information about the templates you and your team have created.',
  })
  .annotate({ identifier: 'TemplateResponse' })

export type TemplateResponse = Schema.Schema.Type<typeof TemplateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseTemplateSchema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the Template.' }),
  ),
  edit_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to edit the template.' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'When the link expires.' }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({
      description: 'A list of warnings.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({
    description: 'Template object with parameters: `template_id`, `edit_url`, `expires_at`.',
  })
  .annotate({ identifier: 'TemplateCreateEmbeddedDraftResponseTemplate' })

export type TemplateCreateEmbeddedDraftResponseTemplate = Schema.Schema.Type<
  typeof TemplateCreateEmbeddedDraftResponseTemplateSchema
>

export const TemplateCreateResponseTemplateSchema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the Template.' }),
  ),
})
  .annotate({ description: 'Template object with parameters: `template_id`.' })
  .annotate({ identifier: 'TemplateCreateResponseTemplate' })

export type TemplateCreateResponseTemplate = Schema.Schema.Type<
  typeof TemplateCreateResponseTemplateSchema
>

export const TemplateResponseDocumentCustomFieldCheckboxSchema = (() => {
  const M0 = TemplateResponseDocumentCustomFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox'))).annotate({
      description:
        'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentCustomFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentCustomFieldCheckbox' })

export type TemplateResponseDocumentCustomFieldCheckbox = Schema.Schema.Type<
  typeof TemplateResponseDocumentCustomFieldCheckboxSchema
>

export const TemplateResponseFieldAvgTextLengthSchema = Schema.Struct({
  num_lines: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of lines.' }),
  ),
  num_chars_per_line: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of characters per line.' }),
  ),
})
  .annotate({ description: 'Average text length in this field.' })
  .annotate({ identifier: 'TemplateResponseFieldAvgTextLength' })

export type TemplateResponseFieldAvgTextLength = Schema.Schema.Type<
  typeof TemplateResponseFieldAvgTextLengthSchema
>

export const TemplateResponseDocumentCustomFieldTextSchema = (() => {
  const M0 = TemplateResponseDocumentCustomFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
      description:
        'The type of this Custom Field. Only `text` and `checkbox` are currently supported.\n\n* Text uses `TemplateResponseDocumentCustomFieldText`\n* Checkbox uses `TemplateResponseDocumentCustomFieldCheckbox`',
    }),
    avg_text_length: Schema.optionalKey(TemplateResponseFieldAvgTextLengthSchema),
    isMultiline: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this form field is multiline text.' }),
    ),
    originalFontSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: "Original font size used in this form field's text.",
      }),
    ),
    fontFamily: Schema.optionalKey(
      Schema.String.annotate({ description: "Font family used in this form field's text." }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentCustomFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentCustomFieldText' })

export type TemplateResponseDocumentCustomFieldText = Schema.Schema.Type<
  typeof TemplateResponseDocumentCustomFieldTextSchema
>

export const TemplateResponseDocumentFormFieldCheckboxSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    group: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldCheckbox' })

export type TemplateResponseDocumentFormFieldCheckbox = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldCheckboxSchema
>

export const TemplateResponseDocumentFormFieldDateSignedSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date_signed'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    group: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldDateSigned' })

export type TemplateResponseDocumentFormFieldDateSigned = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldDateSignedSchema
>

export const TemplateResponseDocumentFormFieldDropdownSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dropdown'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    group: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
    options: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The options available for this dropdown form field.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldDropdown' })

export type TemplateResponseDocumentFormFieldDropdown = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldDropdownSchema
>

export const TemplateResponseDocumentFormFieldHyperlinkSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('hyperlink'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    avg_text_length: Schema.optionalKey(TemplateResponseFieldAvgTextLengthSchema),
    isMultiline: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this form field is multiline text.' }),
    ),
    originalFontSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: "Original font size used in this form field's text.",
      }),
    ),
    fontFamily: Schema.optionalKey(
      Schema.String.annotate({ description: "Font family used in this form field's text." }),
    ),
    group: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldHyperlink' })

export type TemplateResponseDocumentFormFieldHyperlink = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldHyperlinkSchema
>

export const TemplateResponseDocumentFormFieldInitialsSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('initials'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    group: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldInitials' })

export type TemplateResponseDocumentFormFieldInitials = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldInitialsSchema
>

export const TemplateResponseDocumentFormFieldRadioSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('radio'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    group: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldRadio' })

export type TemplateResponseDocumentFormFieldRadio = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldRadioSchema
>

export const TemplateResponseDocumentFormFieldSignatureSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('signature'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    group: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldSignature' })

export type TemplateResponseDocumentFormFieldSignature = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldSignatureSchema
>

export const TemplateResponseDocumentFormFieldTextSchema = (() => {
  const M0 = TemplateResponseDocumentFormFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
      description:
        'The type of this form field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentFormFieldText`\n* Dropdown Field uses `TemplateResponseDocumentFormFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentFormFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentFormFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentFormFieldRadio`\n* Signature Field uses `TemplateResponseDocumentFormFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentFormFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentFormFieldInitials`',
    }),
    avg_text_length: Schema.optionalKey(TemplateResponseFieldAvgTextLengthSchema),
    isMultiline: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this form field is multiline text.' }),
    ),
    originalFontSize: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: "Original font size used in this form field's text.",
      }),
    ),
    fontFamily: Schema.optionalKey(
      Schema.String.annotate({ description: "Font family used in this form field's text." }),
    ),
    validation_type: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({
        description:
          'Each text field may contain a `validation_type` parameter. Check out the list of [validation types](https://faq.hellosign.com/hc/en-us/articles/217115577) to learn more about the possible values.',
      }),
    ),
    validation_custom_regex: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'When `validation_type` is set to `custom_regex`, this specifies the custom regular expression pattern that will be used to validate the text field.',
      }),
    ),
    validation_custom_regex_format_label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'When `validation_type` is set to `custom_regex`, this specifies the error message displayed to the signer when the text does not match the provided regex pattern.',
      }),
    ),
    group: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the group this field is in. If this field is not a group, this defaults to `null` except for Radio fields.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentFormFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentFormFieldText' })

export type TemplateResponseDocumentFormFieldText = Schema.Schema.Type<
  typeof TemplateResponseDocumentFormFieldTextSchema
>

export const TemplateResponseDocumentStaticFieldCheckboxSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('checkbox'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldCheckbox' })

export type TemplateResponseDocumentStaticFieldCheckbox = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldCheckboxSchema
>

export const TemplateResponseDocumentStaticFieldDateSignedSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('date_signed'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldDateSigned' })

export type TemplateResponseDocumentStaticFieldDateSigned = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldDateSignedSchema
>

export const TemplateResponseDocumentStaticFieldDropdownSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('dropdown'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldDropdown' })

export type TemplateResponseDocumentStaticFieldDropdown = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldDropdownSchema
>

export const TemplateResponseDocumentStaticFieldHyperlinkSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('hyperlink'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldHyperlink' })

export type TemplateResponseDocumentStaticFieldHyperlink = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldHyperlinkSchema
>

export const TemplateResponseDocumentStaticFieldInitialsSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('initials'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldInitials' })

export type TemplateResponseDocumentStaticFieldInitials = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldInitialsSchema
>

export const TemplateResponseDocumentStaticFieldRadioSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('radio'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldRadio' })

export type TemplateResponseDocumentStaticFieldRadio = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldRadioSchema
>

export const TemplateResponseDocumentStaticFieldSignatureSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('signature'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldSignature' })

export type TemplateResponseDocumentStaticFieldSignature = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldSignatureSchema
>

export const TemplateResponseDocumentStaticFieldTextSchema = (() => {
  const M0 = TemplateResponseDocumentStaticFieldBaseSchema
  const M1 = Schema.Struct({
    type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('text'))).annotate({
      description:
        'The type of this static field. See [field types](/api/reference/constants/#field-types).\n\n* Text Field uses `TemplateResponseDocumentStaticFieldText`\n* Dropdown Field uses `TemplateResponseDocumentStaticFieldDropdown`\n* Hyperlink Field uses `TemplateResponseDocumentStaticFieldHyperlink`\n* Checkbox Field uses `TemplateResponseDocumentStaticFieldCheckbox`\n* Radio Field uses `TemplateResponseDocumentStaticFieldRadio`\n* Signature Field uses `TemplateResponseDocumentStaticFieldSignature`\n* Date Signed Field uses `TemplateResponseDocumentStaticFieldDateSigned`\n* Initials Field uses `TemplateResponseDocumentStaticFieldInitials`',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'This class extends `TemplateResponseDocumentStaticFieldBase`' })
  .annotate({ identifier: 'TemplateResponseDocumentStaticFieldText' })

export type TemplateResponseDocumentStaticFieldText = Schema.Schema.Type<
  typeof TemplateResponseDocumentStaticFieldTextSchema
>

export const TemplateUpdateFilesResponseTemplateSchema = Schema.Struct({
  template_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the Template.' }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({
      description: 'A list of warnings.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'Contains template id' })
  .annotate({ identifier: 'TemplateUpdateFilesResponseTemplate' })

export type TemplateUpdateFilesResponseTemplate = Schema.Schema.Type<
  typeof TemplateUpdateFilesResponseTemplateSchema
>

export const UnclaimedDraftResponseSchema = Schema.Struct({
  signature_request_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the signature request that is represented by this UnclaimedDraft.',
    }),
  ),
  claim_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to be used to claim this UnclaimedDraft.' }),
  ),
  signing_redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The URL you want signers redirected to after they successfully sign.',
    }),
  ),
  requesting_redirect_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL you want signers redirected to after they successfully request a signature (Will only be returned in the response if it is applicable to the request.).',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'When the link expires.',
    }),
  ),
  test_mode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this is a test draft. Signature requests made from test drafts have no legal value.',
    }),
  ),
})
  .annotate({
    description: 'A group of documents that a user can take ownership of via the claim URL.',
  })
  .annotate({ identifier: 'UnclaimedDraftResponse' })

export type UnclaimedDraftResponse = Schema.Schema.Type<typeof UnclaimedDraftResponseSchema>

export const TeamGetResponseSchema = Schema.Struct({
  team: TeamResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'TeamGetResponse' })

export type TeamGetResponse = Schema.Schema.Type<typeof TeamGetResponseSchema>

export const TeamGetInfoResponseSchema = Schema.Struct({
  team: TeamInfoResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'TeamGetInfoResponse' })

export type TeamGetInfoResponse = Schema.Schema.Type<typeof TeamGetInfoResponseSchema>

export const TeamInvitesResponseSchema = Schema.Struct({
  team_invites: Schema.Array(TeamInviteResponseSchema).annotate({
    description: 'Contains a list of team invites and their roles.',
  }),
  warnings: Schema.optionalKey(Schema.Array(WarningResponseSchema)),
}).annotate({ identifier: 'TeamInvitesResponse' })

export type TeamInvitesResponse = Schema.Schema.Type<typeof TeamInvitesResponseSchema>

export const TeamMembersResponseSchema = Schema.Struct({
  team_members: Schema.Array(TeamMemberResponseSchema).annotate({
    description: 'Contains a list of team members and their roles for a specific team.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: Schema.optionalKey(Schema.Array(WarningResponseSchema)),
}).annotate({ identifier: 'TeamMembersResponse' })

export type TeamMembersResponse = Schema.Schema.Type<typeof TeamMembersResponseSchema>

export const TeamSettingsResponseSchema = Schema.Struct({
  team_id: Schema.String,
  settings: TeamSettingsResponseSettingsSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'TeamSettingsResponse' })

export type TeamSettingsResponse = Schema.Schema.Type<typeof TeamSettingsResponseSchema>

export const TeamSubTeamsResponseSchema = Schema.Struct({
  sub_teams: Schema.Array(SubTeamResponseSchema).annotate({
    description: 'Contains a list with sub teams.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: Schema.optionalKey(Schema.Array(WarningResponseSchema)),
}).annotate({ identifier: 'TeamSubTeamsResponse' })

export type TeamSubTeamsResponse = Schema.Schema.Type<typeof TeamSubTeamsResponseSchema>

export const TemplateCreateResponseSchema = Schema.Struct({
  template: TemplateCreateResponseTemplateSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'TemplateCreateResponse' })

export type TemplateCreateResponse = Schema.Schema.Type<typeof TemplateCreateResponseSchema>

export const TemplateCreateEmbeddedDraftResponseSchema = Schema.Struct({
  template: TemplateCreateEmbeddedDraftResponseTemplateSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'TemplateCreateEmbeddedDraftResponse' })

export type TemplateCreateEmbeddedDraftResponse = Schema.Schema.Type<
  typeof TemplateCreateEmbeddedDraftResponseSchema
>

export const TemplateGetResponseSchema = Schema.Struct({
  template: TemplateResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'TemplateGetResponse' })

export type TemplateGetResponse = Schema.Schema.Type<typeof TemplateGetResponseSchema>

export const TemplateListResponseSchema = Schema.Struct({
  templates: Schema.Array(TemplateResponseSchema).annotate({
    description: 'List of templates that the API caller has access to.',
  }),
  list_info: ListInfoResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'TemplateListResponse' })

export type TemplateListResponse = Schema.Schema.Type<typeof TemplateListResponseSchema>

export const TemplateUpdateFilesResponseSchema = Schema.Struct({
  template: TemplateUpdateFilesResponseTemplateSchema,
}).annotate({ identifier: 'TemplateUpdateFilesResponse' })

export type TemplateUpdateFilesResponse = Schema.Schema.Type<
  typeof TemplateUpdateFilesResponseSchema
>

export const UnclaimedDraftCreateResponseSchema = Schema.Struct({
  unclaimed_draft: UnclaimedDraftResponseSchema,
  warnings: Schema.optionalKey(
    Schema.Array(WarningResponseSchema).annotate({ description: 'A list of warnings.' }),
  ),
}).annotate({ identifier: 'UnclaimedDraftCreateResponse' })

export type UnclaimedDraftCreateResponse = Schema.Schema.Type<
  typeof UnclaimedDraftCreateResponseSchema
>

export const EventCallbackRequestEventMetadataSchema = Schema.Struct({
  related_signature_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Signature ID for a specific signer. Applicable to `signature_request_signed` and `signature_request_viewed` events.',
    }),
  ),
  reported_for_account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Account ID the event was reported for.',
    }),
  ),
  reported_for_app_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'App ID the event was reported for.' }),
  ),
  event_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Message about a declined or failed (due to error) signature flow.',
    }),
  ),
})
  .annotate({ description: 'Specific metadata about the event.' })
  .annotate({ identifier: 'EventCallbackRequestEventMetadata' })

export type EventCallbackRequestEventMetadata = Schema.Schema.Type<
  typeof EventCallbackRequestEventMetadataSchema
>

export const EventCallbackRequestEventSchema = Schema.Struct({
  event_time: Schema.String.annotate({
    description: 'Time the event was created (using Unix time).',
  }),
  event_type: Schema.Literals([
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
  ]).annotate({ description: 'Type of callback event that was triggered.' }),
  event_hash: Schema.String.annotate({
    description: 'Generated hash used to verify source of event data.',
  }),
  event_metadata: Schema.optionalKey(EventCallbackRequestEventMetadataSchema),
})
  .annotate({ description: 'Basic information about the event that occurred.' })
  .annotate({ identifier: 'EventCallbackRequestEvent' })

export type EventCallbackRequestEvent = Schema.Schema.Type<typeof EventCallbackRequestEventSchema>

export const EventCallbackRequestSchema = Schema.Struct({
  event: EventCallbackRequestEventSchema,
  account: Schema.optionalKey(AccountResponseSchema),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
  template: Schema.optionalKey(TemplateResponseSchema),
}).annotate({ identifier: 'EventCallbackRequest' })

export type EventCallbackRequest = Schema.Schema.Type<typeof EventCallbackRequestSchema>

export const EventCallbackSignatureRequestViewedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_viewed')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestViewed' })

export type EventCallbackSignatureRequestViewed = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestViewedSchema
>

export const EventCallbackSignatureRequestSignedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_signed')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestSigned' })

export type EventCallbackSignatureRequestSigned = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestSignedSchema
>

export const EventCallbackSignatureRequestSignerRemovedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_signer_removed')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestSignerRemoved' })

export type EventCallbackSignatureRequestSignerRemoved = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestSignerRemovedSchema
>

export const EventCallbackSignatureRequestDownloadableSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_downloadable')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestDownloadable' })

export type EventCallbackSignatureRequestDownloadable = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestDownloadableSchema
>

export const EventCallbackSignatureRequestSentSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_sent')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestSent' })

export type EventCallbackSignatureRequestSent = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestSentSchema
>

export const EventCallbackSignatureRequestAllSignedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_all_signed')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestAllSigned' })

export type EventCallbackSignatureRequestAllSigned = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestAllSignedSchema
>

export const EventCallbackSignatureRequestInvalidSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_invalid')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestInvalid' })

export type EventCallbackSignatureRequestInvalid = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestInvalidSchema
>

export const EventCallbackSignatureRequestEmailBounceSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_email_bounce')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestEmailBounce' })

export type EventCallbackSignatureRequestEmailBounce = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestEmailBounceSchema
>

export const EventCallbackSignatureRequestRemindSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_remind')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestRemind' })

export type EventCallbackSignatureRequestRemind = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestRemindSchema
>

export const EventCallbackSignatureRequestIncompleteQesSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_incomplete_qes')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestIncompleteQes' })

export type EventCallbackSignatureRequestIncompleteQes = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestIncompleteQesSchema
>

export const EventCallbackSignatureRequestDestroyedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_destroyed')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestDestroyed' })

export type EventCallbackSignatureRequestDestroyed = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestDestroyedSchema
>

export const EventCallbackSignatureRequestCanceledSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_canceled')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestCanceled' })

export type EventCallbackSignatureRequestCanceled = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestCanceledSchema
>

export const EventCallbackSignatureRequestDeclinedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_declined')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestDeclined' })

export type EventCallbackSignatureRequestDeclined = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestDeclinedSchema
>

export const EventCallbackSignatureRequestExpiredSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_expired')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestExpired' })

export type EventCallbackSignatureRequestExpired = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestExpiredSchema
>

export const EventCallbackSignatureRequestReassignedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_reassigned')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestReassigned' })

export type EventCallbackSignatureRequestReassigned = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestReassignedSchema
>

export const EventCallbackSignatureRequestPreparedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('signature_request_prepared')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignatureRequestPrepared' })

export type EventCallbackSignatureRequestPrepared = Schema.Schema.Type<
  typeof EventCallbackSignatureRequestPreparedSchema
>

export const EventCallbackAccountConfirmedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({
      event_type: Schema.optionalKey(Schema.Literal('account_confirmed')),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  account: Schema.optionalKey(AccountResponseSchema),
}).annotate({ identifier: 'EventCallbackAccountConfirmed' })

export type EventCallbackAccountConfirmed = Schema.Schema.Type<
  typeof EventCallbackAccountConfirmedSchema
>

export const EventCallbackUnknownErrorSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('unknown_error')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackUnknownError' })

export type EventCallbackUnknownError = Schema.Schema.Type<typeof EventCallbackUnknownErrorSchema>

export const EventCallbackFileErrorSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('file_error')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFileError' })

export type EventCallbackFileError = Schema.Schema.Type<typeof EventCallbackFileErrorSchema>

export const EventCallbackTemplateCreatedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('template_created')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  template: Schema.optionalKey(TemplateResponseSchema),
}).annotate({ identifier: 'EventCallbackTemplateCreated' })

export type EventCallbackTemplateCreated = Schema.Schema.Type<
  typeof EventCallbackTemplateCreatedSchema
>

export const EventCallbackTemplateErrorSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('template_error')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  template: Schema.optionalKey(TemplateResponseSchema),
}).annotate({ identifier: 'EventCallbackTemplateError' })

export type EventCallbackTemplateError = Schema.Schema.Type<typeof EventCallbackTemplateErrorSchema>

export const EventCallbackSignUrlInvalidSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('sign_url_invalid')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  signature_request: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackSignUrlInvalid' })

export type EventCallbackSignUrlInvalid = Schema.Schema.Type<
  typeof EventCallbackSignUrlInvalidSchema
>

export const EventCallbackCallbackTestSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('callback_test')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'EventCallbackCallbackTest' })

export type EventCallbackCallbackTest = Schema.Schema.Type<typeof EventCallbackCallbackTestSchema>

export const EventCallbackFaxReceivedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('fax_received')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  transmission: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFaxReceived' })

export type EventCallbackFaxReceived = Schema.Schema.Type<typeof EventCallbackFaxReceivedSchema>

export const EventCallbackFaxSentSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('fax_sent')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  transmission: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFaxSent' })

export type EventCallbackFaxSent = Schema.Schema.Type<typeof EventCallbackFaxSentSchema>

export const EventCallbackFaxOnHoldSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('fax_on_hold')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  transmission: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFaxOnHold' })

export type EventCallbackFaxOnHold = Schema.Schema.Type<typeof EventCallbackFaxOnHoldSchema>

export const EventCallbackFaxBusySchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('fax_busy')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  transmission: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFaxBusy' })

export type EventCallbackFaxBusy = Schema.Schema.Type<typeof EventCallbackFaxBusySchema>

export const EventCallbackFaxNoAnswerSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('fax_no_answer')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  transmission: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFaxNoAnswer' })

export type EventCallbackFaxNoAnswer = Schema.Schema.Type<typeof EventCallbackFaxNoAnswerSchema>

export const EventCallbackFaxDisconnectedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('fax_disconnected')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  transmission: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFaxDisconnected' })

export type EventCallbackFaxDisconnected = Schema.Schema.Type<
  typeof EventCallbackFaxDisconnectedSchema
>

export const EventCallbackFaxBlacklistedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventCallbackRequestEventSchema
    const M1 = Schema.Struct({ event_type: Schema.optionalKey(Schema.Literal('fax_blacklisted')) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  transmission: Schema.optionalKey(SignatureRequestResponseSchema),
}).annotate({ identifier: 'EventCallbackFaxBlacklisted' })

export type EventCallbackFaxBlacklisted = Schema.Schema.Type<
  typeof EventCallbackFaxBlacklistedSchema
>

export const EventCallbackPayloadSchema = Schema.Union([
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
  .annotate({
    description:
      'JSON payload delivered for a webhook event. The concrete shape is selected by `event.event_type`.',
  })
  .annotate({ identifier: 'EventCallbackPayload' })

export type EventCallbackPayload = Schema.Schema.Type<typeof EventCallbackPayloadSchema>

export const IdempotencyKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
)

export const XRateLimitLimitHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [100] }),
  ),
)
export const XRateLimitRemainingHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [99] }),
  ),
)
export const XRatelimitResetHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1430170900] }),
  ),
)
export const IdempotentReplayedHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.Boolean))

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
      schema: resolver(Schema.toStandardSchemaV1(EventCallbackRequestSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(EventCallbackRequestSchema)),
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
        Schema.toStandardSchemaV1(
          Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Hello API Event Received')),
          ),
        ),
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
