import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubMergeFieldSchema,
  TemplateAddUserRequestSchema,
  TemplateCreateRequestSchema,
  TemplateCreateEmbeddedDraftRequestSchema,
  TemplateRemoveUserRequestSchema,
  TemplateUpdateFilesRequestSchema,
  ErrorResponseSchema,
  FileResponseSchema,
  FileResponseDataUriSchema,
  TemplateCreateResponseSchema,
  TemplateCreateEmbeddedDraftResponseSchema,
  TemplateGetResponseSchema,
  TemplateListResponseSchema,
  TemplateUpdateFilesResponseSchema,
} from '../components'

export const templateHandler = new Hono()
  .post(
    '/template/add_user/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Add User to Template',
      description:
        'Gives the specified Account access to the specified Template. The specified Account must be a part of your Team.',
      operationId: 'templateAddUser',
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
              schema: resolver(Schema.toStandardSchemaV1(TemplateGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateAddUserResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TemplateAddUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create',
    describeRoute({
      tags: ['Template'],
      summary: 'Create Template',
      description:
        'Creates a template that can be used in future signature requests.\n\nIf `client_id` is provided, the template will be created as an embedded template. Embedded templates can be used for embedded signature requests and can be edited later by generating a new `edit_url` with [/embedded/edit_url/{template_id}](/api/reference/operation/embeddedEditUrl/).\n\nTemplate creation may complete asynchronously after the initial request is accepted. It is recommended that a callback be implemented to listen for the callback event. A `template_created` event indicates the template is ready to use, while a `template_error` event indicates there was a problem while creating the template. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.',
      operationId: 'templateCreate',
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
              schema: resolver(Schema.toStandardSchemaV1(TemplateCreateResponseSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateCreateResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(TemplateCreateRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          files: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          allow_reassign: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
            }),
          attachments: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  instructions: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The instructions for uploading the attachment.',
                    }),
                  ),
                  name: Schema.String.annotate({ description: 'The name of attachment.' }),
                  required: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                    .annotate({ description: 'Determines if the attachment must be uploaded.' }),
                  signer_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                    }),
                }),
              ),
            ),
          ).annotate({ description: 'A list describing the attachments' }),
          cc_roles: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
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
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubFormFieldGroupSchema)),
            ).annotate({
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: 'Must be unique across all defined rules.',
                  }),
                  trigger_operator: Schema.String.pipe(
                    Schema.withDecodingDefaultType(Effect.succeed('AND')),
                  ).annotate({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  }),
                  triggers: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({
                            description:
                              'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                          }),
                          operator: Schema.Literals(['any', 'is', 'match', 'none', 'not']).annotate(
                            {
                              description:
                                'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                            },
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            }),
                          ),
                          values: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ).annotate({
                              description:
                                '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            }),
                          ),
                        }),
                      ).check(Schema.isBetweenLength(1, 1)),
                    ),
                  ).annotate({
                    description:
                      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  }),
                  actions: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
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
                          hidden: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                            }),
                          type: Schema.Literals([
                            'change-field-visibility',
                            'change-group-visibility',
                          ]),
                        }),
                      ).check(Schema.isMinLength(1)),
                    ),
                  ).annotate({
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  }),
                }),
              ),
            ),
          ).annotate({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          }),
          form_fields_per_document: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  document_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                    }),
                  api_id: Schema.String.annotate({
                    description:
                      'An identifier for the field that is unique across all documents in the request.',
                  }),
                  height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'Size of the field in pixels.' }),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Display name for the field.' }),
                  ),
                  page: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt()),
                        ),
                      ),
                    ).annotate({
                      description:
                        'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                    }),
                  ),
                  required: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Whether this field is required.' }),
                  signer: Schema.String.annotate({
                    description:
                      'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                  }),
                  type: Schema.String,
                  width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'Size of the field in pixels.' }),
                  x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'Location coordinates of the field in pixels.' }),
                  y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'Location coordinates of the field in pixels.' }),
                }).annotate({
                  description:
                    'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                }),
              ),
            ),
          ).annotate({
            description:
              'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
          }),
          merge_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubMergeFieldSchema)),
            ).annotate({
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
          signer_roles: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The role name of the signer that will be displayed when the template is used to create a signature request.',
                    }),
                  ),
                  order: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt()),
                        ),
                      ),
                    ).annotate({
                      description: 'The order in which this signer role is required to sign.',
                    }),
                  ),
                }),
              ),
            ),
          ).annotate({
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
          test_mode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
            }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          use_preexisting_fields: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
            }),
          ignore_text_tags_extraction_errors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/create_embedded_draft',
    describeRoute({
      tags: ['Template'],
      summary: 'Create Embedded Template Draft',
      description:
        "The first step in an embedded template workflow. Creates a draft template that can then be further set up in the template 'edit' stage.",
      operationId: 'templateCreateEmbeddedDraft',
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
              schema: resolver(
                Schema.toStandardSchemaV1(TemplateCreateEmbeddedDraftResponseSchema),
              ),
              examples: {
                example: { $ref: '#/components/examples/TemplateCreateEmbeddedDraftResponse' },
              },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(TemplateCreateEmbeddedDraftRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          files: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Use `file_urls[]` to have Dropbox Sign download the file(s) to send for signature.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          allow_ccs: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                'This allows the requester to specify whether the user is allowed to provide email addresses to CC when creating a template.',
            }),
          allow_reassign: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Allows signers to reassign their signature requests to other signers if set to `true`. Defaults to `false`.\n\n**NOTE:** Only available for Premium plan and higher.',
            }),
          attachments: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  instructions: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The instructions for uploading the attachment.',
                    }),
                  ),
                  name: Schema.String.annotate({ description: 'The name of attachment.' }),
                  required: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                    .annotate({ description: 'Determines if the attachment must be uploaded.' }),
                  signer_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({
                      description:
                        "The signer's index in the `signers` parameter (0-based indexing).\n\n**NOTE:** Only one signer can be assigned per attachment.",
                    }),
                }),
              ),
            ),
          ).annotate({ description: 'A list describing the attachments' }),
          cc_roles: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'The CC roles that must be assigned when using the template to send a signature request',
            }),
          ),
          client_id: Schema.String.annotate({
            description:
              "Client id of the app you're using to create this draft. Used to apply the branding and callback url defined for the app.",
          }),
          editor_options: Schema.Struct({
            allow_edit_signers: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({ description: 'Allows requesters to edit the list of signers' }),
            allow_edit_documents: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description: 'Allows requesters to edit documents, including delete and add',
              }),
          }).annotate({
            description:
              'This allows the requester to specify editor options when a preparing a document',
          }),
          field_options: Schema.optionalKey(SubFieldOptionsSchema),
          force_signer_roles: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'Provide users the ability to review/edit the template signer roles.',
            }),
          force_subject_message: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Provide users the ability to review/edit the template subject and message.',
            }),
          form_field_groups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubFormFieldGroupSchema)),
            ).annotate({
              description:
                'Group information for fields defined in `form_fields_per_document`. String-indexed JSON array with `group_label` and `requirement` keys. `form_fields_per_document` must contain fields referencing a group defined in `form_field_groups`.',
            }),
          ),
          form_field_rules: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: 'Must be unique across all defined rules.',
                  }),
                  trigger_operator: Schema.String.pipe(
                    Schema.withDecodingDefaultType(Effect.succeed('AND')),
                  ).annotate({
                    description:
                      'Currently only `AND` is supported. Support for `OR` is being worked on.',
                  }),
                  triggers: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({
                            description:
                              'Must reference the `api_id` of an existing field defined within `form_fields_per_document`. Trigger and action fields and groups must belong to the same signer.',
                          }),
                          operator: Schema.Literals(['any', 'is', 'match', 'none', 'not']).annotate(
                            {
                              description:
                                'Different field types allow different `operator` values:\n- Field type of **text**:\n  - **is**: exact match\n  - **not**: not exact match\n  - **match**: regular expression, without /. Example:\n    - OK `[a-zA-Z0-9]`\n    - Not OK `/[a-zA-Z0-9]/`\n- Field type of **dropdown**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n  - **any**: exact match, array of values.\n  - **none**: not exact match, array of values.\n- Field type of **checkbox**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value\n- Field type of **radio**:\n  - **is**: exact match, single value\n  - **not**: not exact match, single value',
                            },
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '**value** or **values** is required, but not both.\n\nThe value to match against **operator**.\n\n- When **operator** is one of the following, **value** must be `String`:\n  - `is`\n  - `not`\n  - `match`\n\nOtherwise,\n- **checkbox**: When **type** of trigger is **checkbox**, **value** must be `0` or `1`\n- **radio**: When **type** of trigger is **radio**, **value** must be `1`',
                            }),
                          ),
                          values: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ).annotate({
                              description:
                                '**values** or **value** is required, but not both.\n\nThe values to match against **operator** when it is one of the following:\n\n- `any`\n- `none`',
                            }),
                          ),
                        }),
                      ).check(Schema.isBetweenLength(1, 1)),
                    ),
                  ).annotate({
                    description:
                      'An array of trigger definitions, the "if this" part of "**if this**, then that". Currently only a single trigger per rule is allowed.',
                  }),
                  actions: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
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
                          hidden: Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '`true` to hide the target field when rule is satisfied, otherwise `false`.',
                            }),
                          type: Schema.Literals([
                            'change-field-visibility',
                            'change-group-visibility',
                          ]),
                        }),
                      ).check(Schema.isMinLength(1)),
                    ),
                  ).annotate({
                    description:
                      'An array of action definitions, the "then that" part of "if this, **then that**". Any number of actions may be attached to a single rule.',
                  }),
                }),
              ),
            ),
          ).annotate({
            description:
              'Conditional Logic rules for fields defined in `form_fields_per_document`.',
          }),
          form_fields_per_document: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    document_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({
                        description:
                          'Represents the integer index of the `file` or `file_url` document the field should be attached to.',
                      }),
                    api_id: Schema.String.annotate({
                      description:
                        'An identifier for the field that is unique across all documents in the request.',
                    }),
                    height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ description: 'Size of the field in pixels.' }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Display name for the field.' }),
                    ),
                    page: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ).annotate({
                        description:
                          'Page in the document where the field should be placed (requires documents be PDF files).\n\n- When the page number parameter is supplied, the API will use the new coordinate system.\n- Check out the differences between both [coordinate systems](https://faq.hellosign.com/hc/en-us/articles/217115577) and how to use them.',
                      }),
                    ),
                    required: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({ description: 'Whether this field is required.' }),
                    signer: Schema.String.annotate({
                      description:
                        'Signer index identified by the offset in the signers parameter (0-based indexing), indicating which signer should fill out the field.\n\n**NOTE:** To set the value of the field as the preparer you must set this to `me_now`\n\n**NOTE:** If type is `text-merge` or `checkbox-merge`, you must set this to sender in order to use pre-filled data.',
                    }),
                    type: Schema.String,
                    width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ description: 'Size of the field in pixels.' }),
                    x: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ description: 'Location coordinates of the field in pixels.' }),
                    y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ description: 'Location coordinates of the field in pixels.' }),
                  }).annotate({
                    description:
                      'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
                  }),
                ),
              ),
            ).annotate({
              description:
                'The fields that should appear on the document, expressed as an array of objects. (For more details you can read about it here: [Using Form Fields per Document](/docs/openapi/form-fields-per-document).)\n\n**NOTE:** Fields like **text**, **dropdown**, **checkbox**, **radio**, and **hyperlink** have additional required and optional parameters. Check out the list of [additional parameters](/api/reference/constants/#form-fields-per-document) for these field types.\n\n* Text Field use `SubFormFieldsPerDocumentText`\n* Dropdown Field use `SubFormFieldsPerDocumentDropdown`\n* Hyperlink Field use `SubFormFieldsPerDocumentHyperlink`\n* Checkbox Field use `SubFormFieldsPerDocumentCheckbox`\n* Radio Field use `SubFormFieldsPerDocumentRadio`\n* Signature Field use `SubFormFieldsPerDocumentSignature`\n* Date Signed Field use `SubFormFieldsPerDocumentDateSigned`\n* Initials Field use `SubFormFieldsPerDocumentInitials`\n* Text Merge Field use `SubFormFieldsPerDocumentTextMerge`\n* Checkbox Merge Field use `SubFormFieldsPerDocumentCheckboxMerge`',
            }),
          ),
          merge_fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(SubMergeFieldSchema)),
            ).annotate({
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
          show_preview: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'This allows the requester to enable the editor/preview experience.\n\n- `show_preview=true`: Allows requesters to enable the editor/preview experience.\n- `show_preview=false`: Allows requesters to disable the editor/preview experience.',
            }),
          show_progress_stepper: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description:
                'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
            }),
          signer_roles: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The role name of the signer that will be displayed when the template is used to create a signature request.',
                      }),
                    ),
                    order: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ).annotate({
                        description: 'The order in which this signer role is required to sign.',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({
              description:
                'An array of the designated signer roles that must be specified when sending a SignatureRequest using this Template.',
            }),
          ),
          skip_me_now: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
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
          test_mode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
            }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title you want to assign to the SignatureRequest.',
            }),
          ),
          use_preexisting_fields: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Enable the detection of predefined PDF fields by setting the `use_preexisting_fields` to `true` (defaults to disabled, or `false`).',
            }),
          ignore_text_tags_extraction_errors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Sent with a value of `true` to ignore the validation errors from text tags extraction. Defaults to `false`.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/delete/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Delete Template',
      description: 'Completely deletes the template specified from the account.',
      operationId: 'templateDelete',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: { 'application/json': {} },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Get Template Files',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a PDF or ZIP file.\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      operationId: 'templateFiles',
      responses: {
        '200': {
          description: 'successful operation',
          headers: {
            'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
            'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
            'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
          },
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '422_example': { $ref: '#/components/examples/Error422Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_type: Schema.optionalKey(Schema.Literals(['pdf', 'zip'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_data_uri/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Get Template Files as Data Uri',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      operationId: 'templateFilesAsDataUri',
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
              schema: resolver(Schema.toStandardSchemaV1(FileResponseDataUriSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateFilesResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '422_example': { $ref: '#/components/examples/Error422Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/files_as_file_url/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Get Template Files as File Url',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a url to the file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      operationId: 'templateFilesAsFileUrl',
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
              schema: resolver(Schema.toStandardSchemaV1(FileResponseSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateFilesResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '422_example': { $ref: '#/components/examples/Error422Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force_download: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Get Template',
      description: 'Returns the Template specified by the `template_id` parameter.',
      operationId: 'templateGet',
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
              schema: resolver(Schema.toStandardSchemaV1(TemplateGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateGetResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template/list',
    describeRoute({
      tags: ['Template'],
      summary: 'List Templates',
      description:
        'Returns a list of the Templates that are accessible by you.\n\nTake a look at our [search guide](/api/reference/search/) to learn more about querying templates.',
      operationId: 'templateList',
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
              schema: resolver(Schema.toStandardSchemaV1(TemplateListResponseSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateListResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '409_example': { $ref: '#/components/examples/Error409Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/remove_user/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Remove User from Template',
      description: "Removes the specified Account's access to the specified Template.",
      operationId: 'templateRemoveUser',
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
              schema: resolver(Schema.toStandardSchemaV1(TemplateGetResponseSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateRemoveUserResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
              examples: {
                '400_example': { $ref: '#/components/examples/Error400Response' },
                '401_example': { $ref: '#/components/examples/Error401Response' },
                '402_example': { $ref: '#/components/examples/Error402Response' },
                '403_example': { $ref: '#/components/examples/Error403Response' },
                '429_example': { $ref: '#/components/examples/Error429Response' },
                '404_example': { $ref: '#/components/examples/Error404Response' },
                '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
              },
            },
          },
        },
      },
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TemplateRemoveUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/update_files/:template_id',
    describeRoute({
      tags: ['Template'],
      summary: 'Update Template Files',
      description:
        'Overlays a new file with the overlay of an existing template. The new file(s) must:\n\n1. have the same or higher page count\n2. the same orientation as the file(s) being replaced.\n\nThis will not overwrite or in any way affect the existing template. Both the existing template and new template will be available for use after executing this endpoint. Also note that this will decrement your template quota.\n\nOverlaying new files is asynchronous and a successful call to this endpoint will return 200 OK response if the request passes initial validation checks.\n\nIt is recommended that a callback be implemented to listen for the callback event. A `template_created` event will be sent when the files are updated or a `template_error` event will be sent if there was a problem while updating the files. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.\n\nIf the page orientation or page count is different from the original template document, we will notify you with a `template_error` [callback event](https://app.hellosign.com/api/eventsAndCallbacksWalkthrough).',
      operationId: 'templateUpdateFiles',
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
              schema: resolver(Schema.toStandardSchemaV1(TemplateUpdateFilesResponseSchema)),
              examples: { example: { $ref: '#/components/examples/TemplateUpdateFilesResponse' } },
            },
          },
        },
        '4XX': {
          description: 'failed_operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TemplateUpdateFilesRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description: "Client id of the app you're using to update this template.",
            }),
          ),
          files: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ).annotate({
              description:
                'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
            }),
          ),
          file_urls: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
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
          test_mode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
