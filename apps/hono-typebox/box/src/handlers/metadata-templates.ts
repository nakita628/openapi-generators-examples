import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const metadataTemplatesHandler = new Hono()
  .get(
    '/metadata_templates',
    tbValidator(
      'query',
      Type.Object({
        metadata_instance_id: Type.String({ format: 'uuid' }),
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
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            op: Type.Literal('addEnumOption', {
              description: 'The type of change to perform on the classification\nobject.',
              examples: ['addEnumOption'],
            }),
            fieldKey: Type.Literal('Box__Security__Classification__Key', {
              description: 'Defines classifications \navailable in the enterprise.',
              examples: ['Box__Security__Classification__Key'],
            }),
            data: Type.Object(
              {
                key: Type.String({
                  description:
                    'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                  examples: ['Sensitive'],
                }),
                staticConfig: Type.Optional(
                  Type.Object(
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
                              Type.Integer({
                                description:
                                  'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                examples: [4],
                              }),
                            ),
                          },
                          { description: 'Additional details for the classification.' },
                        ),
                      ),
                    },
                    { description: 'A static configuration for the classification.' },
                  ),
                ),
              },
              { description: 'The details of the classification to add.' },
            ),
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
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    tbValidator(
      'json',
      Type.Array(
        Type.Object(
          {
            op: Type.Literal('editEnumOption', {
              description: 'The type of change to perform on the classification\nobject.',
              examples: ['editEnumOption'],
            }),
            fieldKey: Type.Literal('Box__Security__Classification__Key', {
              description: 'Defines classifications \navailable in the enterprise.',
              examples: ['Box__Security__Classification__Key'],
            }),
            enumOptionKey: Type.String({
              description: 'The original label of the classification to change.',
              examples: ['Sensitive'],
            }),
            data: Type.Object(
              {
                key: Type.String({
                  description:
                    'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                  examples: ['Very Sensitive'],
                }),
                staticConfig: Type.Optional(
                  Type.Object(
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
                              Type.Integer({
                                description:
                                  'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                examples: [4],
                              }),
                            ),
                          },
                          { description: 'Additional details for the classification.' },
                        ),
                      ),
                    },
                    { description: 'A static configuration for the classification.' },
                  ),
                ),
              },
              { description: 'The details of the updated classification.' },
            ),
          },
          { description: 'A single classification to update.' },
        ),
        { description: 'An array that contains one or more classifications to update.' },
      ),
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
            data: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Intersect([
                  Type.Any(),
                  Type.Any({ examples: ['Aaron Levie'] }),
                  Type.Any({
                    description:
                      'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.',
                  }),
                ]),
                {
                  description:
                    'The data for the operation. This will vary depending on the\noperation being performed.',
                  examples: [{ name: 'Aaron Levie' }],
                },
              ),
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
  .post(
    '/metadata_templates/schema',
    tbValidator(
      'json',
      Type.Object({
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
        displayName: Type.String({
          maxLength: 4096,
          description: 'The display name of the template.',
          examples: ['Product Info'],
        }),
        hidden: Type.Optional(
          Type.Boolean({
            description:
              'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
            examples: [true],
            default: false,
          }),
        ),
        fields: Type.Optional(
          Type.Array(
            Type.Object(
              {
                type: Type.Union(
                  [
                    Type.Literal('string'),
                    Type.Literal('float'),
                    Type.Literal('date'),
                    Type.Literal('enum'),
                    Type.Literal('multiSelect'),
                    Type.Literal('taxonomy'),
                  ],
                  {
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
                    examples: ['string'],
                  },
                ),
                key: Type.String({
                  maxLength: 256,
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                  examples: ['category'],
                }),
                displayName: Type.String({
                  maxLength: 4096,
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                  examples: ['Category'],
                }),
                description: Type.Optional(
                  Type.String({
                    maxLength: 4096,
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  }),
                ),
                hidden: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  }),
                ),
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
                taxonomyKey: Type.Optional(
                  Type.String({
                    description:
                      'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['locationTaxonomy'],
                  }),
                ),
                taxonomyId: Type.Optional(
                  Type.String({
                    description:
                      'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'],
                  }),
                ),
                namespace: Type.Optional(
                  Type.String({
                    description:
                      'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['enterprise_123456'],
                  }),
                ),
                optionsRules: Type.Optional(
                  Type.Object(
                    {
                      multiSelect: Type.Optional(
                        Type.Boolean({
                          description: 'Whether to allow users to select multiple values.',
                          examples: [true],
                        }),
                      ),
                      selectableLevels: Type.Optional(
                        Type.Array(Type.Integer(), {
                          description:
                            'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                          examples: [[1, 2]],
                        }),
                      ),
                    },
                    {
                      description:
                        'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    },
                  ),
                ),
              },
              {
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
              },
            ),
            {
              description:
                'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
            },
          ),
        ),
        copyInstanceOnItemCopy: Type.Optional(
          Type.Boolean({
            description:
              'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
            examples: [true],
            default: false,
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
        scope: Type.Literal('enterprise', {
          description:
            'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
          examples: ['enterprise'],
        }),
        templateKey: Type.Literal('securityClassification-6VMVochwUWo', {
          description: 'Defines the list of metadata templates.',
          examples: ['securityClassification-6VMVochwUWo'],
        }),
        displayName: Type.Literal('Classification', {
          description: 'The name of the\ntemplate as shown in web and mobile interfaces.',
          examples: ['Classification'],
        }),
        hidden: Type.Optional(
          Type.Boolean({
            description:
              'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
            examples: [false],
          }),
        ),
        copyInstanceOnItemCopy: Type.Optional(
          Type.Boolean({
            description:
              'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
            examples: [false],
          }),
        ),
        fields: Type.Array(
          Type.Object(
            {
              type: Type.Literal('enum', {
                description: 'The type of the field\nthat is always enum.',
                examples: ['enum'],
              }),
              key: Type.Literal('Box__Security__Classification__Key', {
                description: 'Defines classifications \navailable in the enterprise.',
                examples: ['Box__Security__Classification__Key'],
              }),
              displayName: Type.Literal('Classification', {
                description: 'A display name for the classification.',
                examples: ['Classification'],
              }),
              hidden: Type.Optional(
                Type.Boolean({
                  description:
                    'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
                  examples: [false],
                }),
              ),
              options: Type.Array(
                Type.Object(
                  {
                    key: Type.String({
                      description:
                        'The display name and key this classification. This\nwill be show in the Box UI.',
                      examples: ['Sensitive'],
                    }),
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
                                  Type.Integer({
                                    description:
                                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                    examples: [4],
                                  }),
                                ),
                              },
                              { description: 'Additional information about the classification.' },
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
            },
            { description: 'The `enum` field which holds all the valid classification\nvalues.' },
          ),
          {
            description:
              'The classification template requires exactly\none field, which holds\nall the valid classification values.',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:namespace/:template_key/fields/:field_key/options',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        template_key: Type.String(),
        field_key: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        level: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        parent: Type.Optional(Type.Array(Type.String())),
        ancestor: Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(Type.String()),
        'include-total-result-count': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'only-selectable-options': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
