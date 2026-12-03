import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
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
              description:
                'Conditional Logic rules for fields defined in `form_fields_per_document`.',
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
                    required: z
                      .stringbool()
                      .meta({ description: 'Whether this field is required.' }),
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: 'Size of the field in pixels.' }),
                    x: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: 'Location coordinates of the field in pixels.' }),
                    y: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
            .meta({
              description: 'The custom message in the email that will be sent to the signers.',
            })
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
                  email_address: z
                    .email()
                    .meta({ description: 'The email address of the signer.' }),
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
      z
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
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
                .meta({
                  description: 'Allows requesters to edit documents, including delete and add',
                })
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
            .meta({
              description: 'Provide users the ability to review/edit the subject and message.',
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
              description:
                'Conditional Logic rules for fields defined in `form_fields_per_document`.',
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
                    required: z
                      .stringbool()
                      .meta({ description: 'Whether this field is required.' }),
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: 'Size of the field in pixels.' }),
                    x: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: 'Location coordinates of the field in pixels.' }),
                    y: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
            .meta({
              description: 'The custom message in the email that will be sent to the signers.',
            })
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
                  email_address: z
                    .email()
                    .meta({ description: 'The email address of the signer.' }),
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
      z.object({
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
        ccs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubCCSchema),
          )
          .meta({
            description:
              'Add CC email recipients. Required when a CC role exists for the Template.',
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
              .meta({
                description: 'Allows requesters to edit documents, including delete and add',
              })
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
          .meta({
            description: 'Provide users the ability to review/edit the template signer roles.',
          })
          .exactOptional(),
        force_subject_message: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Provide users the ability to review/edit the template subject and message.',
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
          .meta({
            description: 'The custom message in the email that will be sent to the signers.',
          })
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
    validator('param', z.object({ signature_request_id: z.string() })),
    validator('json', UnclaimedDraftEditAndResendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
