import { t, type UnwrapSchema } from 'elysia'

export const MetadataTemplatesModel = {
  get_metadata_templatesQuery: t.Object({
    metadata_instance_id: t.String({ format: 'uuid' }),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddBody: t.Array(
    t.Object(
      {
        op: t.Literal('addEnumOption', {
          example: 'addEnumOption',
          description: 'The type of change to perform on the classification\nobject.',
        }),
        fieldKey: t.Literal('Box__Security__Classification__Key', {
          example: 'Box__Security__Classification__Key',
          description: 'Defines classifications \navailable in the enterprise.',
        }),
        data: t.Object(
          {
            key: t.String({
              example: 'Sensitive',
              description:
                'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
            }),
            staticConfig: t.Optional(
              t.Object(
                {
                  classification: t.Optional(
                    t.Object(
                      {
                        classificationDefinition: t.Optional(
                          t.String({
                            example: 'Sensitive information that must not be shared.',
                            description: 'A longer description of the classification.',
                          }),
                        ),
                        colorID: t.Optional(
                          t.Integer({
                            format: 'int64',
                            maximum: 9007199254740991,
                            example: 4,
                            description:
                              'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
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
  get_metadata_templates_id_id_schemaParams: t.Object({
    template_id: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  put_metadata_templates_id_id_schemaParams: t.Object({
    template_id: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  delete_metadata_templates_id_id_schemaParams: t.Object({
    template_id: t.UnionEnum(['global', 'enterprise'], { default: undefined }),
    template_key: t.String(),
  }),
  get_metadata_templates_idParams: t.Object({ template_id: t.String() }),
  get_metadata_templates_globalQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_metadata_templates_enterpriseQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_metadata_templates_schemaBody: t.Object({
    scope: t.String({
      example: 'enterprise',
      description:
        "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
    }),
    templateKey: t.Optional(
      t.String({
        pattern: '^[a-zA-Z_][-a-zA-Z0-9_]*$',
        maxLength: 64,
        example: 'productInfo',
        description:
          'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
      }),
    ),
    displayName: t.String({
      maxLength: 4096,
      example: 'Product Info',
      description: 'The display name of the template.',
    }),
    hidden: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        default: false,
      }),
    ),
    fields: t.Optional(
      t.Array(
        t.Object(
          {
            type: t.UnionEnum(['string', 'float', 'date', 'enum', 'multiSelect', 'taxonomy'], {
              example: 'string',
              description:
                'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
              default: undefined,
            }),
            key: t.String({
              maxLength: 256,
              example: 'category',
              description:
                'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
            }),
            displayName: t.String({
              maxLength: 4096,
              example: 'Category',
              description:
                'The display name of the field as it is shown to the user in the web and\nmobile apps.',
            }),
            description: t.Optional(
              t.String({
                maxLength: 4096,
                example: 'The category',
                description: 'A description of the field. This is not shown to the user.',
              }),
            ),
            hidden: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
              }),
            ),
            options: t.Optional(
              t.Array(
                t.Object(
                  {
                    key: t.String({
                      example: 'Category 1',
                      description:
                        'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                    }),
                  },
                  {
                    title: 'Metadata Option (Write)',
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
            taxonomyKey: t.Optional(
              t.String({
                example: 'locationTaxonomy',
                description:
                  'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
              }),
            ),
            taxonomyId: t.Optional(
              t.String({
                example: '05ece6d7-fec4-4d3f-bfd2-36fd4dddea97',
                description:
                  'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
              }),
            ),
            namespace: t.Optional(
              t.String({
                example: 'enterprise_123456',
                description:
                  'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
              }),
            ),
            optionsRules: t.Optional(
              t.Object(
                {
                  multiSelect: t.Optional(
                    t.Boolean({
                      example: true,
                      description: 'Whether to allow users to select multiple values.',
                    }),
                  ),
                  selectableLevels: t.Optional(
                    t.Array(t.Integer({ maximum: 9007199254740991 }), {
                      example: [1, 2],
                      description:
                        'An array of integers defining which levels of the taxonomy are\nselectable by users.',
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
            title: 'Metadata Field (Write)',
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
    copyInstanceOnItemCopy: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
        default: false,
      }),
    ),
  }),
  postMetadataTemplatesSchemaClassificationsBody: t.Object({
    scope: t.Literal('enterprise', {
      example: 'enterprise',
      description:
        'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
    }),
    templateKey: t.Literal('securityClassification-6VMVochwUWo', {
      example: 'securityClassification-6VMVochwUWo',
      description: 'Defines the list of metadata templates.',
    }),
    displayName: t.Literal('Classification', {
      example: 'Classification',
      description: 'The name of the\ntemplate as shown in web and mobile interfaces.',
    }),
    hidden: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
      }),
    ),
    copyInstanceOnItemCopy: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
      }),
    ),
    fields: t.Array(
      t.Object(
        {
          type: t.Literal('enum', {
            example: 'enum',
            description: 'The type of the field\nthat is always enum.',
          }),
          key: t.Literal('Box__Security__Classification__Key', {
            example: 'Box__Security__Classification__Key',
            description: 'Defines classifications \navailable in the enterprise.',
          }),
          displayName: t.Literal('Classification', {
            example: 'Classification',
            description: 'A display name for the classification.',
          }),
          hidden: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
            }),
          ),
          options: t.Array(
            t.Object(
              {
                key: t.String({
                  example: 'Sensitive',
                  description:
                    'The display name and key this classification. This\nwill be show in the Box UI.',
                }),
                staticConfig: t.Optional(
                  t.Object(
                    {
                      classification: t.Optional(
                        t.Object(
                          {
                            classificationDefinition: t.Optional(
                              t.String({
                                example: 'Sensitive information',
                                description: 'A longer description of the classification.',
                              }),
                            ),
                            colorID: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 4,
                                description:
                                  'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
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
              description: 'The actual list of classifications that are present on\nthis template.',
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
  get_metadata_templates_id_id_fields_id_optionsParams: t.Object({
    template_id: t.String(),
    template_key: t.String(),
    field_key: t.String(),
  }),
  get_metadata_templates_id_id_fields_id_optionsQuery: t.Object({
    level: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    parent: t.Optional(t.Array(t.String())),
    ancestor: t.Optional(t.Array(t.String())),
    query: t.Optional(t.String()),
    'include-total-result-count': t.Optional(t.Boolean()),
    'only-selectable-options': t.Optional(t.Boolean()),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
} as const

export type MetadataTemplatesModel = {
  [k in keyof typeof MetadataTemplatesModel]: UnwrapSchema<(typeof MetadataTemplatesModel)[k]>
}
