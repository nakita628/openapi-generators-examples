import { t, type UnwrapSchema } from 'elysia'

export const MetadataTemplatesModel = {
  get_metadata_templatesQuery: t.Object({ metadata_instance_id: t.String({ format: 'uuid' }) }),
  get_metadata_templates_enterpriseQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_metadata_templates_globalQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_metadata_templates_schemaBody: t.Object({
    copyInstanceOnItemCopy: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
        default: false,
      }),
    ),
    displayName: t.String({
      maxLength: 4096,
      example: 'Product Info',
      description: 'The display name of the template.',
    }),
    fields: t.Optional(
      t.Array(
        t.Object(
          {
            description: t.Optional(
              t.String({
                maxLength: 4096,
                example: 'The category',
                description: 'A description of the field. This is not shown to the user.',
              }),
            ),
            displayName: t.String({
              maxLength: 4096,
              example: 'Category',
              description:
                'The display name of the field as it is shown to the user in the web and\nmobile apps.',
            }),
            hidden: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
              }),
            ),
            key: t.String({
              maxLength: 256,
              example: 'category',
              description:
                'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
            }),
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
            type: t.UnionEnum(['string', 'float', 'date', 'enum', 'multiSelect'], {
              example: 'string',
              description:
                'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
              default: undefined,
            }),
          },
          {
            title: 'Metadata Field (Write)',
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
    hidden: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        default: false,
      }),
    ),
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
  }),
  postMetadataTemplatesSchemaClassificationsBody: t.Object({
    copyInstanceOnItemCopy: t.Optional(t.Boolean({ example: false, description: '`false`' })),
    displayName: t.Literal('Classification', {
      example: 'Classification',
      description: '`Classification`',
    }),
    fields: t.Optional(
      t.Array(
        t.Object(
          {
            displayName: t.Optional(
              t.Literal('Classification', {
                example: 'Classification',
                description: '`Classification`',
              }),
            ),
            hidden: t.Optional(t.Boolean({ example: false, description: '`false`' })),
            key: t.Optional(
              t.Literal('Box__Security__Classification__Key', {
                example: 'Box__Security__Classification__Key',
                description: '`Box__Security__Classification__Key`',
              }),
            ),
            options: t.Optional(
              t.Array(
                t.Object(
                  {
                    key: t.Optional(
                      t.String({
                        example: 'Sensitive',
                        description:
                          'The display name and key this classification. This\nwill be show in the Box UI.',
                      }),
                    ),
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
                                  t.Number({
                                    example: 4,
                                    description:
                                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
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
            ),
            type: t.Optional(t.Literal('enum', { example: 'enum', description: '`enum`' })),
          },
          { description: 'The `enum` field which holds all the valid classification\nvalues.' },
        ),
        {
          description:
            'The classification template holds one field, which holds\nall the valid classification values.',
        },
      ),
    ),
    hidden: t.Optional(t.Boolean({ example: false, description: '`false`' })),
    scope: t.Literal('enterprise', {
      example: 'enterprise',
      description:
        'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
    }),
    templateKey: t.Optional(
      t.Literal('securityClassification-6VMVochwUWo', {
        example: 'securityClassification-6VMVochwUWo',
        description: '`securityClassification-6VMVochwUWo`',
      }),
    ),
  }),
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
} as const

export type MetadataTemplatesModel = {
  [k in keyof typeof MetadataTemplatesModel]: UnwrapSchema<(typeof MetadataTemplatesModel)[k]>
}
