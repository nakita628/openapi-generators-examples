import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SubCCSchema,
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubUnclaimedDraftTemplateSignerSchema,
  UnclaimedDraftCreateRequestSchema,
  UnclaimedDraftCreateEmbeddedRequestSchema,
  UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  UnclaimedDraftEditAndResendRequestSchema,
  ErrorResponseSchema,
  UnclaimedDraftCreateResponseSchema,
} from '../components'

export const unclaimedDraftHandler = new Hono()
  .post(
    '/unclaimed_draft/create',
    describeRoute({
      tags: ['Unclaimed Draft'],
      summary: 'Create Unclaimed Draft',
      description:
        'Creates a new Draft that can be claimed using the claim URL. The first authenticated user to access the URL will claim the Draft and will be shown either the "Sign and send" or the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a 404.',
      operationId: 'unclaimedDraftCreate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(UnclaimedDraftCreateResponseSchema),
              examples: { example: { $ref: '#/components/examples/UnclaimedDraftCreateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('json', UnclaimedDraftCreateRequestSchema),
    validator(
      'form',
      type({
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unclaimed_draft/create_embedded',
    describeRoute({
      tags: ['Unclaimed Draft'],
      summary: 'Create Embedded Unclaimed Draft',
      description:
        'Creates a new Draft that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
      operationId: 'unclaimedDraftCreateEmbedded',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(UnclaimedDraftCreateResponseSchema),
              examples: {
                example: { $ref: '#/components/examples/UnclaimedDraftCreateEmbeddedResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('json', UnclaimedDraftCreateEmbeddedRequestSchema),
    validator(
      'form',
      type({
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
        'populate_auto_fill_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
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
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unclaimed_draft/create_embedded_with_template',
    describeRoute({
      tags: ['Unclaimed Draft'],
      summary: 'Create Embedded Unclaimed Draft with Template',
      description:
        'Creates a new Draft with a previously saved template(s) that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
      operationId: 'unclaimedDraftCreateEmbeddedWithTemplate',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(UnclaimedDraftCreateResponseSchema),
              examples: {
                example: {
                  $ref: '#/components/examples/UnclaimedDraftCreateEmbeddedWithTemplateResponse',
                },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    }),
    validator('json', UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema),
    validator(
      'form',
      type({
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
        'populate_auto_fill_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Controls whether [auto fill fields](https://faq.hellosign.com/hc/en-us/articles/360051467511-Auto-Fill-Fields) can automatically populate a signer's information during signing.\n\n**NOTE:** Keep your signer's information safe by ensuring that the _signer on your signature request is the intended party_ before using this feature.",
          ),
        'allow_ccs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'This allows the requester to specify whether the user is allowed to provide email addresses to CC when claiming the draft.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/unclaimed_draft/edit_and_resend/:signature_request_id',
    describeRoute({
      tags: ['Unclaimed Draft'],
      summary: 'Edit and Resend Unclaimed Draft',
      description:
        "Creates a new signature request from an embedded request that can be edited prior to being sent to the recipients. Parameter `test_mode` can be edited prior to request. Signers can be edited in embedded editor. Requester's email address will remain unchanged if `requester_email_address` parameter is not set.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.",
      operationId: 'unclaimedDraftEditAndResend',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/json': {
              schema: resolver(UnclaimedDraftCreateResponseSchema),
              examples: { example: { $ref: '#/components/examples/UnclaimedDraftEditAndResend' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(ErrorResponseSchema),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '410_example': { $ref: '#/components/examples/Error410Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    }),
    validator('param', type({ signature_request_id: 'string' })),
    validator('json', UnclaimedDraftEditAndResendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
