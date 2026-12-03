import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metadataTemplatesHandler = new Hono()
  .get(
    '/metadata_templates',
    sValidator('query', type({ metadata_instance_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/enterprise',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema', (c) => { throw new Error('Not implemented') })
  .delete('/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema', (c) => { throw new Error('Not implemented') })
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    sValidator(
      'json',
      type(
        type({
          data: type({
            'classification?': type({
              'classificationDefinition?': type('string').describe(
                'A longer description of the classification.',
              ),
              'colorID?': type('number').describe(
                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
              ),
            }).describe('Additional details for the classification.'),
            key: type('string').describe(
              'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
            ),
          }).describe('The details of the classification to add.'),
          fieldKey: type('string').describe('`Box__Security__Classification__Key`'),
          op: type('string').describe('`addEnumOption`'),
        }).describe('A single classification to add to the enterprise.'),
      )
        .array()
        .describe(
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#delete',
    sValidator(
      'json',
      type(
        type({
          enumOptionKey: type('string').describe('The label of the classification to remove.'),
          fieldKey: type('string').describe('`Box__Security__Classification__Key`'),
          op: type('string').describe('`removeEnumOption`'),
        }).describe('A single classification to remove.'),
      )
        .array()
        .describe('An array that contains one or more classifications to remove.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    sValidator(
      'json',
      type(
        type({
          data: type({
            'classification?': type({
              'classificationDefinition?': type('string').describe(
                'A longer description of the classification.',
              ),
              'colorID?': type('number').describe(
                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
              ),
            }).describe('Additional details for the classification.'),
            key: type('string').describe(
              'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
            ),
          }).describe('The details of the updated classification.'),
          enumOptionKey: type('string').describe(
            'The original label of the classification to change.',
          ),
          fieldKey: type('string').describe('`Box__Security__Classification__Key`'),
          op: type('string').describe('`editEnumOption`'),
        }).describe('A single classification to update.'),
      )
        .array()
        .describe('An array that contains one or more classifications to update.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/global',
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema',
    sValidator(
      'json',
      type({
        'copyInstanceOnItemCopy?': type('boolean').describe(
          'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
        ),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The display name of the template.'),
        'fields?': type(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('A description of the field. This is not shown to the user.'),
            displayName: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe(
                'The display name of the field as it is shown to the user in the web and\nmobile apps.',
              ),
            'hidden?': type('boolean').describe(
              'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
            ),
            key: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
              ),
            'options?': type(
              type({
                key: type('string').describe(
                  'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                ),
              }).describe(
                'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
              ),
            )
              .array()
              .describe(
                'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
              ),
            type: type("'string' | 'float' | 'date' | 'enum' | 'multiSelect'").describe(
              'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
            ),
          }).describe(
            'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
          ),
        )
          .array()
          .describe(
            'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
          ),
        'hidden?': type('boolean').describe(
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        ),
        scope: type('string').describe(
          "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
        ),
        'templateKey?': type('string')
          .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema#classifications',
    sValidator(
      'json',
      type({
        'copyInstanceOnItemCopy?': type('boolean').describe('`false`'),
        displayName: type("'Classification'").describe('`Classification`'),
        'fields?': type(
          type({
            'displayName?': type("'Classification'").describe('`Classification`'),
            'hidden?': type('boolean').describe('`false`'),
            'key?': type("'Box__Security__Classification__Key'").describe(
              '`Box__Security__Classification__Key`',
            ),
            'options?': type(
              type({
                'key?': type('string').describe(
                  'The display name and key this classification. This\nwill be show in the Box UI.',
                ),
                'staticConfig?': type({
                  'classification?': type({
                    'classificationDefinition?': type('string').describe(
                      'A longer description of the classification.',
                    ),
                    'colorID?': type('number').describe(
                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                    ),
                  }).describe('Additional information about the classification.'),
                }).describe('Additional information about the classification.'),
              }).describe('An individual classification.'),
            )
              .array()
              .describe('The actual list of classifications that are present on\nthis template.'),
            'type?': type("'enum'").describe('`enum`'),
          }).describe('The `enum` field which holds all the valid classification\nvalues.'),
        )
          .array()
          .describe(
            'The classification template holds one field, which holds\nall the valid classification values.',
          ),
        'hidden?': type('boolean').describe('`false`'),
        scope: type("'enterprise'").describe(
          'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
        ),
        'templateKey?': type("'securityClassification-6VMVochwUWo'").describe(
          '`securityClassification-6VMVochwUWo`',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:scope/:template_key/schema',
    sValidator('param', type({ scope: "'global' | 'enterprise'", template_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/:scope/:template_key/schema',
    sValidator('param', type({ scope: "'global' | 'enterprise'", template_key: 'string' })),
    sValidator(
      'json',
      type(
        type({
          'data?': type({
            '[string]': type('string').describe('The value of a custom data entry.'),
          }).describe(
            'The data for the operation. This will vary depending on the\noperation being performed.',
          ),
          'enumOptionKey?': type('string').describe(
            'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
          ),
          'enumOptionKeys?': type('string[]').describe(
            'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
          ),
          'fieldKey?': type('string').describe(
            'For operations that affect a single field this defines the key of\nthe field that is affected.',
          ),
          'fieldKeys?': type('string[]').describe(
            'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
          ),
          'multiSelectOptionKey?': type('string').describe(
            'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
          ),
          'multiSelectOptionKeys?': type('string[]').describe(
            'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
          ),
          op: type(
            "'editTemplate' | 'addField' | 'reorderFields' | 'addEnumOption' | 'reorderEnumOptions' | 'reorderMultiSelectOptions' | 'addMultiSelectOption' | 'editField' | 'removeField' | 'editEnumOption' | 'removeEnumOption' | 'editMultiSelectOption' | 'removeMultiSelectOption'",
          ).describe(
            'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
          ),
        }).describe(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
        ),
      )
        .array()
        .describe(
          'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_templates/:scope/:template_key/schema',
    sValidator('param', type({ scope: "'global' | 'enterprise'", template_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:template_id',
    sValidator('param', type({ template_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
