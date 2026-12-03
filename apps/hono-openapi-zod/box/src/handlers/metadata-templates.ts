import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClassificationTemplateSchema,
  ClientErrorSchema,
  MetadataTaxonomyNodesSchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
} from '../components'

export const metadataTemplatesHandler = new Hono()
  .get(
    '/metadata_templates',
    describeRoute({
      operationId: 'get_metadata_templates',
      summary: 'Find metadata template by instance ID',
      description:
        'Finds a metadata template by searching for the ID of an instance of the\ntemplate.',
      responses: {
        '200': {
          description:
            'Returns a list containing the 1 metadata template that matches the\ninstance ID.',
          content: { 'application/json': { schema: resolver(MetadataTemplatesSchema) } },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator(
      'query',
      z.object({
        metadata_instance_id: z.uuid(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
    describeRoute({
      operationId: 'get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema',
      summary: 'List all classifications',
      description:
        'Retrieves the classification metadata template and lists all the\nclassifications available to this enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      responses: {
        '200': {
          description:
            'Returns the `securityClassification` metadata template, which contains\na `Box__Security__Classification__Key` field that lists all the\nclassifications available to this enterprise.',
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
        },
        '400': {
          description: 'Returned if any of the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Classifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    describeRoute({
      operationId:
        'put_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema#add',
      summary: 'Add classification',
      description:
        'Adds one or more new classifications to the list of classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      responses: {
        '200': {
          description:
            'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
        },
        '400': {
          description: 'Returned if any of the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Classifications'],
    }),
    validator(
      'json',
      z
        .array(
          z
            .object({
              op: z
                .literal('addEnumOption')
                .meta({
                  description: 'The type of change to perform on the classification\nobject.',
                  examples: ['addEnumOption'],
                }),
              fieldKey: z
                .literal('Box__Security__Classification__Key')
                .meta({
                  description: 'Defines classifications \navailable in the enterprise.',
                  examples: ['Box__Security__Classification__Key'],
                }),
              data: z
                .object({
                  key: z
                    .string()
                    .meta({
                      description:
                        'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                      examples: ['Sensitive'],
                    }),
                  staticConfig: z
                    .object({
                      classification: z
                        .object({
                          classificationDefinition: z
                            .string()
                            .meta({
                              description: 'A longer description of the classification.',
                              examples: ['Sensitive information that must not be shared.'],
                            })
                            .exactOptional(),
                          colorID: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description:
                                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                              examples: [4],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Additional details for the classification.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'A static configuration for the classification.' })
                    .exactOptional(),
                })
                .meta({ description: 'The details of the classification to add.' }),
            })
            .meta({ description: 'A single classification to add to the enterprise.' }),
        )
        .meta({
          description:
            "An array that contains one or more classifications to add to\nthe enterprise's list of classifications.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    describeRoute({
      operationId:
        'put_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema#update',
      summary: 'Update classification',
      description:
        'Updates the labels and descriptions of one or more classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      responses: {
        '200': {
          description:
            'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
        },
        '400': {
          description: 'Returned if any of the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Classifications'],
    }),
    validator(
      'json',
      z
        .array(
          z
            .object({
              op: z
                .literal('editEnumOption')
                .meta({
                  description: 'The type of change to perform on the classification\nobject.',
                  examples: ['editEnumOption'],
                }),
              fieldKey: z
                .literal('Box__Security__Classification__Key')
                .meta({
                  description: 'Defines classifications \navailable in the enterprise.',
                  examples: ['Box__Security__Classification__Key'],
                }),
              enumOptionKey: z
                .string()
                .meta({
                  description: 'The original label of the classification to change.',
                  examples: ['Sensitive'],
                }),
              data: z
                .object({
                  key: z
                    .string()
                    .meta({
                      description:
                        'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                      examples: ['Very Sensitive'],
                    }),
                  staticConfig: z
                    .object({
                      classification: z
                        .object({
                          classificationDefinition: z
                            .string()
                            .meta({
                              description: 'A longer description of the classification.',
                              examples: ['Sensitive information that must not be shared.'],
                            })
                            .exactOptional(),
                          colorID: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description:
                                'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                              examples: [4],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Additional details for the classification.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'A static configuration for the classification.' })
                    .exactOptional(),
                })
                .meta({ description: 'The details of the updated classification.' }),
            })
            .meta({ description: 'A single classification to update.' }),
        )
        .meta({ description: 'An array that contains one or more classifications to update.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:scope/:template_key/schema',
    describeRoute({
      operationId: 'get_metadata_templates_id_id_schema',
      summary: 'Get metadata template by name',
      description:
        'Retrieves a metadata template by its `scope` and `templateKey` values.\n\nTo find the `scope` and `templateKey` for a template, list all templates for\nan enterprise or globally, or list all templates applied to a file or folder.',
      responses: {
        '200': {
          description: 'Returns the metadata template matching the `scope`\nand `template` name.',
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
        },
        '400': {
          description:
            'Returned if any of the request parameters are not valid.\n\n* `bad_request`: Often returned when the scope of the template is not\n  recognised. Please make sure to use either `enterprise` or `global` as\n  the `scope` value.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned when a template with the given `scope` and `template_key` can not\nbe found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator(
      'param',
      z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/:scope/:template_key/schema',
    describeRoute({
      operationId: 'put_metadata_templates_id_id_schema',
      summary: 'Update metadata template',
      description:
        'Updates a metadata template.\n\nThe metadata template can only be updated if the template\nalready exists.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata template will not be changed.',
      responses: {
        '200': {
          description:
            'Returns the updated metadata template, with the\ncustom template data included.',
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
        },
        '400': {
          description: 'The request body does not contain a valid metadata schema.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'The request body contains a scope that the user is not\nallowed to create templates for.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'The requested template could not be found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator(
      'param',
      z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
    ),
    validator(
      'json',
      z
        .array(
          z
            .object({
              op: z
                .enum([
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
                ])
                .meta({
                  description:
                    'The type of change to perform on the template. Some\nof these are hazardous as they will change existing templates.',
                  examples: ['addEnumOption'],
                }),
              data: z
                .record(
                  z.string(),
                  z.intersection(
                    z.intersection(z.any(), z.any().meta({ examples: ['Aaron Levie'] })),
                    z
                      .any()
                      .meta({
                        description:
                          'A value for each of the fields that are present\non the metadata template.\nFor the `global.properties` template this can be\na list of zero or more fields,\nas this template allows for any generic key-value pairs \nto be stored stored in the template.',
                      }),
                  ),
                )
                .meta({
                  description:
                    'The data for the operation. This will vary depending on the\noperation being performed.',
                  examples: [{ name: 'Aaron Levie' }],
                })
                .exactOptional(),
              fieldKey: z
                .string()
                .meta({
                  description:
                    'For operations that affect a single field this defines the key of\nthe field that is affected.',
                  examples: ['category'],
                })
                .exactOptional(),
              fieldKeys: z
                .array(z.string())
                .meta({
                  description:
                    'For operations that affect multiple fields this defines the keys\nof the fields that are affected.',
                  examples: [['category', 'name']],
                })
                .exactOptional(),
              enumOptionKey: z
                .string()
                .meta({
                  description:
                    'For operations that affect a single `enum` option this defines\nthe key of the option that is affected.',
                  examples: ['option1'],
                })
                .exactOptional(),
              enumOptionKeys: z
                .array(z.string())
                .meta({
                  description:
                    'For operations that affect multiple `enum` options this defines\nthe keys of the options that are affected.',
                  examples: [['option1', 'option2', 'option3']],
                })
                .exactOptional(),
              multiSelectOptionKey: z
                .string()
                .meta({
                  description:
                    'For operations that affect a single multi select option this\ndefines the key of the option that is affected.',
                  examples: ['option1'],
                })
                .exactOptional(),
              multiSelectOptionKeys: z
                .array(z.string())
                .meta({
                  description:
                    'For operations that affect multiple multi select options this\ndefines the keys of the options that are affected.',
                  examples: [['option1', 'option2', 'option3']],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'A [JSON-Patch](https://tools.ietf.org/html/rfc6902) operation for a\nchange to make to the metadata instance.',
            }),
        )
        .meta({
          description:
            'A [JSON-Patch](https://tools.ietf.org/html/rfc6902)\nspecification for the changes to make to the metadata\ntemplate.\n\nThe changes are represented as a JSON array of\noperation objects.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_templates/:scope/:template_key/schema',
    describeRoute({
      operationId: 'delete_metadata_templates_id_id_schema',
      summary: 'Remove metadata template',
      description:
        'Delete a metadata template and its instances.\nThis deletion is permanent and can not be reversed.',
      responses: {
        '204': {
          description:
            'Returns an empty response when the metadata\ntemplate is successfully deleted.',
        },
        '400': {
          description: 'Request body does not contain a valid metadata schema.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Request body contains a scope that the user is not allowed to\ncreate a template for.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator(
      'param',
      z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:template_id',
    describeRoute({
      operationId: 'get_metadata_templates_id',
      summary: 'Get metadata template by ID',
      description: 'Retrieves a metadata template by its ID.',
      responses: {
        '200': {
          description: 'Returns the metadata template that matches the ID.',
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
        },
        '400': {
          description:
            'Returned if any of the request parameters are not valid.\n\n* `bad_request`: Often returned with a message when the ID of the template\n  is not recognised.',
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/global',
    describeRoute({
      operationId: 'get_metadata_templates_global',
      summary: 'List all global metadata templates',
      description:
        'Used to retrieve all generic, global metadata templates available to all\nenterprises using Box.',
      responses: {
        '200': {
          description:
            'Returns all of the metadata templates available to all enterprises\nand their corresponding schema.',
          content: { 'application/json': { schema: resolver(MetadataTemplatesSchema) } },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/enterprise',
    describeRoute({
      operationId: 'get_metadata_templates_enterprise',
      summary: 'List all metadata templates for enterprise',
      description:
        "Used to retrieve all metadata templates created to be used specifically within\nthe user's enterprise.",
      responses: {
        '200': {
          description:
            'Returns all of the metadata templates within an enterprise\nand their corresponding schema.',
          content: { 'application/json': { schema: resolver(MetadataTemplatesSchema) } },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema',
    describeRoute({
      operationId: 'post_metadata_templates_schema',
      summary: 'Create metadata template',
      description: 'Creates a new metadata template that can be applied to\nfiles and folders.',
      responses: {
        '201': {
          description: 'The schema representing the metadata template created.',
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
        },
        '400': {
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returned when the user does not have the permission to create the metadata\ntemplate. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the application tries to create a\ntemplate with the `global` scope.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata templates'],
    }),
    validator(
      'json',
      z.object({
        scope: z
          .string()
          .meta({
            description:
              "The scope of the metadata template to create. Applications can\nonly create templates for use within the authenticated user's\nenterprise.\n\nThis value needs to be set to `enterprise`, as `global` scopes can\nnot be created by applications.",
            examples: ['enterprise'],
          }),
        templateKey: z
          .string()
          .regex(/^[a-zA-Z_][-a-zA-Z0-9_]*$/)
          .max(64)
          .meta({
            description:
              'A unique identifier for the template. This identifier needs to be\nunique across the enterprise for which the metadata template is\nbeing created.\n\nWhen not provided, the API will create a unique `templateKey`\nbased on the value of the `displayName`.',
            examples: ['productInfo'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the template.', examples: ['Product Info'] }),
        hidden: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
            examples: [true],
          })
          .exactOptional(),
        fields: z
          .array(
            z
              .object({
                type: z
                  .enum(['string', 'float', 'date', 'enum', 'multiSelect', 'taxonomy'])
                  .meta({
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` field to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and `multiSelect` field for a similar list of items where the\nuser can select more than one value.\n\nMetadata taxonomies are also supported as a `taxonomy` field type \nwith a specific set of additional properties, which describe its structure.',
                    examples: ['string'],
                  }),
                key: z
                  .string()
                  .max(256)
                  .meta({
                    description:
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    examples: ['category'],
                  }),
                displayName: z
                  .string()
                  .max(4096)
                  .meta({
                    description:
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    examples: ['Category'],
                  }),
                description: z
                  .string()
                  .max(4096)
                  .meta({
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  })
                  .exactOptional(),
                hidden: z
                  .boolean()
                  .meta({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  })
                  .exactOptional(),
                options: z
                  .array(
                    z
                      .object({
                        key: z
                          .string()
                          .meta({
                            description:
                              'The text value of the option. This represents both the display name of the\noption and the internal key used when updating templates.',
                            examples: ['Category 1'],
                          }),
                      })
                      .meta({
                        description:
                          'An option for a Metadata Template Field.\n\nOptions only need to be provided for fields of type `enum` and `multiSelect`.\nOptions represent the value(s) a user can select for the field either through\nthe UI or through the API.',
                      }),
                  )
                  .meta({
                    description:
                      'A list of options for this field. This is used in combination with the\n`enum` and `multiSelect` field types.',
                  })
                  .exactOptional(),
                taxonomyKey: z
                  .string()
                  .meta({
                    description:
                      'The unique key of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['locationTaxonomy'],
                  })
                  .exactOptional(),
                taxonomyId: z
                  .string()
                  .meta({
                    description:
                      'The unique ID of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['05ece6d7-fec4-4d3f-bfd2-36fd4dddea97'],
                  })
                  .exactOptional(),
                namespace: z
                  .string()
                  .meta({
                    description:
                      'The namespace of the metadata taxonomy to use for this taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                    examples: ['enterprise_123456'],
                  })
                  .exactOptional(),
                optionsRules: z
                  .object({
                    multiSelect: z
                      .boolean()
                      .meta({
                        description: 'Whether to allow users to select multiple values.',
                        examples: [true],
                      })
                      .exactOptional(),
                    selectableLevels: z
                      .array(z.int())
                      .meta({
                        description:
                          'An array of integers defining which levels of the taxonomy are\nselectable by users.',
                        examples: [[1, 2]],
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'An object defining additional rules for the options of the taxonomy field.\nThis property is required when the field `type` is set to `taxonomy`.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, a list of options, or a taxonomy.',
              }),
          )
          .meta({
            description:
              'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
          })
          .exactOptional(),
        copyInstanceOnItemCopy: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema#classifications',
    describeRoute({
      operationId: 'post_metadata_templates_schema#classifications',
      summary: 'Add initial classifications',
      description:
        'When an enterprise does not yet have any classifications, this API call\ninitializes the classification template with an initial set of\nclassifications.\n\nIf an enterprise already has a classification, the template will already\nexist and instead an API call should be made to add additional\nclassifications.',
      responses: {
        '200': {
          description:
            'Returns a new `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
        },
        '400': {
          description: 'Returned if any of the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Classifications'],
    }),
    validator(
      'json',
      z.object({
        scope: z
          .literal('enterprise')
          .meta({
            description:
              'The scope in which to create the classifications. This should\nbe `enterprise` or `enterprise_{id}` where `id` is the unique\nID of the enterprise.',
            examples: ['enterprise'],
          }),
        templateKey: z
          .literal('securityClassification-6VMVochwUWo')
          .meta({
            description: 'Defines the list of metadata templates.',
            examples: ['securityClassification-6VMVochwUWo'],
          }),
        displayName: z
          .literal('Classification')
          .meta({
            description: 'The name of the\ntemplate as shown in web and mobile interfaces.',
            examples: ['Classification'],
          }),
        hidden: z
          .boolean()
          .meta({
            description:
              'Determines if the classification template is\nhidden or available on web and mobile\ndevices.',
            examples: [false],
          })
          .exactOptional(),
        copyInstanceOnItemCopy: z
          .boolean()
          .meta({
            description:
              'Determines if classifications are\ncopied along when the file or folder is\ncopied.',
            examples: [false],
          })
          .exactOptional(),
        fields: z
          .array(
            z
              .object({
                type: z
                  .literal('enum')
                  .meta({
                    description: 'The type of the field\nthat is always enum.',
                    examples: ['enum'],
                  }),
                key: z
                  .literal('Box__Security__Classification__Key')
                  .meta({
                    description: 'Defines classifications \navailable in the enterprise.',
                    examples: ['Box__Security__Classification__Key'],
                  }),
                displayName: z
                  .literal('Classification')
                  .meta({
                    description: 'A display name for the classification.',
                    examples: ['Classification'],
                  }),
                hidden: z
                  .boolean()
                  .meta({
                    description:
                      'Determines if the classification\ntemplate is\nhidden or available on\nweb and mobile\ndevices.',
                    examples: [false],
                  })
                  .exactOptional(),
                options: z
                  .array(
                    z
                      .object({
                        key: z
                          .string()
                          .meta({
                            description:
                              'The display name and key this classification. This\nwill be show in the Box UI.',
                            examples: ['Sensitive'],
                          }),
                        staticConfig: z
                          .object({
                            classification: z
                              .object({
                                classificationDefinition: z
                                  .string()
                                  .meta({
                                    description: 'A longer description of the classification.',
                                    examples: ['Sensitive information'],
                                  })
                                  .exactOptional(),
                                colorID: z
                                  .union([
                                    z.bigint(),
                                    z.number().int(),
                                    z.string().regex(/^-?\d+$/),
                                  ])
                                  .transform((val) => BigInt(val))
                                  .pipe(z.int64())
                                  .meta({
                                    description:
                                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow.\n* `1`: Orange.\n* `2`: Watermelon red.\n* `3`: Purple rain.\n* `4`: Light blue.\n* `5`: Dark blue.\n* `6`: Light green.\n* `7`: Gray.',
                                    examples: [4],
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Additional information about the classification.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Additional information about the classification.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'An individual classification.' }),
                  )
                  .meta({
                    description:
                      'The actual list of classifications that are present on\nthis template.',
                  }),
              })
              .meta({
                description: 'The `enum` field which holds all the valid classification\nvalues.',
              }),
          )
          .meta({
            description:
              'The classification template requires exactly\none field, which holds\nall the valid classification values.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:namespace/:template_key/fields/:field_key/options',
    describeRoute({
      operationId: 'get_metadata_templates_id_id_fields_id_options',
      summary: "List metadata template's options for taxonomy field",
      description:
        'Used to retrieve metadata taxonomy nodes which are available for the taxonomy field based \non its configuration and the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
      responses: {
        '200': {
          description: 'Returns a list of the taxonomy nodes that match the specified parameters.',
          content: { 'application/json': { schema: resolver(MetadataTaxonomyNodesSchema) } },
        },
        '400': {
          description: 'Returned when the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Metadata taxonomies'],
    }),
    validator(
      'param',
      z.object({ namespace: z.string(), template_key: z.string(), field_key: z.string() }),
    ),
    validator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        parent: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ancestor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        'include-total-result-count': z.stringbool().exactOptional(),
        'only-selectable-options': z.stringbool().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
