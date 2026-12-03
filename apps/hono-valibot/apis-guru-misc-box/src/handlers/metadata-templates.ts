import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const metadataTemplatesHandler = new Hono()
  .get(
    '/metadata_templates',
    sValidator(
      'query',
      v.object({
        metadata_instance_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/enterprise',
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema', (c) => { throw new Error('Not implemented') })
  .delete('/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema', (c) => { throw new Error('Not implemented') })
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              data: v.pipe(
                v.object({
                  classification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          classificationDefinition: v.pipe(
                            v.string(),
                            v.description('A longer description of the classification.'),
                            v.metadata({
                              examples: ['Sensitive information that must not be shared.'],
                            }),
                          ),
                          colorID: v.pipe(
                            v.number(),
                            v.description(
                              'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                            ),
                            v.metadata({ examples: [4] }),
                          ),
                        }),
                      ),
                      v.description('Additional details for the classification.'),
                    ),
                  ),
                  key: v.pipe(
                    v.string(),
                    v.description(
                      'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                    ),
                    v.metadata({ examples: ['Sensitive'] }),
                  ),
                }),
                v.description('The details of the classification to add.'),
              ),
              fieldKey: v.pipe(
                v.string(),
                v.description('`Box__Security__Classification__Key`'),
                v.metadata({ examples: ['Box__Security__Classification__Key'] }),
              ),
              op: v.pipe(
                v.string(),
                v.description('`addEnumOption`'),
                v.metadata({ examples: ['addEnumOption'] }),
              ),
            }),
            v.description('A single classification to add to the enterprise.'),
          ),
        ),
        v.description(
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#delete',
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              enumOptionKey: v.pipe(
                v.string(),
                v.description('The label of the classification to remove.'),
                v.metadata({ examples: ['Sensitive'] }),
              ),
              fieldKey: v.pipe(
                v.string(),
                v.description('`Box__Security__Classification__Key`'),
                v.metadata({ examples: ['Box__Security__Classification__Key'] }),
              ),
              op: v.pipe(
                v.string(),
                v.description('`removeEnumOption`'),
                v.metadata({ examples: ['removeEnumOption'] }),
              ),
            }),
            v.description('A single classification to remove.'),
          ),
        ),
        v.description('An array that contains one or more classifications to remove.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              data: v.pipe(
                v.object({
                  classification: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          classificationDefinition: v.pipe(
                            v.string(),
                            v.description('A longer description of the classification.'),
                            v.metadata({
                              examples: ['Sensitive information that must not be shared.'],
                            }),
                          ),
                          colorID: v.pipe(
                            v.number(),
                            v.description(
                              'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                            ),
                            v.metadata({ examples: [4] }),
                          ),
                        }),
                      ),
                      v.description('Additional details for the classification.'),
                    ),
                  ),
                  key: v.pipe(
                    v.string(),
                    v.description(
                      'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                    ),
                    v.metadata({ examples: ['Very Sensitive'] }),
                  ),
                }),
                v.description('The details of the updated classification.'),
              ),
              enumOptionKey: v.pipe(
                v.string(),
                v.description('The original label of the classification to change.'),
                v.metadata({ examples: ['Sensitive'] }),
              ),
              fieldKey: v.pipe(
                v.string(),
                v.description('`Box__Security__Classification__Key`'),
                v.metadata({ examples: ['Box__Security__Classification__Key'] }),
              ),
              op: v.pipe(
                v.string(),
                v.description('`editEnumOption`'),
                v.metadata({ examples: ['editEnumOption'] }),
              ),
            }),
            v.description('A single classification to update.'),
          ),
        ),
        v.description('An array that contains one or more classifications to update.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/global',
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema',
    sValidator(
      'json',
      v.object({
        copyInstanceOnItemCopy: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
          ),
          v.metadata({ examples: [true] }),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the template.'),
          v.metadata({ examples: ['Product Info'] }),
        ),
        fields: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  description: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(4096)),
                      v.description('A description of the field. This is not shown to the user.'),
                      v.metadata({ examples: ['The category'] }),
                    ),
                  ),
                  displayName: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(4096)),
                    v.description(
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    ),
                    v.metadata({ examples: ['Category'] }),
                  ),
                  hidden: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  ),
                  key: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description(
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    ),
                    v.metadata({ examples: ['category'] }),
                  ),
                  options: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description(
                                'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                              ),
                              v.metadata({ examples: ['Category 1'] }),
                            ),
                          }),
                          v.description(
                            'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                          ),
                        ),
                      ),
                      v.description(
                        'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                      ),
                    ),
                  ),
                  type: v.pipe(
                    v.picklist(['string', 'float', 'date', 'enum', 'multiSelect']),
                    v.description(
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                    ),
                    v.metadata({ examples: ['string'] }),
                  ),
                }),
                v.description(
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
                ),
              ),
            ),
            v.description(
              'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
            ),
          ),
        ),
        hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
          ),
          v.metadata({ examples: [true] }),
        ),
        scope: v.pipe(
          v.string(),
          v.description(
            "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/), v.maxCodePoints(64)),
            v.description(
              'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
            ),
            v.metadata({ examples: ['productInfo'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema#classifications',
    sValidator(
      'json',
      v.object({
        copyInstanceOnItemCopy: v.optional(
          v.pipe(v.boolean(), v.description('`false`'), v.metadata({ examples: [false] })),
        ),
        displayName: v.pipe(
          v.literal('Classification'),
          v.description('`Classification`'),
          v.metadata({ examples: ['Classification'] }),
        ),
        fields: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    displayName: v.pipe(
                      v.literal('Classification'),
                      v.description('`Classification`'),
                      v.metadata({ examples: ['Classification'] }),
                    ),
                    hidden: v.pipe(
                      v.boolean(),
                      v.description('`false`'),
                      v.metadata({ examples: [false] }),
                    ),
                    key: v.pipe(
                      v.literal('Box__Security__Classification__Key'),
                      v.description('`Box__Security__Classification__Key`'),
                      v.metadata({ examples: ['Box__Security__Classification__Key'] }),
                    ),
                    options: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              key: v.pipe(
                                v.string(),
                                v.description(
                                  'The display name and key this classification. This\nwill be show in the Box UI.',
                                ),
                                v.metadata({ examples: ['Sensitive'] }),
                              ),
                              staticConfig: v.pipe(
                                v.partial(
                                  v.object({
                                    classification: v.pipe(
                                      v.partial(
                                        v.object({
                                          classificationDefinition: v.pipe(
                                            v.string(),
                                            v.description(
                                              'A longer description of the classification.',
                                            ),
                                            v.metadata({ examples: ['Sensitive information'] }),
                                          ),
                                          colorID: v.pipe(
                                            v.number(),
                                            v.description(
                                              'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                            ),
                                            v.metadata({ examples: [4] }),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Additional information about the classification.',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Additional information about the classification.'),
                              ),
                            }),
                          ),
                          v.description('An individual classification.'),
                        ),
                      ),
                      v.description(
                        'The actual list of classifications that are present on\nthis template.',
                      ),
                    ),
                    type: v.pipe(
                      v.literal('enum'),
                      v.description('`enum`'),
                      v.metadata({ examples: ['enum'] }),
                    ),
                  }),
                ),
                v.description('The `enum` field which holds all the valid classification\nvalues.'),
              ),
            ),
            v.description(
              'The classification template holds one field, which holds\nall the valid classification values.',
            ),
          ),
        ),
        hidden: v.optional(
          v.pipe(v.boolean(), v.description('`false`'), v.metadata({ examples: [false] })),
        ),
        scope: v.pipe(
          v.literal('enterprise'),
          v.description(
            'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
          ),
          v.metadata({ examples: ['enterprise'] }),
        ),
        templateKey: v.optional(
          v.pipe(
            v.literal('securityClassification-6VMVochwUWo'),
            v.description('`securityClassification-6VMVochwUWo`'),
            v.metadata({ examples: ['securityClassification-6VMVochwUWo'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:scope/:template_key/schema',
    sValidator(
      'param',
      v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/:scope/:template_key/schema',
    sValidator(
      'param',
      v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              data: v.optional(
                v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.string(),
                      v.description('The value of a custom data entry.'),
                      v.metadata({ examples: ['Aaron Levie'] }),
                    ),
                  ),
                  v.description(
                    'The data for the operation. This will vary depending on the\noperation being performed.',
                  ),
                  v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
                ),
              ),
              enumOptionKey: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
                  ),
                  v.metadata({ examples: ['option1'] }),
                ),
              ),
              enumOptionKeys: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
                  ),
                  v.metadata({ examples: [['option1', 'option2', 'option3']] }),
                ),
              ),
              fieldKey: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'For operations that affect a single field this defines the key of\nthe field that is affected.',
                  ),
                  v.metadata({ examples: ['category'] }),
                ),
              ),
              fieldKeys: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
                  ),
                  v.metadata({ examples: [['category', 'name']] }),
                ),
              ),
              multiSelectOptionKey: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
                  ),
                  v.metadata({ examples: ['option1'] }),
                ),
              ),
              multiSelectOptionKeys: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
                  ),
                  v.metadata({ examples: [['option1', 'option2', 'option3']] }),
                ),
              ),
              op: v.pipe(
                v.picklist([
                  'editTemplate',
                  'addField',
                  'reorderFields',
                  'addEnumOption',
                  'reorderEnumOptions',
                  'reorderMultiSelectOptions',
                  'addMultiSelectOption',
                  'editField',
                  'removeField',
                  'editEnumOption',
                  'removeEnumOption',
                  'editMultiSelectOption',
                  'removeMultiSelectOption',
                ]),
                v.description(
                  'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                ),
                v.metadata({ examples: ['addEnumOption'] }),
              ),
            }),
            v.description(
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
            ),
          ),
        ),
        v.description(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_templates/:scope/:template_key/schema',
    sValidator(
      'param',
      v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
