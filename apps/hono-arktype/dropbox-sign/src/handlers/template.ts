import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ template_id: 'string' })),
    sValidator('json', TemplateAddUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create',
    sValidator('json', TemplateCreateRequestSchema),
    sValidator(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create_embedded_draft',
    sValidator('json', TemplateCreateEmbeddedDraftRequestSchema),
    sValidator(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/delete/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('query', type({ 'file_type?': "'pdf' | 'zip'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_data_uri/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_file_url/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator(
      'query',
      type({
        'force_download?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/template/:template_id', sValidator('param', type({ template_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/template/list',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/remove_user/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('json', TemplateRemoveUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/update_files/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    sValidator('json', TemplateUpdateFilesRequestSchema),
    sValidator(
      'form',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
