import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClassificationTemplateSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
} from '../components'

const t = initTRPC.create()

export const metadataTemplatesRouter = t.router({
  getMetadataTemplates: t.procedure
    .input(
      type({
        metadata_instance_id: 'string.uuid',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema: t.procedure
    .output(ClassificationTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd: t.procedure
    .input(
      type(
        type({
          op: type("'addEnumOption'").describe(
            'The type of change to perform on the classification\nobject.',
          ),
          fieldKey: type("'Box__Security__Classification__Key'").describe(
            'Defines classifications \navailable in the enterprise.',
          ),
          data: type({
            key: type('string').describe(
              'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
            ),
            'staticConfig?': type({
              'classification?': type({
                'classificationDefinition?': type('string').describe(
                  'A longer description of the classification.',
                ),
                'colorID?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                  ),
              }).describe('Additional details for the classification.'),
            }).describe('A static configuration for the classification.'),
          }).describe('The details of the classification to add.'),
        }).describe('A single classification to add to the enterprise.'),
      )
        .array()
        .describe(
          "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        ),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate: t.procedure
    .input(
      type(
        type({
          op: type("'editEnumOption'").describe(
            'The type of change to perform on the classification\nobject.',
          ),
          fieldKey: type("'Box__Security__Classification__Key'").describe(
            'Defines classifications \navailable in the enterprise.',
          ),
          enumOptionKey: type('string').describe(
            'The original label of the classification to change.',
          ),
          data: type({
            key: type('string').describe(
              'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
            ),
            'staticConfig?': type({
              'classification?': type({
                'classificationDefinition?': type('string').describe(
                  'A longer description of the classification.',
                ),
                'colorID?': type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe(
                    'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                  ),
              }).describe('Additional details for the classification.'),
            }).describe('A static configuration for the classification.'),
          }).describe('The details of the updated classification.'),
        }).describe('A single classification to update.'),
      )
        .array()
        .describe('An array that contains one or more classifications to update.'),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(type({ scope: "'global' | 'enterprise'", template_key: 'string' }))
    .output(MetadataTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      type({
        scope: "'global' | 'enterprise'",
        template_key: 'string',
        body: type(
          type({
            op: type(
              "'editTemplate' | 'addField' | 'reorderFields' | 'addEnumOption' | 'reorderEnumOptions' | 'reorderMultiSelectOptions' | 'addMultiSelectOption' | 'editField' | 'removeField' | 'editEnumOption' | 'removeEnumOption' | 'editMultiSelectOption' | 'removeMultiSelectOption'",
            ).describe(
              'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
            ),
            'data?': type({
              '[string]': type(type('unknown').and('unknown')).and(
                type('unknown').describe(
                  'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.',
                ),
              ),
            }).describe(
              'The data for the operation. This will vary depending on the\noperation being performed.',
            ),
            'fieldKey?': type('string').describe(
              'For operations that affect a single field this defines the key of\nthe field that is affected.',
            ),
            'fieldKeys?': type('string[]').describe(
              'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
            ),
            'enumOptionKey?': type('string').describe(
              'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
            ),
            'enumOptionKeys?': type('string[]').describe(
              'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
            ),
            'multiSelectOptionKey?': type('string').describe(
              'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
            ),
            'multiSelectOptionKeys?': type('string[]').describe(
              'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
            ),
          }).describe(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
          ),
        )
          .array()
          .describe(
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          ),
      }),
    )
    .output(MetadataTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(type({ scope: "'global' | 'enterprise'", template_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(MetadataTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesGlobal: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterprise: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(MetadataTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchema: t.procedure
    .input(
      type({
        scope: type('string').describe(
          "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
        ),
        'templateKey?': type('string')
          .and(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
          ),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The display name of the template.'),
        'hidden?': type('boolean').describe(
          'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
        ),
        'fields?': type(
          type({
            type: type(
              "'string' | 'float' | 'date' | 'enum' | 'multiSelect' | 'taxonomy'",
            ).describe(
              'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
            ),
            key: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
              ),
            displayName: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe(
                'The display name of the field as it is shown to the user in the web and\nmobile apps.',
              ),
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('A description of the field. This is not shown to the user.'),
            'hidden?': type('boolean').describe(
              'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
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
            'taxonomyKey?': type('string').describe(
              'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
            ),
            'taxonomyId?': type('string').describe(
              'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
            ),
            'namespace?': type('string').describe(
              'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
            ),
            'optionsRules?': type({
              'multiSelect?': type('boolean').describe(
                'Whether to allow users to select multiple values.',
              ),
              'selectableLevels?': type('number.integer[]').describe(
                'An array of integers defining which levels of the taxonomy are\nselectable by users.',
              ),
            }).describe(
              'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
            ),
          }).describe(
            'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
          ),
        )
          .array()
          .describe(
            'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
          ),
        'copyInstanceOnItemCopy?': type('boolean').describe(
          'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
        ),
      }),
    )
    .output(MetadataTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchemaClassifications: t.procedure
    .input(
      type({
        scope: type("'enterprise'").describe(
          'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
        ),
        templateKey: type("'securityClassification-6VMVochwUWo'").describe(
          'Defines the list of metadata templates.',
        ),
        displayName: type("'Classification'").describe(
          'The name of the\ntemplate as shown in web and mobile interfaces.',
        ),
        'hidden?': type('boolean').describe(
          'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
        ),
        'copyInstanceOnItemCopy?': type('boolean').describe(
          'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
        ),
        fields: type(
          type({
            type: type("'enum'").describe('The type of the field\nthat is always enum.'),
            key: type("'Box__Security__Classification__Key'").describe(
              'Defines classifications \navailable in the enterprise.',
            ),
            displayName: type("'Classification'").describe(
              'A display name for the classification.',
            ),
            'hidden?': type('boolean').describe(
              'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
            ),
            options: type(
              type({
                key: type('string').describe(
                  'The display name and key this classification. This\nwill be show in the Box UI.',
                ),
                'staticConfig?': type({
                  'classification?': type({
                    'classificationDefinition?': type('string').describe(
                      'A longer description of the classification.',
                    ),
                    'colorID?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe(
                        'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                      ),
                  }).describe('Additional information about the classification.'),
                }).describe('Additional information about the classification.'),
              }).describe('An individual classification.'),
            )
              .array()
              .describe('The actual list of classifications that are present on\nthis template.'),
          }).describe('The `enum` field which holds all the valid classification\nvalues.'),
        )
          .array()
          .describe(
            'The classification template requires exactly\none field, which holds\nall the valid classification values.',
          ),
      }),
    )
    .output(ClassificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesNamespaceTemplateKeyFieldsFieldKeyOptions: t.procedure
    .input(
      type({
        namespace: 'string',
        template_key: 'string',
        field_key: 'string',
        'level?': 'number.integer[]',
        'parent?': 'string[]',
        'ancestor?': 'string[]',
        'query?': 'string',
        'include-total-result-count?': 'boolean',
        'only-selectable-options?': 'boolean',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(MetadataTaxonomyNodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
