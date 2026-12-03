import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator('json', TemplateAddUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create',
    sValidator('json', TemplateCreateRequestSchema),
    sValidator(
      'form',
      v.object({
        files: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
        cc_roles: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
        merge_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
          v.pipe(
            v.string(),
            v.description('The title you want to assign to the SignatureRequest.'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create_embedded_draft',
    sValidator('json', TemplateCreateEmbeddedDraftRequestSchema),
    sValidator(
      'form',
      v.object({
        files: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
        cc_roles: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
          v.description(
            'Provide users the ability to review/edit the template subject and message.',
          ),
        ),
        form_field_groups: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
        merge_fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
          v.pipe(
            v.string(),
            v.description('The title you want to assign to the SignatureRequest.'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/delete/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator('query', v.partial(v.object({ file_type: v.picklist(['pdf', 'zip']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_data_uri/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_file_url/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/list',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/remove_user/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator('json', TemplateRemoveUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/update_files/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator('json', TemplateUpdateFilesRequestSchema),
    sValidator(
      'form',
      v.object({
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
