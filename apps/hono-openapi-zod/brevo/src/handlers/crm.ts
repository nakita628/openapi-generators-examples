import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorModelSchema,
  DealSchema,
  FileDataSchema,
  NoteSchema,
  NoteDataSchema,
  PipelineSchema,
  PipelinesSchema,
  TaskSchema,
  TaskReminderSchema,
  ErrorModelResponse,
} from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/attributes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'Unique ID of the created attribute',
                      examples: ['61a5cd07ca1347c82306ad07'],
                    }),
                }),
              ),
            },
          },
          description: 'Created new attribute',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when invalid data is posted',
        },
      },
      summary: 'Create a company/deal attribute',
      description:
        'Create a new custom attribute for companies or deals. The attribute label must be unique within the object type, cannot exceed 50 characters, and cannot use reserved names. For `single-select` or `multi-choice` attribute types, you must also provide the `optionsLabels` array.',
      tags: ['Companies', 'Deals'],
    }),
    validator(
      'json',
      z.object({
        attributeType: z
          .enum(['text', 'user', 'number', 'single-select', 'date', 'boolean', 'multi-choice'])
          .meta({
            description: 'The type of attribute (must be one of the defined enums)',
            examples: ['single-select'],
          }),
        description: z
          .string()
          .meta({
            description: 'A description of the attribute',
            examples: ['This is a sample attribute description.'],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'The label for the attribute (max 50 characters, cannot be empty)',
            examples: ['Attribute Label'],
          }),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
            examples: ['companies'],
          }),
        optionsLabels: z
          .array(z.string())
          .meta({
            description: 'Options for multi-choice or single-select attributes',
            examples: [['Option 1', 'Option 2', 'Option 3']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/attributes/:id',
    describeRoute({
      summary: 'Delete an attribute',
      description:
        'Delete an existing custom attribute by its identifier. This permanently removes the attribute definition and cleans up all references to it across companies or deals. System-default and non-editable attributes cannot be deleted.',
      tags: ['companies', 'deals'],
      responses: {
        '204': { description: 'Attribute deleted successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/attributes/:id',
    describeRoute({
      summary: 'Update an attribute',
      description:
        "Update an existing custom attribute''s label or options. You can rename the attribute label or modify the available options for `single-select` and `multi-choice` attribute types. System-default attributes cannot be modified except for specific editable fields.",
      tags: ['companies', 'deals'],
      responses: {
        '204': { description: 'Attribute updated successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.strictObject({
        label: z
          .string()
          .meta({ description: 'Attribute display label', examples: ['New label'] })
          .exactOptional(),
        optionsLabels: z
          .array(
            z.strictObject({
              key: z
                .string()
                .meta({ description: 'Internal option identifier', examples: ['value_1'] }),
              value: z
                .string()
                .meta({ description: 'Display label for the option', examples: ['Updated value'] }),
            }),
          )
          .meta({ description: 'Updated labels for selectable options' })
          .exactOptional(),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to, it cannot be updated after creation',
            examples: ['companies'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/attributes/companies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z
                      .object({
                        internalName: z
                          .string()
                          .meta({
                            description: 'Internal name of the attribute',
                            examples: ['name'],
                          })
                          .exactOptional(),
                        attributeTypeName: z
                          .string()
                          .meta({ description: 'Type of the attribute', examples: ['text'] })
                          .exactOptional(),
                        label: z
                          .string()
                          .meta({
                            description: 'Display label of the attribute',
                            examples: ['Company Name'],
                          })
                          .exactOptional(),
                        attributeOptions: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .meta({ examples: ['custom key'] })
                                .exactOptional(),
                              value: z
                                .string()
                                .meta({ examples: ['custom label'] })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description: 'Options for single-select or multi-choice attributes',
                          })
                          .exactOptional(),
                        isRequired: z
                          .boolean()
                          .meta({
                            description: 'Whether this attribute is required',
                            examples: [true],
                          })
                          .exactOptional(),
                        isValueReadonly: z
                          .boolean()
                          .meta({
                            description: 'Whether this attribute value is read-only',
                            examples: [false],
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Company attribute details' }),
                  )
                  .meta({ description: 'List of company attributes' }),
              ),
            },
          },
          description: 'Returns list of company attributes',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get company attributes',
      description:
        'Retrieve the list of all attributes defined for companies, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
      tags: ['Companies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/attributes/deals',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z
                      .object({
                        internalName: z
                          .string()
                          .meta({
                            description: 'Internal name of the attribute',
                            examples: ['deal_name'],
                          })
                          .exactOptional(),
                        attributeTypeName: z
                          .string()
                          .meta({ description: 'Type of the attribute', examples: ['text'] })
                          .exactOptional(),
                        label: z
                          .string()
                          .meta({
                            description: 'Display label of the attribute',
                            examples: ['Deal Name'],
                          })
                          .exactOptional(),
                        attributeOptions: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .meta({ examples: ['custom key'] })
                                .exactOptional(),
                              value: z
                                .string()
                                .meta({ examples: ['custom label'] })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description: 'Options for single-select or multi-choice attributes',
                          })
                          .exactOptional(),
                        isRequired: z
                          .boolean()
                          .meta({
                            description: 'Whether this attribute is required',
                            examples: [true],
                          })
                          .exactOptional(),
                        isValueReadonly: z
                          .boolean()
                          .meta({
                            description: 'Whether this attribute value is read-only',
                            examples: [false],
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Deal attribute details' }),
                  )
                  .meta({ description: 'List of deal attributes' }),
              ),
            },
          },
          description: 'Returns list of deal attributes',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get deal attributes',
      description:
        'Retrieve the list of all attributes defined for deals, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
      tags: ['Deals'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/deals',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    items: z
                      .array(DealSchema)
                      .meta({ description: 'List of deals' })
                      .exactOptional(),
                  })
                  .meta({ description: 'List of Deals' }),
              ),
            },
          },
          description: 'Returns deals list with filters',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all deals',
      description:
        'Retrieve a paginated list of deals with optional filtering, sorting, and search capabilities. Results can be filtered by attributes such as deal name or owner, linked companies, linked contacts, or modification/creation timestamps. Default sort order is descending by creation date.',
      tags: ['Deals'],
    }),
    validator(
      'query',
      z.object({
        'filters[attributes.deal_name]': z.string().exactOptional(),
        'filters[attributes.deal_owner]': z.string().exactOptional(),
        'filters[attributes.deal_stage]': z.string().exactOptional(),
        'filters[attributes.pipeline]': z.string().exactOptional(),
        'filters[linkedCompaniesIds]': z.string().exactOptional(),
        'filters[linkedContactsIds]': z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'Unique deal id',
                        examples: ['61a5cd07ca1347c82306ad06'],
                      }),
                  })
                  .meta({ description: 'Created deal id' }),
              ),
            },
          },
          description: 'Created new Deal',
        },
        '400': { description: 'Returned when invalid data posted' },
      },
      summary: 'Create a deal',
      description:
        'Create a new deal in the CRM with the specified name, attributes, and optional associations to contacts and companies. You can assign the deal to a specific pipeline and stage by providing `pipeline` and `deal_stage` attribute IDs, which can be retrieved from the pipeline details endpoint.',
      tags: ['Deals'],
    }),
    validator(
      'json',
      z.object({
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'Contact ids to be linked with deal', examples: [[1, 2, 3]] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with company'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals/import',
    describeRoute({
      description: 'Import deals from a CSV file with mapping options.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  processId: z
                    .int()
                    .meta({ description: 'The ID of the import process', examples: [50] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Successfully imported deals',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z
                    .string()
                    .meta({ examples: ['Bad request : With reason'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Bad request',
        },
      },
      summary: 'Import deals(creation and updation)',
      tags: ['Deals'],
    }),
    validator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
            examples: [false],
          })
          .exactOptional(),
        mapping: z
          .object({})
          .meta({
            description:
              'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/link-unlink/:id',
    describeRoute({
      responses: {
        '204': { description: 'Successfully linked/unlinked contacts/companies with the deal.' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description:
            'Returned when query params are invalid or invalid data provided in request.',
        },
      },
      summary: 'Link and Unlink a deal with contacts and companies',
      description:
        'Link or unlink contacts and companies with a specific deal in a single request. You can simultaneously link new contacts/companies and unlink existing ones by providing the respective ID arrays in the request body.',
      tags: ['Deals'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        linkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be linked with deal',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        unlinkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be unlinked from deal',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          })
          .exactOptional(),
        unlinkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be unlinked from deal',
            examples: [[4, 5, 6]],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/deals/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DealSchema) } },
          description: 'Returns the deal by id',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when deal id is invalid',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Get a deal',
      description:
        'Retrieve the full details of a single deal by its identifier, including its attributes, pipeline stage, linked contacts, and linked companies. Returns a 404 error if the deal does not exist.',
      tags: ['Deals'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/deals/:id',
    describeRoute({
      responses: {
        '204': { description: 'Returned when item deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when deal id is not found',
        },
      },
      summary: 'Delete a deal',
      description:
        'Permanently delete a deal by its identifier. The requesting user must be the deal owner or have manage permission on deals; otherwise, a 403 Forbidden error is returned.',
      tags: ['Deals'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/:id',
    describeRoute({
      responses: {
        '204': { description: 'Deal updated successfully' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when deal id is not found',
        },
      },
      summary: 'Update a deal',
      description:
        "Update an existing deal''s attributes, name, linked contacts, or linked companies. Note that passing `linkedContactsIds` or `linkedCompaniesIds` replaces the entire list of associations, so omitted IDs will be removed. To move a deal to a different pipeline or stage, provide both the `pipeline` and `deal_stage` attribute IDs.",
      tags: ['Deals'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description:
              'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with client'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(FileDataSchema).meta({ description: 'List of files' })),
            },
          },
          description: 'Returns files list with filters',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all files',
      description:
        'Retrieve a paginated list of CRM files with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 files per page.',
      tags: ['Files'],
    }),
    validator(
      'query',
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/files',
    describeRoute({
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FileDataSchema) } },
          description: 'Returns the created File with additional details',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Upload a file',
      description:
        'Upload a file and associate it with a contact, company, or deal. The file must be sent as multipart form data with a maximum size of 10 MB. You can optionally link the file to a specific entity by providing the corresponding entity ID.',
      tags: ['Files'],
    }),
    validator(
      'form',
      z.object({
        companyId: z.string().exactOptional(),
        contactId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        dealId: z.string().exactOptional(),
        file: z.file().meta({ description: 'File data to create a file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    fileUrl: z
                      .string()
                      .meta({
                        description: 'A unique link to download the requested file.',
                        examples: [
                          'https://storage.googleapis.com/brevo-app-crm.......-sample.pdf',
                        ],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Downloadable file link' }),
              ),
            },
          },
          description: 'Returns downloadable file link. Valid for next 5 minutes only.',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Download a file',
      description:
        'Get a temporary download URL for a CRM file by its identifier. The returned URL is valid for 5 minutes only and provides direct access to the file content.',
      tags: ['Files'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/files/:id',
    describeRoute({
      responses: {
        '204': { description: 'Returned when file is deleted.' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Delete a file',
      description:
        'Permanently delete a CRM file by its identifier. This removes the file from storage and unlinks it from any associated contacts, companies, or deals.',
      tags: ['Files'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files/:id/data',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileDataSchema) } },
          description: 'Returned when file is found.',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Get file details',
      description:
        'Retrieve the metadata and details of a specific CRM file by its identifier. This returns information such as the file name, size, type, creation date, and associated entities, but does not include the file content itself.',
      tags: ['Files'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/notes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(NoteSchema).meta({ description: 'List of notes' })),
            },
          },
          description: 'Returns notes list with filters',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all notes',
      description:
        'Retrieve a paginated list of CRM notes with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 notes per page.',
      tags: ['Notes'],
    }),
    validator(
      'query',
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/notes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'Unique note Id',
                        examples: ['61a5cd07ca1347c82306ad09'],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Created Note ID' }),
              ),
            },
          },
          description: 'Created new note',
        },
        '400': ErrorModelResponse,
        '415': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Format is not supported',
        },
      },
      summary: 'Create a note',
      description:
        'Create a new CRM note and optionally associate it with contacts, companies, or deals. The note text content is required, and you can link the note to multiple entities simultaneously during creation.',
      tags: ['Notes'],
    }),
    validator('json', NoteDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/notes/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NoteSchema) } },
          description: 'Returns the Note by id',
        },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Get a note',
      description:
        "Retrieve the full details of a single CRM note by its identifier. The response includes the note''s text content, creation date, author, and any associated contacts, companies, or deals.",
      tags: ['Notes'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/notes/:id',
    describeRoute({
      responses: {
        '204': { description: 'Returned when item deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Delete a note',
      description:
        'Permanently delete a CRM note by its identifier. This removes the note and unlinks it from any associated contacts, companies, or deals.',
      tags: ['Notes'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/notes/:id',
    describeRoute({
      responses: {
        '204': { description: 'Note updated successfully' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Format is not supported',
        },
      },
      summary: 'Update a note',
      description:
        "Update an existing CRM note''s text content and its associations with contacts, companies, or deals. You can modify the note text, change the pinned status, or update the linked entities.",
      tags: ['Notes'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', NoteDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipeline/details',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is deprecated. Prefer /crm/pipeline/details/{pipelineID} instead.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PipelineSchema) } },
          description: 'Returns list of pipeline stages',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get pipeline stages',
      tags: ['Deals'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipeline/details/all',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PipelinesSchema) } },
          description: 'Returns list of pipelines and their details',
        },
        '400': {
          content: {
            'application/json': {
              examples: { 'Pipeline Not Exist': { value: { message: 'Pipeline not found' } } },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Returned when pipeline id is invalid or does not exist',
        },
      },
      summary: 'Get all pipelines',
      description:
        "Retrieve the list of all deal pipelines configured for your account, including each pipeline''s stages and settings. If no pipelines have been configured yet, a default pipeline is automatically created and returned.",
      tags: ['Deals'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipeline/details/:pipelineID',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PipelinesSchema) } },
          description: 'Returns pipeline and its details',
        },
        '400': {
          content: {
            'application/json': {
              examples: { 'Pipeline Not Exist': { value: { message: 'Pipeline not found' } } },
              schema: resolver(ErrorModelSchema),
            },
          },
          description: 'Returned when pipeline id is invalid or does not exist',
        },
      },
      summary: 'Get a pipeline',
      description:
        'Retrieve the details of a specific deal pipeline by its identifier, including its stages, stage ordering, and configuration. Use this endpoint to obtain the pipeline and stage IDs needed when creating or updating deals.',
      tags: ['Deals'],
    }),
    validator('param', z.object({ pipelineID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    items: z
                      .array(TaskSchema)
                      .meta({ description: 'List of tasks' })
                      .exactOptional(),
                  })
                  .meta({ description: 'List of tasks' }),
              ),
            },
          },
          description: 'Returns task list with filters',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all tasks',
      description:
        'Retrieve a paginated list of CRM tasks with optional filtering by task type, status, date range, assignee, and linked entities (contacts, deals, companies). Results are sorted by creation date in descending order by default, with a default limit of 50 tasks per page.',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      z.object({
        'filter[type]': z.string().exactOptional(),
        'filter[status]': z.enum(['done', 'undone']).exactOptional(),
        'filter[date]': z.enum(['overdue', 'today', 'tomorrow', 'week', 'range']).exactOptional(),
        'filter[assignTo]': z.string().exactOptional(),
        'filter[contacts]': z.string().exactOptional(),
        'filter[deals]': z.string().exactOptional(),
        'filter[companies]': z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/tasks',
    describeRoute({
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    id: z
                      .string()
                      .meta({
                        description: 'Unique task id',
                        examples: ['61a5cd07ca1347c82306ad06'],
                      }),
                  })
                  .meta({ description: 'Task Details' }),
              ),
            },
          },
          description: 'Created new task',
        },
        '400': { description: 'Returned when invalid data posted' },
      },
      summary: 'Create a task',
      description:
        'Create a new CRM task with the specified name, type, due date, and optional associations to contacts, companies, or deals. A task requires a name, task type ID, and due date at minimum. You can also set a duration, notes, a reminder, and assign the task to a specific user.',
      tags: ['Tasks'],
    }),
    validator(
      'json',
      z.object({
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task due date and time', examples: ['2021-11-01T17:44:54.668Z'] }),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] }),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks/:id',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: 'Returns the Task by id',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when task id is invalid',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when item not found',
        },
      },
      summary: 'Get a task',
      description:
        "Retrieve the full details of a single CRM task by its identifier. The response includes the task''s name, type, status, due date, duration, notes, assignee, reminder settings, and linked contacts, companies, or deals.",
      tags: ['Tasks'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/tasks/:id',
    describeRoute({
      responses: {
        '204': { description: 'Returned when item deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when task id is not found',
        },
      },
      summary: 'Delete a task',
      description:
        'Permanently delete a CRM task by its identifier. This removes the task and cancels any associated reminders. The requesting user must be the task assignee or have manage permission on tasks.',
      tags: ['Tasks'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/tasks/:id',
    describeRoute({
      responses: {
        '204': { description: 'Task updated successfully' },
        '400': ErrorModelResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Returned when task id is not found',
        },
      },
      summary: 'Update a task',
      description:
        "Update an existing CRM task''s properties such as name, type, due date, status, duration, notes, assignee, reminder, or linked entities. Only the fields provided in the request body will be updated; omitted fields remain unchanged.",
      tags: ['Tasks'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task date/time', examples: ['2021-11-01T17:44:54.668Z'] })
          .exactOptional(),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasktypes',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({
                          description: 'Id of task type',
                          examples: ['61a88a2eb7a574180261234'],
                        })
                        .exactOptional(),
                      title: z
                        .string()
                        .meta({ description: 'Title of task type', examples: ['Email'] })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'List of task types' }),
              ),
            },
          },
          description: 'Returns all the Task types',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all task types',
      description:
        'Retrieve the list of all available task types, such as Email, Call, Meeting, Todo, Lunch, Deadline, and LinkedIn. If no task types exist yet, the default set is automatically created and returned. Use the task type ID when creating or updating tasks.',
      tags: ['Tasks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
