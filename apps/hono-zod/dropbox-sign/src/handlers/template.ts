import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubMergeFieldSchema,
  TemplateAddUserRequestSchema,
  TemplateCreateRequestSchema,
  TemplateCreateEmbeddedDraftRequestSchema,
  TemplateRemoveUserRequestSchema,
  TemplateUpdateFilesRequestSchema,
} from '../components'

export const templateHandler = new Hono()
  .post(
    '/template/add_user/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator('json', TemplateAddUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create',
    sValidator('json', TemplateCreateRequestSchema),
    sValidator(
      'form',
      z.object({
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create_embedded_draft',
    sValidator('json', TemplateCreateEmbeddedDraftRequestSchema),
    sValidator(
      'form',
      z.object({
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
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/delete/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator('query', z.object({ file_type: z.enum(['pdf', 'zip']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_data_uri/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_file_url/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'query',
      z.object({
        force_download: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/list',
    sValidator(
      'query',
      z.object({
        account_id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/remove_user/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator('json', TemplateRemoveUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/update_files/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator('json', TemplateUpdateFilesRequestSchema),
    sValidator(
      'form',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
