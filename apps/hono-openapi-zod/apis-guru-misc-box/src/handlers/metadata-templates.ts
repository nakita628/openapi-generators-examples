import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClassificationTemplateSchema,
  ClientErrorSchema,
  MetadataTemplateSchema,
  MetadataTemplatesSchema,
} from '../components'

export const metadataTemplatesHandler = new Hono()
  .get(
    '/metadata_templates',
    describeRoute({
      description:
        'Finds a metadata template by searching for the ID of an instance of the\ntemplate.',
      operationId: 'get_metadata_templates',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataTemplatesSchema) } },
          description:
            'Returns a list containing the 1 metadata template that matches the\ninstance ID.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned when the request parameters are not valid.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Find metadata template by instance ID',
      tags: ['Metadata templates'],
    }),
    validator('query', z.object({ metadata_instance_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/enterprise',
    describeRoute({
      description:
        "Used to retrieve all metadata templates created to be used specifically within\nthe user's enterprise",
      operationId: 'get_metadata_templates_enterprise',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataTemplatesSchema) } },
          description:
            'Returns all of the metadata templates within an enterprise\nand their corresponding schema.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned when the request parameters are not valid.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List all metadata templates for enterprise',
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
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
    describeRoute({
      description:
        'Retrieves the classification metadata template and lists all the\nclassifications available to this enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      operationId: 'get_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
          description:
            'Returns the `securityClassification` metadata template, which contains\na `Box__Security__Classification__Key` field that lists all the\nclassifications available to this enterprise.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if any of the request parameters are not valid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List all classifications',
      tags: ['Classifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
    describeRoute({
      description: 'Delete all classifications by deleting the classification\nmetadata template.',
      operationId: 'delete_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema',
      responses: {
        '204': {
          description:
            'Returns an empty response when the metadata\ntemplate for classifications is successfully deleted.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete all classifications',
      tags: ['Classifications'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    describeRoute({
      description:
        'Adds one or more new classifications to the list of classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      operationId:
        'put_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema#add',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
          description:
            'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if any of the request parameters are not valid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add classification',
      tags: ['Classifications'],
    }),
    validator(
      'json',
      z
        .array(
          z
            .object({
              data: z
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
                        .number()
                        .meta({
                          description:
                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                          examples: [4],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Additional details for the classification.' })
                    .exactOptional(),
                  key: z
                    .string()
                    .meta({
                      description:
                        'The label of the classification as shown in the web and\nmobile interfaces. This is the only field required to\nadd a classification.',
                      examples: ['Sensitive'],
                    }),
                })
                .meta({ description: 'The details of the classification to add.' }),
              fieldKey: z
                .string()
                .meta({
                  description: '`Box__Security__Classification__Key`',
                  examples: ['Box__Security__Classification__Key'],
                }),
              op: z.string().meta({ description: '`addEnumOption`', examples: ['addEnumOption'] }),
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
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#delete',
    describeRoute({
      description:
        'Removes a classification from the list of classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      operationId:
        'put_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema#delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
          description:
            'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if any of the request parameters are not valid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Delete classification',
      tags: ['Classifications'],
    }),
    validator(
      'json',
      z
        .array(
          z
            .object({
              enumOptionKey: z
                .string()
                .meta({
                  description: 'The label of the classification to remove.',
                  examples: ['Sensitive'],
                }),
              fieldKey: z
                .string()
                .meta({
                  description: '`Box__Security__Classification__Key`',
                  examples: ['Box__Security__Classification__Key'],
                }),
              op: z
                .string()
                .meta({ description: '`removeEnumOption`', examples: ['removeEnumOption'] }),
            })
            .meta({ description: 'A single classification to remove.' }),
        )
        .meta({ description: 'An array that contains one or more classifications to remove.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    describeRoute({
      description:
        'Updates the labels and descriptions of one or more classifications\navailable to the enterprise.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/metadata_templates/enterprise_12345/securityClassification-6VMVochwUWo/schema`.',
      operationId:
        'put_metadata_templates_enterprise_securityClassification-6VMVochwUWo_schema#update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
          description:
            'Returns the updated `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if any of the request parameters are not valid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update classification',
      tags: ['Classifications'],
    }),
    validator(
      'json',
      z
        .array(
          z
            .object({
              data: z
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
                        .number()
                        .meta({
                          description:
                            'An internal Box identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may change\nwithout notice. Currently, the color mappings are as\nfollows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
                          examples: [4],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Additional details for the classification.' })
                    .exactOptional(),
                  key: z
                    .string()
                    .meta({
                      description:
                        'A new label for the classification, as it will be\nshown in the web and mobile interfaces.',
                      examples: ['Very Sensitive'],
                    }),
                })
                .meta({ description: 'The details of the updated classification.' }),
              enumOptionKey: z
                .string()
                .meta({
                  description: 'The original label of the classification to change.',
                  examples: ['Sensitive'],
                }),
              fieldKey: z
                .string()
                .meta({
                  description: '`Box__Security__Classification__Key`',
                  examples: ['Box__Security__Classification__Key'],
                }),
              op: z
                .string()
                .meta({ description: '`editEnumOption`', examples: ['editEnumOption'] }),
            })
            .meta({ description: 'A single classification to update.' }),
        )
        .meta({ description: 'An array that contains one or more classifications to update.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/global',
    describeRoute({
      description:
        'Used to retrieve all generic, global metadata templates available to all\nenterprises using Box.',
      operationId: 'get_metadata_templates_global',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataTemplatesSchema) } },
          description:
            'Returns all of the metadata templates available to all enterprises\nand their corresponding schema.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned when the request parameters are not valid.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List all global metadata templates',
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
      description: 'Creates a new metadata template that can be applied to\nfiles and folders.',
      operationId: 'post_metadata_templates_schema',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
          description: 'The schema representing the metadata template created.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if the request parameters or body is not valid.\n\n* `bad_request` when the body does not contain a valid request. In many\ncases this response will include extra details on what fields are missing.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when the user does not have the permission to create the metadata\ntemplate. This can happen for a few reasons, most commonly when the user\ndoes not have (co-)admin permissions, or the application tries to create a\ntemplate with the `global` scope.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create metadata template',
      tags: ['Metadata templates'],
    }),
    validator(
      'json',
      z.object({
        copyInstanceOnItemCopy: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether or not to copy any metadata attached to a file or folder\nwhen it is copied. By default, metadata is not copied along with a\nfile or folder when it is copied.',
            examples: [true],
          })
          .exactOptional(),
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the template.', examples: ['Product Info'] }),
        fields: z
          .array(
            z
              .object({
                description: z
                  .string()
                  .max(4096)
                  .meta({
                    description: 'A description of the field. This is not shown to the user.',
                    examples: ['The category'],
                  })
                  .exactOptional(),
                displayName: z
                  .string()
                  .max(4096)
                  .meta({
                    description:
                      'The display name of the field as it is shown to the user in the web and\nmobile apps.',
                    examples: ['Category'],
                  }),
                hidden: z
                  .boolean()
                  .meta({
                    description:
                      'Whether this field is hidden in the UI for the user and can only be set\nthrough the API instead.',
                    examples: [true],
                  })
                  .exactOptional(),
                key: z
                  .string()
                  .max(256)
                  .meta({
                    description:
                      'A unique identifier for the field. The identifier must\nbe unique within the template to which it belongs.',
                    examples: ['category'],
                  }),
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
                type: z
                  .enum(['string', 'float', 'date', 'enum', 'multiSelect'])
                  .meta({
                    description:
                      'The type of field. The basic fields are a `string` field for text, a\n`float` field for numbers, and a `date` fields to present the user with a\ndate-time picker.\n\nAdditionally, metadata templates support an `enum` field for a basic list\nof items, and ` multiSelect` field for a similar list of items where the\nuser can select more than one value.',
                    examples: ['string'],
                  }),
              })
              .meta({
                description:
                  'A field within a metadata template. Fields can be a basic text, date, or\nnumber field, or a list of options.',
              }),
          )
          .meta({
            description:
              'An ordered list of template fields which are part of the template.\nEach field can be a regular text field, date field, number field,\nas well as a single or multi-select list.',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Defines if this template is visible in the Box web app UI, or if\nit is purely intended for usage through the API.',
            examples: [true],
          })
          .exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_templates/schema#classifications',
    describeRoute({
      description:
        'When an enterprise does not yet have any classifications, this API call\ninitializes the classification template with an initial set of\nclassifications.\n\nIf an enterprise already has a classification, the template will already\nexist and instead an API call should be made to add additional\nclassifications.',
      operationId: 'post_metadata_templates_schema#classifications',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClassificationTemplateSchema) } },
          description:
            'Returns a new `securityClassification` metadata template, which\ncontains a `Box__Security__Classification__Key` field that lists all\nthe classifications available to this enterprise.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Returned if any of the request parameters are not valid.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when a template name is not correct. Please make sure\nthe URL for the request is correct.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Add initial classifications',
      tags: ['Classifications'],
    }),
    validator(
      'json',
      z.object({
        copyInstanceOnItemCopy: z
          .boolean()
          .meta({ description: '`false`', examples: [false] })
          .exactOptional(),
        displayName: z
          .literal('Classification')
          .meta({ description: '`Classification`', examples: ['Classification'] }),
        fields: z
          .array(
            z
              .object({
                displayName: z
                  .literal('Classification')
                  .meta({ description: '`Classification`', examples: ['Classification'] })
                  .exactOptional(),
                hidden: z
                  .boolean()
                  .meta({ description: '`false`', examples: [false] })
                  .exactOptional(),
                key: z
                  .literal('Box__Security__Classification__Key')
                  .meta({
                    description: '`Box__Security__Classification__Key`',
                    examples: ['Box__Security__Classification__Key'],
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
                          })
                          .exactOptional(),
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
                                  .number()
                                  .meta({
                                    description:
                                      'An identifier used to assign a color to\na classification label.\n\nMapping between a `colorID` and a color may\nchange without notice. Currently, the color\nmappings are as follows.\n\n* `0`: Yellow\n* `1`: Orange\n* `2`: Watermelon red\n* `3`: Purple rain\n* `4`: Light blue\n* `5`: Dark blue\n* `6`: Light green\n* `7`: Gray',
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
                  })
                  .exactOptional(),
                type: z
                  .literal('enum')
                  .meta({ description: '`enum`', examples: ['enum'] })
                  .exactOptional(),
              })
              .meta({
                description: 'The `enum` field which holds all the valid classification\nvalues.',
              }),
          )
          .meta({
            description:
              'The classification template holds one field, which holds\nall the valid classification values.',
          })
          .exactOptional(),
        hidden: z
          .boolean()
          .meta({ description: '`false`', examples: [false] })
          .exactOptional(),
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
            description: '`securityClassification-6VMVochwUWo`',
            examples: ['securityClassification-6VMVochwUWo'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_templates/:scope/:template_key/schema',
    describeRoute({
      description:
        'Retrieves a metadata template by its `scope` and `templateKey` values.\n\nTo find the `scope` and `templateKey` for a template, list all templates for\nan enterprise or globally, or list all templates applied to a file or folder.',
      operationId: 'get_metadata_templates_id_id_schema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
          description: 'Returns the metadata template matching the `scope`\nand `template` name.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned if any of the request parameters are not valid.\n\n* `bad_request`: Often returned when the scope of the template is not\n  recognised. Please make sure to use either `enterprise` or `global` as\n  the `scope` value.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Returned when a template with the given `scope` and `template_key` can not\nbe found.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get metadata template by name',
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
      description:
        'Updates a metadata template.\n\nThe metadata template can only be updated if the template\nalready exists.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata template will not be changed.',
      operationId: 'put_metadata_templates_id_id_schema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
          description:
            'Returns the updated metadata template, with the\ncustom template data included.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'The request body does not contain a valid metadata schema.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'The request body contains a scope that the user is not\nallowed to create templates for.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'The requested template could not be found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update metadata template',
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
              data: z
                .record(
                  z.string(),
                  z
                    .string()
                    .meta({
                      description: 'The value of a custom data entry.',
                      examples: ['Aaron Levie'],
                    }),
                )
                .meta({
                  description:
                    'The data for the operation. This will vary depending on the\noperation being performed.',
                  examples: [{ name: 'Aaron Levie' }],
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
      description:
        'Delete a metadata template and its instances.\nThis deletion is permanent and can not be reversed.',
      operationId: 'delete_metadata_templates_id_id_schema',
      responses: {
        '204': {
          description:
            'Returns an empty response when the metadata\ntemplate is successfully deleted.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'Request body does not contain a valid metadata schema.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description:
            'Request body contains a scope that the user is not allowed to\ncreate a template for.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Remove metadata template',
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
      description: 'Retrieves a metadata template by its ID.',
      operationId: 'get_metadata_templates_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
          description: 'Returns the metadata template that matches the ID.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(MetadataTemplateSchema) } },
          description:
            'Returned if any of the request parameters are not valid.\n\n* `bad_request`: Often returned with a message when the ID of the template\n  is not recognised.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get metadata template by ID',
      tags: ['Metadata templates'],
    }),
    validator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
