import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const metadataTemplatesHandler = new Hono()
  .get(
    '/metadata_templates',
    tbValidator('query', Type.Object({ metadata_instance_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/enterprise',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema', (c) => { throw new Error('Not implemented') })
  .delete('/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema', (c) => { throw new Error('Not implemented') })
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            data: Type.Object(
              {
                classification: Type.Optional(
                  Type.Object(
                    {
                      classificationDefinition: Type.Optional(
                        Type.String({
                          description: 'A longer description of the classification.',
                          examples: ['Sensitive information that must not be shared.'],
                        }),
                      ),
                      colorID: Type.Optional(
                        Type.Number({
                          description:
                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                          examples: [4],
                        }),
                      ),
                    },
                    { description: 'Additional details for the classification.' },
                  ),
                ),
                key: Type.String({
                  description:
                    'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                  examples: ['Sensitive'],
                }),
              },
              { description: 'The details of the classification to add.' },
            ),
            fieldKey: Type.String({
              description: '`Box__Security__Classification__Key`',
              examples: ['Box__Security__Classification__Key'],
            }),
            op: Type.String({ description: '`addEnumOption`', examples: ['addEnumOption'] }),
          },
          { description: 'A single classification to add to the enterprise.' },
        ),
        {
          description:
            "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#delete',
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            enumOptionKey: Type.String({
              description: 'The label of the classification to remove.',
              examples: ['Sensitive'],
            }),
            fieldKey: Type.String({
              description: '`Box__Security__Classification__Key`',
              examples: ['Box__Security__Classification__Key'],
            }),
            op: Type.String({ description: '`removeEnumOption`', examples: ['removeEnumOption'] }),
          },
          { description: 'A single classification to remove.' },
        ),
        { description: 'An array that contains one or more classifications to remove.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            data: Type.Object(
              {
                classification: Type.Optional(
                  Type.Object(
                    {
                      classificationDefinition: Type.Optional(
                        Type.String({
                          description: 'A longer description of the classification.',
                          examples: ['Sensitive information that must not be shared.'],
                        }),
                      ),
                      colorID: Type.Optional(
                        Type.Number({
                          description:
                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                          examples: [4],
                        }),
                      ),
                    },
                    { description: 'Additional details for the classification.' },
                  ),
                ),
                key: Type.String({
                  description:
                    'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                  examples: ['Very Sensitive'],
                }),
              },
              { description: 'The details of the updated classification.' },
            ),
            enumOptionKey: Type.String({
              description: 'The original label of the classification to change.',
              examples: ['Sensitive'],
            }),
            fieldKey: Type.String({
              description: '`Box__Security__Classification__Key`',
              examples: ['Box__Security__Classification__Key'],
            }),
            op: Type.String({ description: '`editEnumOption`', examples: ['editEnumOption'] }),
          },
          { description: 'A single classification to update.' },
        ),
        { description: 'An array that contains one or more classifications to update.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/global',
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema',
    tbValidator(
      'json',
      Type.Object({
        copyInstanceOnItemCopy: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
            examples: [true],
            default: false,
          }),
        ),
        displayName: Type.String({
          maxLength: 4096,
          description: 'The display name of the template.',
          examples: ['Product Info'],
        }),
        fields: Type.Optional(
          Type.Array(
            Type.Object(
              {
                description: Type.Optional(
                  Type.String({
                    maxLength: 4096,
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  }),
                ),
                displayName: Type.String({
                  maxLength: 4096,
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                  examples: ['Category'],
                }),
                hidden: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  }),
                ),
                key: Type.String({
                  maxLength: 256,
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                  examples: ['category'],
                }),
                options: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        key: Type.String({
                          description:
                            'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                          examples: ['Category 1'],
                        }),
                      },
                      {
                        description:
                          'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      },
                    ),
                    {
                      description:
                        'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                    },
                  ),
                ),
                type: Type.Union(
                  [
                    Type.Literal('string'),
                    Type.Literal('float'),
                    Type.Literal('date'),
                    Type.Literal('enum'),
                    Type.Literal('multiSelect'),
                  ],
                  {
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                    examples: ['string'],
                  },
                ),
              },
              {
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
              },
            ),
            {
              description:
                'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
            },
          ),
        ),
        hidden: Type.Optional(
          Type.Boolean({
            description:
              'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
            examples: [true],
            default: false,
          }),
        ),
        scope: Type.String({
          description:
            "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
          examples: ['enterprise'],
        }),
        templateKey: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
            maxLength: 64,
            description:
              'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
            examples: ['productInfo'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema#classifications',
    tbValidator(
      'json',
      Type.Object({
        copyInstanceOnItemCopy: Type.Optional(
          Type.Boolean({ description: '`false`', examples: [false] }),
        ),
        displayName: Type.Literal('Classification', {
          description: '`Classification`',
          examples: ['Classification'],
        }),
        fields: Type.Optional(
          Type.Array(
            Type.Object(
              {
                displayName: Type.Optional(
                  Type.Literal('Classification', {
                    description: '`Classification`',
                    examples: ['Classification'],
                  }),
                ),
                hidden: Type.Optional(Type.Boolean({ description: '`false`', examples: [false] })),
                key: Type.Optional(
                  Type.Literal('Box__Security__Classification__Key', {
                    description: '`Box__Security__Classification__Key`',
                    examples: ['Box__Security__Classification__Key'],
                  }),
                ),
                options: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        key: Type.Optional(
                          Type.String({
                            description:
                              'The display name and key this classification. This\nwill be show in the Box UI.',
                            examples: ['Sensitive'],
                          }),
                        ),
                        staticConfig: Type.Optional(
                          Type.Object(
                            {
                              classification: Type.Optional(
                                Type.Object(
                                  {
                                    classificationDefinition: Type.Optional(
                                      Type.String({
                                        description: 'A longer description of the classification.',
                                        examples: ['Sensitive information'],
                                      }),
                                    ),
                                    colorID: Type.Optional(
                                      Type.Number({
                                        description:
                                          'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                        examples: [4],
                                      }),
                                    ),
                                  },
                                  {
                                    description: 'Additional information about the classification.',
                                  },
                                ),
                              ),
                            },
                            { description: 'Additional information about the classification.' },
                          ),
                        ),
                      },
                      { description: 'An individual classification.' },
                    ),
                    {
                      description:
                        'The actual list of classifications that are present on\nthis template.',
                    },
                  ),
                ),
                type: Type.Optional(
                  Type.Literal('enum', { description: '`enum`', examples: ['enum'] }),
                ),
              },
              { description: 'The `enum` field which holds all the valid classification\nvalues.' },
            ),
            {
              description:
                'The classification template holds one field, which holds\nall the valid classification values.',
            },
          ),
        ),
        hidden: Type.Optional(Type.Boolean({ description: '`false`', examples: [false] })),
        scope: Type.Literal('enterprise', {
          description:
            'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
          examples: ['enterprise'],
        }),
        templateKey: Type.Optional(
          Type.Literal('securityClassification-6VMVochwUWo', {
            description: '`securityClassification-6VMVochwUWo`',
            examples: ['securityClassification-6VMVochwUWo'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:scope/:template_key/schema',
    tbValidator(
      'param',
      Type.Object({
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/:scope/:template_key/schema',
    tbValidator(
      'param',
      Type.Object({
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            data: Type.Optional(
              Type.Record(
                Type.String(),
                Type.String({
                  description: 'The value of a custom data entry.',
                  examples: ['Aaron Levie'],
                }),
                {
                  description:
                    'The data for the operation. This will vary depending on the\noperation being performed.',
                  examples: [{ name: 'Aaron Levie' }],
                },
              ),
            ),
            enumOptionKey: Type.Optional(
              Type.String({
                description:
                  'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
                examples: ['option1'],
              }),
            ),
            enumOptionKeys: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
                examples: [['option1', 'option2', 'option3']],
              }),
            ),
            fieldKey: Type.Optional(
              Type.String({
                description:
                  'For operations that affect a single field this defines the key of\nthe field that is affected.',
                examples: ['category'],
              }),
            ),
            fieldKeys: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
                examples: [['category', 'name']],
              }),
            ),
            multiSelectOptionKey: Type.Optional(
              Type.String({
                description:
                  'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
                examples: ['option1'],
              }),
            ),
            multiSelectOptionKeys: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
                examples: [['option1', 'option2', 'option3']],
              }),
            ),
            op: Type.Union(
              [
                Type.Literal('editTemplate'),
                Type.Literal('addField'),
                Type.Literal('reorderFields'),
                Type.Literal('addEnumOption'),
                Type.Literal('reorderEnumOptions'),
                Type.Literal('reorderMultiSelectOptions'),
                Type.Literal('addMultiSelectOption'),
                Type.Literal('editField'),
                Type.Literal('removeField'),
                Type.Literal('editEnumOption'),
                Type.Literal('removeEnumOption'),
                Type.Literal('editMultiSelectOption'),
                Type.Literal('removeMultiSelectOption'),
              ],
              {
                description:
                  'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                examples: ['addEnumOption'],
              },
            ),
          },
          {
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
          },
        ),
        {
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_templates/:scope/:template_key/schema',
    tbValidator(
      'param',
      Type.Object({
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
