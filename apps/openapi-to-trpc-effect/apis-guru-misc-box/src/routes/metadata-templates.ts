import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClassificationTemplateSchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
} from '../components'

const t = initTRPC.create()

export const metadataTemplatesRouter = t.router({
  getMetadataTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ metadata_instance_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterprise: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema: t.procedure
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchema: t.procedure.mutation(
    () => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    },
  ),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            data: Schema.Struct({
              classification: Schema.optionalKey(
                Schema.Struct({
                  classificationDefinition: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'A longer description of the classification.',
                      jsonSchemaExamples: ['Sensitive information that must not be shared.'],
                    }),
                  ),
                  colorID: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                      jsonSchemaExamples: [4],
                    }),
                  ),
                }).annotate({ description: 'Additional details for the classification.' }),
              ),
              key: Schema.String.annotate({
                description:
                  'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                jsonSchemaExamples: ['Sensitive'],
              }),
            }).annotate({ description: 'The details of the classification to add.' }),
            fieldKey: Schema.String.annotate({
              description: '`Box__Security__Classification__Key`',
              jsonSchemaExamples: ['Box__Security__Classification__Key'],
            }),
            op: Schema.String.annotate({
              description: '`addEnumOption`',
              jsonSchemaExamples: ['addEnumOption'],
            }),
          }).annotate({ description: 'A single classification to add to the enterprise.' }),
        ).annotate({
          description:
            "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            enumOptionKey: Schema.String.annotate({
              description: 'The label of the classification to remove.',
              jsonSchemaExamples: ['Sensitive'],
            }),
            fieldKey: Schema.String.annotate({
              description: '`Box__Security__Classification__Key`',
              jsonSchemaExamples: ['Box__Security__Classification__Key'],
            }),
            op: Schema.String.annotate({
              description: '`removeEnumOption`',
              jsonSchemaExamples: ['removeEnumOption'],
            }),
          }).annotate({ description: 'A single classification to remove.' }),
        ).annotate({
          description: 'An array that contains one or more classifications to remove.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            data: Schema.Struct({
              classification: Schema.optionalKey(
                Schema.Struct({
                  classificationDefinition: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'A longer description of the classification.',
                      jsonSchemaExamples: ['Sensitive information that must not be shared.'],
                    }),
                  ),
                  colorID: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                      jsonSchemaExamples: [4],
                    }),
                  ),
                }).annotate({ description: 'Additional details for the classification.' }),
              ),
              key: Schema.String.annotate({
                description:
                  'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                jsonSchemaExamples: ['Very Sensitive'],
              }),
            }).annotate({ description: 'The details of the updated classification.' }),
            enumOptionKey: Schema.String.annotate({
              description: 'The original label of the classification to change.',
              jsonSchemaExamples: ['Sensitive'],
            }),
            fieldKey: Schema.String.annotate({
              description: '`Box__Security__Classification__Key`',
              jsonSchemaExamples: ['Box__Security__Classification__Key'],
            }),
            op: Schema.String.annotate({
              description: '`editEnumOption`',
              jsonSchemaExamples: ['editEnumOption'],
            }),
          }).annotate({ description: 'A single classification to update.' }),
        ).annotate({
          description: 'An array that contains one or more classifications to update.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesGlobal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyInstanceOnItemCopy: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
            jsonSchemaExamples: [true],
          }),
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The display name of the template.',
            jsonSchemaExamples: ['Product Info'],
          }),
          fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 4096, {
                      expected: 'a string of at most 4096 characters',
                    }),
                  ).annotate({
                    description: 'A description of the field. This is not shown to the user.',
                    jsonSchemaExamples: ['The category'],
                  }),
                ),
                displayName: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 4096, {
                    expected: 'a string of at most 4096 characters',
                  }),
                ).annotate({
                  description:
                    'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                  jsonSchemaExamples: ['Category'],
                }),
                hidden: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                key: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ).annotate({
                  description:
                    'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                  jsonSchemaExamples: ['category'],
                }),
                options: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.String.annotate({
                        description:
                          'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                        jsonSchemaExamples: ['Category 1'],
                      }),
                    }).annotate({
                      description:
                        'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                    }),
                  ).annotate({
                    description:
                      'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                  }),
                ),
                type: Schema.Literals(['string', 'float', 'date', 'enum', 'multiSelect']).annotate({
                  description:
                    'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                  jsonSchemaExamples: ['string'],
                }),
              }).annotate({
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
              }),
            ).annotate({
              description:
                'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
            }),
          ),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
            jsonSchemaExamples: [true],
          }),
          scope: Schema.String.annotate({
            description:
              "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
            jsonSchemaExamples: ['enterprise'],
          }),
          templateKey: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z_][-a-zA-Z0-9_]*$/),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
              jsonSchemaExamples: ['productInfo'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetadataTemplatesSchemaClassifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyInstanceOnItemCopy: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '`false`', jsonSchemaExamples: [false] }),
          ),
          displayName: Schema.Literal('Classification').annotate({
            description: '`Classification`',
            jsonSchemaExamples: ['Classification'],
          }),
          fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                displayName: Schema.optionalKey(
                  Schema.Literal('Classification').annotate({
                    description: '`Classification`',
                    jsonSchemaExamples: ['Classification'],
                  }),
                ),
                hidden: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: '`false`', jsonSchemaExamples: [false] }),
                ),
                key: Schema.optionalKey(
                  Schema.Literal('Box__Security__Classification__Key').annotate({
                    description: '`Box__Security__Classification__Key`',
                    jsonSchemaExamples: ['Box__Security__Classification__Key'],
                  }),
                ),
                options: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The display name and key this classification. This\nwill be show in the Box UI.',
                          jsonSchemaExamples: ['Sensitive'],
                        }),
                      ),
                      staticConfig: Schema.optionalKey(
                        Schema.Struct({
                          classification: Schema.optionalKey(
                            Schema.Struct({
                              classificationDefinition: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'A longer description of the classification.',
                                  jsonSchemaExamples: ['Sensitive information'],
                                }),
                              ),
                              colorID: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description:
                                    'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                                  jsonSchemaExamples: [4],
                                }),
                              ),
                            }).annotate({
                              description: 'Additional information about the classification.',
                            }),
                          ),
                        }).annotate({
                          description: 'Additional information about the classification.',
                        }),
                      ),
                    }).annotate({ description: 'An individual classification.' }),
                  ).annotate({
                    description:
                      'The actual list of classifications that are present on\nthis template.',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literal('enum').annotate({
                    description: '`enum`',
                    jsonSchemaExamples: ['enum'],
                  }),
                ),
              }).annotate({
                description: 'The `enum` field which holds all the valid classification\nvalues.',
              }),
            ).annotate({
              description:
                'The classification template holds one field, which holds\nall the valid classification values.',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '`false`', jsonSchemaExamples: [false] }),
          ),
          scope: Schema.Literal('enterprise').annotate({
            description:
              'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
            jsonSchemaExamples: ['enterprise'],
          }),
          templateKey: Schema.optionalKey(
            Schema.Literal('securityClassification-6VMVochwUWo').annotate({
              description: '`securityClassification-6VMVochwUWo`',
              jsonSchemaExamples: ['securityClassification-6VMVochwUWo'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassificationTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              data: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'The value of a custom data entry.',
                    jsonSchemaExamples: ['Aaron Levie'],
                  }),
                ).annotate({
                  description:
                    'The data for the operation. This will vary depending on the\noperation being performed.',
                  jsonSchemaExamples: [{ name: 'Aaron Levie' }],
                }),
              ),
              enumOptionKey: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
                  jsonSchemaExamples: ['option1'],
                }),
              ),
              enumOptionKeys: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
                  jsonSchemaExamples: [['option1', 'option2', 'option3']],
                }),
              ),
              fieldKey: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'For operations that affect a single field this defines the key of\nthe field that is affected.',
                  jsonSchemaExamples: ['category'],
                }),
              ),
              fieldKeys: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
                  jsonSchemaExamples: [['category', 'name']],
                }),
              ),
              multiSelectOptionKey: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
                  jsonSchemaExamples: ['option1'],
                }),
              ),
              multiSelectOptionKeys: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
                  jsonSchemaExamples: [['option1', 'option2', 'option3']],
                }),
              ),
              op: Schema.Literals([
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
              ]).annotate({
                description:
                  'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                jsonSchemaExamples: ['addEnumOption'],
              }),
            }).annotate({
              description:
                'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
            }),
          ).annotate({
            description:
              'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetadataTemplatesScopeTemplateKeySchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetadataTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MetadataTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
